import React from "react"
import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Toaster } from '@/components/ui/toaster'
import { AdminModal } from '@/components/admin/admin-modal'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" })

export const metadata: Metadata = {
  title: 'Stay Bliss - Conciergerie & Solutions IT Professionnelles',
  description: 'Excellence en gestion immobilière et solutions informatiques innovantes. Confiez-nous vos biens en location journalière et vos projets IT.',
  keywords: 'conciergerie, location journalière, gestion immobilière, solutions IT, développement web, consulting IT, Stay Bliss',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Toaster />
        <AdminModal />
        <Analytics />
      </body>
    </html>
  )
}
