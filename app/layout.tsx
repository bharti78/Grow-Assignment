import type { Metadata } from 'next'
import './globals.css'
import FontLoader from '@/components/FontLoader'

export const metadata: Metadata = {
  title: 'Lilac Template',
  description: 'Therapy for Adults in Minneapolis, MN.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="wf-loading">
      <head>
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://p.typekit.net" crossOrigin="anonymous" />
      </head>
      <body>
        <FontLoader />
        {children}
      </body>
    </html>
  )
}
