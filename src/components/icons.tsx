interface IconProps {
  className?: string
}

export function BrandMark({ className = 'size-5' }: IconProps) {
  return (
    <svg
      aria-hidden='true'
      viewBox='0 0 24 24'
      fill='none'
      className={className}
    >
      <rect
        x='1'
        y='1'
        width='22'
        height='22'
        rx='6'
        className='fill-ink stroke-line-strong'
        strokeWidth='1'
      />
      <text
        x='12'
        y='15.2'
        textAnchor='middle'
        className='fill-canvas font-sans text-[10.5px] font-semibold tracking-[-0.04em]'
      >
        BB
      </text>
    </svg>
  )
}

export function ArrowUpRightIcon({ className = 'size-3.5' }: IconProps) {
  return (
    <svg
      aria-hidden='true'
      viewBox='0 0 16 16'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.6'
      strokeLinecap='round'
      strokeLinejoin='round'
      className={className}
    >
      <path d='M4.5 11.5 11.5 4.5' />
      <path d='M5.5 4.5h6v6' />
    </svg>
  )
}

export function GitHubIcon({ className = 'size-4' }: IconProps) {
  return (
    <svg
      aria-hidden='true'
      viewBox='0 0 24 24'
      fill='currentColor'
      className={className}
    >
      <path d='M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.08 11.08 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z' />
    </svg>
  )
}

export function AppStoreIcon({ className = 'size-4' }: IconProps) {
  return (
    <svg
      aria-hidden='true'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.9'
      strokeLinecap='round'
      strokeLinejoin='round'
      className={className}
    >
      <path d='M12 4.5 5.2 16.5' />
      <path d='m12 4.5 6.8 12' />
      <path d='M4 16.5h9.2' />
      <path d='M16.2 16.5H20' />
      <path d='m7.2 19.5-1.1 1.9' />
      <path d='m16.8 19.5 1.1 1.9' />
    </svg>
  )
}

export function XIcon({ className = 'size-3.5' }: IconProps) {
  return (
    <svg
      aria-hidden='true'
      viewBox='0 0 24 24'
      fill='currentColor'
      className={className}
    >
      <path d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z' />
    </svg>
  )
}

export function StarIcon({ className = 'size-3.5' }: IconProps) {
  return (
    <svg
      aria-hidden='true'
      viewBox='0 0 16 16'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.4'
      strokeLinejoin='round'
      className={className}
    >
      <path d='m8 2 1.85 3.75 4.15.6-3 2.92.71 4.13L8 11.45 4.29 13.4 5 9.27 2 6.35l4.15-.6L8 2Z' />
    </svg>
  )
}
