import { PROFILE } from '@/data/portfolio'

export default function Footer() {
  return (
    <footer className='mx-auto mt-20 max-w-4xl px-5 pb-14 sm:px-6'>
      <div className='border-line text-ink-muted flex flex-wrap items-center justify-between gap-4 border-t pt-7 text-sm'>
        <p className='tabular-nums'>
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
        <nav aria-label='Social'>
          <ul className='flex flex-wrap items-center gap-x-5 gap-y-1'>
            <li>
              <a
                href={PROFILE.links.github}
                target='_blank'
                rel='noopener noreferrer'
                className='footer-link'
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={PROFILE.links.appStore}
                target='_blank'
                rel='noopener noreferrer'
                className='footer-link'
              >
                App Store
              </a>
            </li>
            <li>
              <a
                href={PROFILE.links.x}
                target='_blank'
                rel='noopener noreferrer'
                className='footer-link'
              >
                X
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
