'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PropsWithChildren } from 'react'

interface HeaderTitleLinkProps extends PropsWithChildren {
  className?: string
}

export default function HeaderTitleLink({
  children,
  className,
}: HeaderTitleLinkProps) {
  const pathname = usePathname()

  return (
    <Link
      href='/'
      className={className}
      onClick={() => {
        if (pathname !== '/') return
        const reduce = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
      }}
    >
      {children}
    </Link>
  )
}
