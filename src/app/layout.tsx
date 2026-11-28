import GitHubBanner from '@/components/github-banner'
import Header from '@/parts/header'
import '@/style/index.css'
import type { Metadata, Viewport } from 'next'
import { Geist, JetBrains_Mono } from 'next/font/google'
import { PropsWithChildren } from 'react'

const geistSans = Geist({
  variable: '--font-sans',
  subsets: ['latin'],
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Ben Brackenbury',
  description: 'Web and iOS Developer in the United Kingdom',
  appleWebApp: {
    title: 'Ben Brackenbury',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f1ea' },
    { media: '(prefers-color-scheme: dark)', color: '#111110' },
  ],
  viewportFit: 'cover',
}

export default function RootLayout(props: PropsWithChildren) {
  return (
    <html lang='en' className='bg-background text-foreground'>
      <head>
        <link rel='preconnect' href='https://avatars.githubusercontent.com' />
      </head>
      <body
        className={`${geistSans.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <Header />
        <main id='content' tabIndex={-1} className='mx-auto max-w-6xl px-6 pb-12'>
          {props.children}
        </main>
        <GitHubBanner />
      </body>
    </html>
  )
}
