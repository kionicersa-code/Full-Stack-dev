import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kioni Cerss - Full-Stack Developer & Software Engineer',
  description: 'Portfolio of Kioni Cerss, a Full-Stack Developer & Software Engineer.',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">{children}</body>
    </html>
  )
}
