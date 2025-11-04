import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'i-Micro-App',
  description: 'A collection of useful micro applications',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="bg-gray-900 text-white p-4">
          <div className="container mx-auto">
            <h1 className="text-xl font-bold">i-Micro-App</h1>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}