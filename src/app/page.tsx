import {
  AppStoreIcon,
  ArrowUpRightIcon,
  GitHubIcon,
  StarIcon,
  XIcon,
} from '@/components/icons'
import { FEATURED_PROJECTS, PROFILE, STACK_GROUPS } from '@/data/portfolio'
import { getPinnedRepositories } from '@/lib/github'
import Image from 'next/image'

export const revalidate = 3600

export default async function Home() {
  const pinnedRepos = await getPinnedRepositories()

  return (
    <div className='section-stack'>
      {/* Intro */}
      <section className='pt-14 pb-14 sm:pt-20 sm:pb-16'>
        <div className='enter flex items-start justify-between gap-5 sm:gap-10'>
          <div className='min-w-0'>
            <h1
              id='content'
              tabIndex={-1}
              className='text-ink text-[clamp(2.15rem,1.4rem+3.2vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.045em]'
            >
              {PROFILE.name}
            </h1>
            <p className='text-ink-muted mt-3 font-mono text-xs tracking-[0.01em] sm:text-sm'>
              {PROFILE.role}
              <span aria-hidden='true' className='text-ink-subtle'>
                {' '}
                /{' '}
              </span>
              {PROFILE.location}
            </p>
          </div>

          <div className='avatar-frame relative shrink-0'>
            <Image
              src={PROFILE.avatarUrl}
              alt='Ben Brackenbury wearing Apple Vision Pro'
              width={224}
              height={224}
              priority
              fetchPriority='high'
              className='size-20 object-cover sm:size-28'
            />
          </div>
        </div>

        <p
          className='enter text-ink-secondary mt-8 max-w-[40rem] text-[1.125rem] leading-[1.7] sm:text-[1.1875rem]'
          data-i='1'
        >
          {PROFILE.bio}
        </p>

        <div
          className='enter mt-8 flex flex-wrap items-center gap-x-5 gap-y-3'
          data-i='2'
        >
          <a
            href={PROFILE.links.appStore}
            target='_blank'
            rel='noopener noreferrer'
            className='action-pill action-pill-primary group'
          >
            <AppStoreIcon className='size-4 shrink-0' />
            <span>App Store</span>
            <ArrowUpRightIcon className='arrow-shift size-3.5 opacity-75' />
          </a>

          <a
            href={PROFILE.links.github}
            target='_blank'
            rel='noopener noreferrer'
            className='group text-ink-muted hover:text-ink inline-flex items-center gap-1.5 text-sm font-medium transition-colors'
          >
            <GitHubIcon className='size-4 shrink-0' />
            <span>GitHub</span>
            <ArrowUpRightIcon className='arrow-shift size-3.5' />
          </a>

          <a
            href={PROFILE.links.x}
            target='_blank'
            rel='noopener noreferrer'
            className='group text-ink-muted hover:text-ink inline-flex items-center gap-1.5 text-sm font-medium transition-colors'
          >
            <XIcon className='size-3.5 shrink-0' />
            <span>X</span>
            <ArrowUpRightIcon className='arrow-shift size-3.5' />
          </a>
        </div>
      </section>

      {/* Featured */}
      <section id='featured' className='py-12 sm:py-16'>
        <h2 className='text-ink-muted mb-6 text-sm font-medium tracking-[-0.01em]'>
          Featured
        </h2>

        <div className='featured-list'>
          {FEATURED_PROJECTS.map((item) => (
            <div
              key={item.name}
              className='spotlight-wrap scroll-reveal'
              style={{ '--spot-glow': item.glow }}
            >
              <a
                href={item.href}
                target='_blank'
                rel='noopener noreferrer'
                className='surface-card group flex h-full flex-col rounded-2xl p-5 sm:p-6'
              >
                <div className='spotlight-inner'>
                  <div className='icon-plate shrink-0'>
                    <Image
                      src={item.iconUrl}
                      alt={item.iconAlt}
                      width={160}
                      height={160}
                      className='size-[4.5rem] object-cover sm:size-20'
                    />
                  </div>

                  <div className='flex min-w-0 flex-1 flex-col'>
                    <div className='flex items-start justify-between gap-3'>
                      <div>
                        <p className='text-accent font-mono text-[0.6875rem] tracking-[0.04em]'>
                          {item.badge}
                        </p>
                        <h3 className='text-ink mt-1 text-[1.375rem] leading-tight font-semibold tracking-[-0.03em]'>
                          {item.name}
                        </h3>
                      </div>
                      <ArrowUpRightIcon className='arrow-shift text-ink-muted group-hover:text-ink mt-1 size-4 shrink-0' />
                    </div>

                    <p className='text-ink mt-3 text-[0.9375rem] leading-snug font-medium tracking-[-0.01em]'>
                      {item.tagline}
                    </p>

                    <p className='text-ink-muted mt-2.5 flex-1 text-sm leading-relaxed'>
                      {item.description}
                    </p>

                    <p
                      className='text-ink-subtle mt-5 font-mono text-[0.6875rem] tracking-[0.01em]'
                      aria-label={item.tagsLabel}
                    >
                      {item.tags.join(' · ')}
                    </p>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Selected work (pinned GitHub repositories) */}
      <section id='work' className='py-12 sm:py-16'>
        <div className='mb-2 flex items-baseline justify-between gap-4'>
          <h2 className='text-ink-muted text-sm font-medium tracking-[-0.01em]'>
            Selected work
          </h2>
          <a
            href={PROFILE.links.githubRepos}
            target='_blank'
            rel='noopener noreferrer'
            className='group text-ink-muted hover:text-ink inline-flex items-center gap-1 text-sm transition-colors'
          >
            <span>All repositories</span>
            <ArrowUpRightIcon className='arrow-shift size-3.5' />
          </a>
        </div>

        <ul role='list' className='work-list'>
          {pinnedRepos.map((repo) => (
            <li key={repo.name} className='scroll-reveal'>
              <a
                href={repo.href}
                target='_blank'
                rel='noopener noreferrer'
                className='work-row group'
              >
                <h3 className='work-name'>{repo.name}</h3>
                <p className='work-desc'>{repo.description ?? ''}</p>
                <div className='work-meta'>
                  {repo.language ? (
                    <span className='inline-flex items-center gap-1.5'>
                      <span
                        aria-hidden='true'
                        className='size-1.5 rounded-full'
                        style={{
                          backgroundColor:
                            repo.languageColor ?? 'var(--ink-muted)',
                        }}
                      />
                      <span>{repo.language}</span>
                    </span>
                  ) : null}
                  {repo.stars > 0 && (
                    <span className='inline-flex items-center gap-1 tabular-nums'>
                      <StarIcon className='size-3.5' />
                      <span>{repo.stars}</span>
                      <span className='visually-hidden'>stars</span>
                    </span>
                  )}
                  <ArrowUpRightIcon className='arrow-shift text-ink-subtle group-hover:text-ink size-3.5' />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Stack */}
      <section id='stack' className='py-12 sm:py-16'>
        <h2 className='text-ink-muted mb-6 text-sm font-medium tracking-[-0.01em]'>
          Stack
        </h2>

        <dl className='stack-panel scroll-reveal'>
          {STACK_GROUPS.map((group) => (
            <div key={group.label} className='stack-row'>
              <dt>{group.label}</dt>
              <dd>{group.items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
