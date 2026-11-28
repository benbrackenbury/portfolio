'use client'

import { useEffect, useState } from 'react'

interface UKTimeState {
  label: string
  isoTime: string
}

function getUKTime(date: Date): UKTimeState {
  const label = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
    hour12: false,
  }).format(date)

  const isoTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date)

  return { label, isoTime }
}

export default function UKTime() {
  const [time, setTime] = useState<UKTimeState | null>(null)

  useEffect(() => {
    const update = () => setTime(getUKTime(new Date()))
    update()
    const id = window.setInterval(update, 30_000)
    return () => window.clearInterval(id)
  }, [])

  if (!time) return null

  return (
    <>
      <span aria-hidden='true' className='text-ink-subtle'>
        ·
      </span>
      <time
        dateTime={time.isoTime}
        className='text-ink-muted font-mono text-xs tabular-nums'
      >
        {time.label}
      </time>
    </>
  )
}
