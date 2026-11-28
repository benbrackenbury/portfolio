import HeaderTitleLink from '@/components/header-title-link'
import { BrandMark } from '@/components/icons'
import { PROFILE } from '@/data/portfolio'

export default function Header() {
  return (
    <header className='site-header border-line sticky top-0 z-10 border-b'>
      <a href='#content' className='skip-link visually-hidden'>
        Skip to main content
      </a>
      <div className='mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6'>
        <HeaderTitleLink className='text-ink inline-flex items-center gap-2.5 text-sm font-medium tracking-[-0.015em] transition-opacity hover:opacity-80'>
          <BrandMark className='size-6 shrink-0' />
          <span>{PROFILE.name}</span>
        </HeaderTitleLink>

        <nav aria-label='Primary'>
          <ul className='flex items-center gap-x-4 gap-y-1 text-sm sm:gap-x-5'>
            <li>
              <a href='#work' className='nav-link'>
                Work
              </a>
            </li>
            <li>
              <a href='#stack' className='nav-link'>
                Stack
              </a>
            </li>
            <li>
              <a
                href={PROFILE.links.github}
                target='_blank'
                rel='noopener noreferrer'
                className='nav-link'
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={PROFILE.links.appStore}
                target='_blank'
                rel='noopener noreferrer'
                className='nav-link'
              >
                App Store
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
