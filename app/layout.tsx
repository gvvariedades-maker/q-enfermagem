import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Q-Enfermagem',
  description: 'Plataforma de Questões',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-br">
      <body className="bg-[#F4F7F9] text-gray-900 antialiased">
        {children}
      </body>
    </html>
  )
}