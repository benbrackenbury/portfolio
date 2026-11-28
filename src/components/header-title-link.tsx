'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PropsWithChildren } from 'react'

export default function HeaderTitleLink(props: PropsWithChildren) {
  const pathname = usePathname()
  return (
    <Link
      href='/'
      onClick={() => {
        if (pathname !== '/') return
        const reduce = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
      }}
    >
      {props.children}
    </Link>
  )
}
