# ✂️ Estilo & Corte — Turnos de barbería

Es una web para que los clientes de una barbería saquen turno solos: eligen el día, ven qué horarios quedan libres, dejan sus datos y listo. Del otro lado, el barbero tiene un panel con todas las reservas, estadísticas y la opción de marcarlas como completadas o cancelarlas.

👉 **Probala acá:** https://turnos-barberia-neon.vercel.app

> 💡 Si la base de datos no está conectada, la web arranca en **modo demo** con turnos de ejemplo alrededor de la fecha de hoy. Podés reservar y usar el panel (usuario `admin`, contraseña `admin`), pero los cambios no se guardan de verdad. Los datos de muestra están en `lib/demo.ts`.

## Capturas

| Inicio | Elegir horario |
|---|---|
| ![Inicio](docs/capturas/inicio.png) | ![Elegir horario](docs/capturas/reservas.png) |
| **Panel del barbero** | **Gestión de reservas** |
| ![Panel de administración](docs/capturas/panel.png) | ![Gestión de reservas](docs/capturas/gestion.png) |

## ¿Qué se puede hacer?

**Clientes**
- Reservar en 3 pasos: fecha → horario → datos (nombre, apellido, teléfono y mail opcional).
- Solo aparecen los horarios libres, de 10 a 19 h cada media hora, y no se puede reservar dos veces el mismo turno.

**Barbero** (`/admin`)
- Resumen con el total de reservas, las de hoy, las de los próximos 7 días y la comparación con el mes anterior.
- Lista de reservas con buscador por nombre o teléfono y filtros por estado y por fecha.
- Marcar turnos como completados, cancelarlos o reactivarlos.

## ¿Con qué está hecho?

- **Next.js + React**, con **Tailwind** y componentes de **shadcn/ui**
- **MongoDB Atlas** como base de datos, usando las API Routes de Next
- Deploy en **Vercel**

## Correrla en tu compu

```bash
npm install
npm run dev
```

Para guardar las reservas de verdad necesitás un archivo `.env.local` con la conexión a MongoDB (sin esto, arranca en modo demo):

```
MONGODB_URI=mongodb+srv://usuario:contraseña@tu-cluster.mongodb.net
```

Y abrís http://localhost:3000.
