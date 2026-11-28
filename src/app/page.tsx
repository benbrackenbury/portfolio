import Image from 'next/image'

export default function Home() {
  return (
    <div>
      <section className='grid gap-10 pt-16 pb-20 sm:pt-24 md:grid-cols-[1fr_auto] md:items-end'>
        <div>
          <p className='mb-6 font-mono text-xs tracking-widest text-accent-text uppercase'>
            Developer
          </p>
          <h1 className='text-[clamp(3.5rem,11vw,9.5rem)] leading-[0.9] font-semibold tracking-tighter'>
            Ben
            <br />
            Brackenbury<span className='text-accent'>.</span>
          </h1>
          <p className='mt-8 max-w-xl text-xl leading-relaxed opacity-70 sm:text-2xl'>
            I build things for the web and iOS, from Next.js sites to native
            Swift apps.
          </p>
        </div>
        <Image
          src='https://avatars.githubusercontent.com/u/13574556?v=4'
          alt='Ben Brackenbury'
          title='Hello'
          width={400}
          height={400}
          priority
          fetchPriority='high'
          className='hero-photo size-32 rounded-full object-cover sm:size-44'
        />
      </section>

      <section className='grid gap-10 border-t border-foreground/15 py-10 sm:grid-cols-3'>
        <div>
          <h2 className='mb-3 font-mono text-xs tracking-widest text-muted uppercase'>
            Platforms
          </h2>
          <p className='text-lg'>Web, iOS</p>
        </div>
        <div>
          <h2 className='mb-3 font-mono text-xs tracking-widest text-muted uppercase'>
            Stack
          </h2>
          <p className='text-lg'>
            TypeScript, React, Next.js, Tailwind, Go, C/C++, PHP, Laravel,
            WordPress, Swift, SwiftUI, UIKit
          </p>
        </div>
        <div>
          <h2 className='mb-3 font-mono text-xs tracking-widest text-muted uppercase'>
            Elsewhere
          </h2>
          <ul className='space-y-1 text-lg'>
            <li>
              <a
                href='https://x.com/ben_brackenbury'
                target='_blank'
                rel='noopener noreferrer'
                className='underline decoration-foreground/20 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent'
              >
                <span aria-hidden='true'>𝕏</span>
                <span className='visually-hidden'>X</span>
              </a>
            </li>
            <li>
              <a
                href='https://github.com/benbrackenbury'
                target='_blank'
                rel='noopener noreferrer'
                className='underline decoration-foreground/20 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent'
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href='https://apps.apple.com/us/developer/ben-brackenbury/id1518789219'
                target='_blank'
                rel='noopener noreferrer'
                className='underline decoration-foreground/20 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent'
              >
                App Store
              </a>
            </li>
            <li>
              <a
                href='https://cursor.com/@benbrackenbury1'
                target='_blank'
                rel='noopener noreferrer'
                className='underline decoration-foreground/20 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent'
              >
                Cursor
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  )
}
