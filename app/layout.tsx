import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: "Do'kon Tizimi - Professional Boshqaruv",
  description: "Do'kon mahsulotlari, xodimlar va hisobotlarni boshqarish tizimi",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  )
}