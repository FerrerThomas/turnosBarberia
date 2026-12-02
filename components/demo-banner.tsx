"use client"

import { useEffect, useState } from "react"

// Aviso que aparece arriba de todo cuando la base de datos no está conectada
export function DemoBanner() {
  const [demo, setDemo] = useState(false)

  useEffect(() => {
    fetch("/api/demo-status", { cache: "no-store" })
      .then((r) => r.json())
      .then((r) => setDemo(Boolean(r.demo)))
      .catch(() => {})
  }, [])

  if (!demo) return null

  return (
    <div className="relative z-[60] bg-amber-100 border-b border-amber-300 px-4 py-2 text-center text-sm text-amber-900">
      <strong>Modo demo:</strong> estás viendo turnos de ejemplo. Podés reservar y usar el panel (usuario y contraseña{" "}
      <code>admin</code>), pero los cambios no se guardan de verdad.
    </div>
  )
}
