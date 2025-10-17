import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Dustro - Multi-Concept Construction Template',
  description: 'Dustro is a multipurpose, professional, clean, creative, corporate, modern construction template suitable for Architecture, Engineering, Building services, and Real estate.',
  keywords: ['construction', 'architecture', 'engineering', 'real estate', 'building services'],
  authors: [{ name: 'Dustro' }],
  openGraph: {
    title: 'Dustro - Multi-Concept Construction Template',
    description: 'Professional construction and architecture website template',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
