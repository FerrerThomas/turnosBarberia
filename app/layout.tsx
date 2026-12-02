import type { Metadata } from 'next'
import './globals.css'
import { DemoBanner } from '@/components/demo-banner'

export const metadata: Metadata = {
  title: 'Estilo y Corte',
  description: 'Reservá tu turno en la barbería online.',
  generator: 'Tomas Ferrer',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body>
        <DemoBanner />
        {children}
      </body>
    </html>
  )
}
