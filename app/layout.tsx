import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Revolution Travel DZ — Your IATA Certified Travel Agency',
  description:
    'Book flights, Umrah packages, and tailored itineraries across Algeria and beyond with Revolution Travel DZ.',
  generator: 'Revolution Travel DZ',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
