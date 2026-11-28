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
    <div className='divide-line divide-y'>
      {/* Intro */}
      <section className='pt-12 pb-12 sm:pt-16 sm:pb-14'>
        <div className='flex items-center gap-4 sm:gap-5'>
          <div className='ring-line-strong/60 relative shrink-0 overflow-clip rounded-2xl ring-1'>
            <Image
              src={PROFILE.avatarUrl}
              alt='Ben Brackenbury wearing Apple Vision Pro'
              width={144}
              height={144}
              priority
              fetchPriority='high'
              className='block size-16 object-cover sm:size-[72px]'
            />
          </div>

          <div className='min-w-0'>
            <h1
              id='content'
              tabIndex={-1}
              className='text-ink text-[clamp(1.75rem,1.35rem+1.6vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.035em]'
            >
              {PROFILE.name}
            </h1>
            <p className='text-ink-muted mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm'>
              <span>{PROFILE.role}</span>
              <span aria-hidden='true' className='text-ink-subtle'>
                ·
              </span>
              <span>{PROFILE.location}</span>
            </p>
          </div>
        </div>

        <p className='text-ink-secondary mt-6 max-w-[58ch] text-[1.0625rem] leading-[1.65]'>
          {PROFILE.bio}
        </p>

        <div className='mt-7 flex flex-wrap items-center gap-2.5'>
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
            className='action-pill group'
          >
            <GitHubIcon className='text-ink-muted group-hover:text-ink size-4 shrink-0 transition-colors' />
            <span>GitHub</span>
            <ArrowUpRightIcon className='arrow-shift text-ink-muted group-hover:text-ink size-3.5 transition-colors' />
          </a>

          <a
            href={PROFILE.links.x}
            target='_blank'
            rel='noopener noreferrer'
            className='action-pill group'
          >
            <XIcon className='text-ink-muted group-hover:text-ink size-3.5 shrink-0 transition-colors' />
            <span>X</span>
            <ArrowUpRightIcon className='arrow-shift text-ink-muted group-hover:text-ink size-3.5 transition-colors' />
          </a>
        </div>
      </section>

      {/* Featured */}
      <section className='py-12 sm:py-14'>
        <h2 className='text-ink-muted mb-5 text-sm font-medium tracking-[-0.01em]'>
          Featured
        </h2>

        <div className='space-y-4'>
          {FEATURED_PROJECTS.map((item) => (
            <div key={item.name} className='spotlight-wrap'>
              <a
                href={item.href}
                target='_blank'
                rel='noopener noreferrer'
                className='surface-card group block rounded-2xl p-5 sm:p-6'
              >
                <div className='spotlight-inner'>
                  <div className='shrink-0'>
                    <div className='ring-line-strong/70 overflow-clip rounded-[18px] shadow-sm ring-1'>
                      <Image
                        src={item.iconUrl}
                        alt={item.iconAlt}
                        width={144}
                        height={144}
                        className='block size-16 object-cover sm:size-[72px]'
                      />
                    </div>
                  </div>

                  <div className='min-w-0 flex-1'>
                    <div className='flex items-start justify-between gap-3'>
                      <div className='flex flex-wrap items-center gap-2'>
                        <h3 className='text-ink text-lg font-semibold tracking-[-0.02em]'>
                          {item.name}
                        </h3>
                        <span className='bg-accent-soft text-accent inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium'>
                          {item.badge}
                        </span>
                      </div>
                      <ArrowUpRightIcon className='arrow-shift text-ink-muted group-hover:text-ink mt-1 size-4 shrink-0' />
                    </div>

                    <p className='text-ink-secondary mt-1 text-sm font-medium'>
                      {item.tagline}
                    </p>

                    <p className='text-ink-muted mt-2.5 max-w-[54ch] text-sm leading-relaxed'>
                      {item.description}
                    </p>

                    <ul
                      role='list'
                      className='tag-list mt-4'
                      aria-label={item.tagsLabel}
                    >
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className='border-line bg-surface-subtle text-ink-secondary rounded-md border px-2 py-0.5 font-mono text-xs'
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Selected work (pinned GitHub repositories) */}
      <section id='work' className='scroll-reveal py-12 sm:py-14'>
        <div className='mb-5 flex items-baseline justify-between gap-4'>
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

        <ul role='list' className='projects-grid'>
          {pinnedRepos.map((repo) => (
            <li key={repo.name} className='project-item'>
              <a
                href={repo.href}
                target='_blank'
                rel='noopener noreferrer'
                className='surface-card project-card group rounded-xl p-5'
              >
                <div className='flex items-start justify-between gap-3'>
                  <h3 className='text-ink text-[0.9375rem] font-semibold tracking-[-0.015em]'>
                    {repo.name}
                  </h3>
                  <ArrowUpRightIcon className='arrow-shift text-ink-muted group-hover:text-ink mt-0.5 size-3.5 shrink-0' />
                </div>

                <p className='text-ink-secondary text-sm leading-relaxed'>
                  {repo.description ?? ''}
                </p>

                <div className='text-ink-muted flex items-center justify-between gap-3 pt-2 font-mono text-xs'>
                  {repo.language ? (
                    <span className='inline-flex items-center gap-1.5'>
                      <span
                        aria-hidden='true'
                        className='size-2 rounded-full'
                        style={{
                          backgroundColor:
                            repo.languageColor ?? 'var(--ink-muted)',
                        }}
                      />
                      <span>{repo.language}</span>
                    </span>
                  ) : (
                    <span />
                  )}

                  {repo.stars > 0 && (
                    <span className='inline-flex items-center gap-1 tabular-nums'>
                      <StarIcon className='size-3.5' />
                      <span>{repo.stars}</span>
                      <span className='visually-hidden'>stars</span>
                    </span>
                  )}
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Stack */}
      <section id='stack' className='scroll-reveal py-12 sm:py-14'>
        <h2 className='text-ink-muted mb-5 text-sm font-medium tracking-[-0.01em]'>
          Stack
        </h2>

        <dl className='stack-panel divide-line border-line bg-surface divide-y overflow-clip rounded-2xl border'>
          {STACK_GROUPS.map((group) => (
            <div
              key={group.label}
              className='grid gap-3 px-5 py-4 sm:grid-cols-[11rem_1fr] sm:items-baseline sm:gap-6 sm:px-6'
            >
              <dt className='text-ink text-sm font-medium'>{group.label}</dt>
              <dd>
                <ul role='list' className='tag-list'>
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className='border-line bg-surface-subtle text-ink-secondary rounded-md border px-2.5 py-0.5 font-mono text-xs'
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
