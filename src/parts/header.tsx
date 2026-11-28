import HeaderTitleLink from '@/components/header-title-link'
import Link from 'next/link'

export default function Header() {
  return (
    <header className='mx-auto flex max-w-6xl items-center justify-between border-b border-foreground/15 px-6 py-5 text-sm tracking-wide'>
      <a href='#content' className='skip-link visually-hidden'>
        Skip to main content
      </a>
      <HeaderTitleLink>
        <span className='font-medium uppercase'>
          Ben Brackenbury<span className='text-accent'>.</span>
        </span>
      </HeaderTitleLink>
      <nav aria-label='Primary'>
        <ul className='flex items-center gap-6 uppercase'>
          <li>
            <Link
              href='https://github.com/benbrackenbury'
              target='_blank'
              rel='noopener noreferrer'
              className='opacity-60 transition-colors duration-300 hover:text-accent hover:opacity-100'
            >
              GitHub
            </Link>
          </li>
          <li>
            <Link
              href='https://apps.apple.com/us/developer/ben-brackenbury/id6828978458'
              target='_blank'
              rel='noopener noreferrer'
              className='opacity-60 transition-colors duration-300 hover:text-accent hover:opacity-100'
            >
              App Store
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
