// Modo demo: si la base de datos (MongoDB) no responde, la API trabaja con
// reservas de ejemplo en memoria, así la web se puede probar igual.
// Los cambios duran mientras el servidor siga prendido; no se guardan de verdad.
import clientPromise from "@/lib/mongodb"
import { format, addDays, subDays } from "date-fns"

type DemoReservation = {
  _id: string
  date: string
  time: string
  name: string
  lastName: string
  phone: string
  email: string
  status: "confirmed" | "cancelled" | "completed"
  createdAt: string
  updatedAt: string
}

export const ALL_SLOTS = [
  "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00",
  "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00", "18:30",
]

let dbCheck: Promise<boolean> | null = null

export function isDbAvailable(): Promise<boolean> {
  if (!dbCheck) {
    const timeout = new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 6000))
    dbCheck = Promise.race([
      clientPromise.then(() => true).catch(() => false),
      timeout,
    ])
  }
  return dbCheck
}

const CLIENTES: [string, string, string][] = [
  ["Juan", "Pérez", "221 555-1234"], ["Martín", "Gómez", "221 555-2345"], ["Lucas", "Fernández", "221 555-3456"],
  ["Santiago", "López", "221 555-4567"], ["Mateo", "Díaz", "221 555-5678"], ["Nicolás", "Romero", "221 555-6789"],
  ["Tomás", "Sosa", "221 555-7890"], ["Facundo", "Ruiz", "221 555-8901"], ["Agustín", "Álvarez", "221 555-9012"],
  ["Franco", "Torres", "221 555-0123"], ["Joaquín", "Benítez", "221 555-1357"], ["Bruno", "Medina", "221 555-2468"],
]

function seed(): DemoReservation[] {
  const today = new Date()
  const list: DemoReservation[] = []
  let n = 0
  // De 20 días atrás a 10 días adelante, salteando los domingos
  for (let offset = -20; offset <= 10; offset++) {
    const day = offset < 0 ? subDays(today, -offset) : addDays(today, offset)
    if (day.getDay() === 0) continue
    const date = format(day, "yyyy-MM-dd")
    const cuantos = offset === 0 ? 6 : 2 + (Math.abs(offset * 7) % 3)
    for (let i = 0; i < cuantos; i++) {
      const time = ALL_SLOTS[(Math.abs(offset * 5) + i * 4) % ALL_SLOTS.length]
      if (list.some((r) => r.date === date && r.time === time)) continue
      const [name, lastName, phone] = CLIENTES[n % CLIENTES.length]
      const status: DemoReservation["status"] =
        offset < 0 ? (n % 6 === 0 ? "cancelled" : "completed") : n % 9 === 0 ? "cancelled" : "confirmed"
      const createdAt = subDays(day, 3).toISOString()
      list.push({
        _id: `demo-${++n}`,
        date,
        time,
        name,
        lastName,
        phone,
        email: `${name.toLowerCase()}@ejemplo.com`.normalize("NFD").replace(/[̀-ͯ]/g, ""),
        status,
        createdAt,
        updatedAt: createdAt,
      })
    }
  }
  return list.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
}

const store = globalThis as typeof globalThis & { _demoReservations?: DemoReservation[] }
function reservations() {
  if (!store._demoReservations) store._demoReservations = seed()
  return store._demoReservations
}

export const demo = {
  list(filters: { date?: string | null; status?: string | null; startDate?: string | null; endDate?: string | null }) {
    return reservations().filter((r) => {
      if (filters.date && r.date !== filters.date) return false
      if (filters.status && r.status !== filters.status) return false
      if (filters.startDate && filters.endDate && (r.date < filters.startDate || r.date > filters.endDate)) return false
      return true
    })
  },

  reservedTimes(date: string) {
    return reservations()
      .filter((r) => r.date === date && r.status === "confirmed")
      .map((r) => r.time)
  },

  create(data: { date: string; time: string; name: string; lastName: string; phone: string; email?: string }) {
    const taken = reservations().some((r) => r.date === data.date && r.time === data.time && r.status !== "cancelled")
    if (taken) return null
    const now = new Date().toISOString()
    const nueva: DemoReservation = {
      _id: `demo-${Date.now()}`,
      date: data.date,
      time: data.time,
      name: data.name.trim(),
      lastName: data.lastName.trim(),
      phone: data.phone.trim(),
      email: data.email?.trim() || "",
      status: "confirmed",
      createdAt: now,
      updatedAt: now,
    }
    reservations().push(nueva)
    reservations().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    return nueva
  },

  get(id: string) {
    return reservations().find((r) => r._id === id) ?? null
  },

  update(id: string, updates: Partial<DemoReservation>) {
    const r = reservations().find((x) => x._id === id)
    if (!r) return null
    Object.assign(r, updates, { _id: r._id, updatedAt: new Date().toISOString() })
    return r
  },

  cancel(id: string) {
    return demo.update(id, { status: "cancelled" }) !== null
  },
}
