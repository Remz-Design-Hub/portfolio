import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Geist } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage' })

export const metadata: Metadata = {
  title: 'Remie T. Arcayos — 2D/3D Animator, Motion Designer & Graphic Artist',
  description:
    'Portfolio of Remie T. Arcayos, an animation graduate specializing in 2D/3D animation, motion design, and graphic design. Available for freelance and studio roles.',
  openGraph: {
    title: 'Remie T. Arcayos — Animator & Graphic Artist',
    description: '2D/3D animation, motion design, and brand visuals.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0f1115',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`bg-background ${geist.variable} ${bricolage.variable}`}>
      <body>{children}</body>
    </html>
  )
}
