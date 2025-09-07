import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { ConditionalLayout } from '../components/conditional-layout'

export const metadata: Metadata = {
  title: 'Shop Management SaaS',
  description: 'Multi-tenant shop management platform',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {/* <ConditionalLayout> */}
          {children}
        {/* </ConditionalLayout> */}
        <Analytics />
      </body>
    </html>
  )
}
