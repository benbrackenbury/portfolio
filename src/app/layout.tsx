import { PROFILE } from '@/data/portfolio'
import Footer from '@/parts/footer'
import Header from '@/parts/header'
import '@/style/index.css'
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { PropsWithChildren } from 'react'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: PROFILE.name,
  description:
    'Web and iOS developer in the United Kingdom building Next.js applications, developer tools, and native Swift apps.',
  appleWebApp: {
    title: PROFILE.name,
  },
  openGraph: {
    title: PROFILE.name,
    description:
      'Web and iOS developer in the United Kingdom building Next.js applications, developer tools, and native Swift apps.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf9' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0b0d' },
  ],
  viewportFit: 'cover',
}

export default function RootLayout(props: PropsWithChildren) {
  return (
    <html lang='en' className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel='preconnect' href='https://avatars.githubusercontent.com' />
        <link rel='preconnect' href='https://is1-ssl.mzstatic.com' />
      </head>
      <body className='bg-canvas text-ink font-sans antialiased'>
        <Header />
        <main className='mx-auto max-w-3xl px-5 sm:px-6'>{props.children}</main>
        <Footer />
      </body>
    </html>
  )
}
