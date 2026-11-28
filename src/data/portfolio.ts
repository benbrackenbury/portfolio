export interface FeaturedProject {
  name: string
  tagline: string
  description: string
  href: string
  iconUrl: string
  iconAlt: string
  badge: string
  tags: string[]
  tagsLabel: string
  glow: string
}

export interface PinnedRepo {
  name: string
  description: string | null
  href: string
  language: string | null
  languageColor: string | null
  stars: number
}

export interface StackGroup {
  label: string
  items: string[]
}

export const GITHUB_USERNAME = 'benbrackenbury'

export const PROFILE = {
  name: 'Ben Brackenbury',
  role: 'Web & iOS developer',
  location: 'United Kingdom',
  avatarUrl: 'https://avatars.githubusercontent.com/u/13574556?v=4',
  bio: 'I build web apps, developer tools, and native Swift software for iPhone, iPad, Mac, and Apple Watch.',
  links: {
    github: `https://github.com/${GITHUB_USERNAME}`,
    githubRepos: `https://github.com/${GITHUB_USERNAME}?tab=repositories`,
    appStore:
      'https://apps.apple.com/us/developer/ben-brackenbury/id6828978458',
    x: 'https://x.com/benbrackenbury',
  },
} as const

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    name: 'Redstone',
    tagline: 'SpaceX launch tracker for Apple platforms',
    description:
      'Tracks SpaceX launches with live countdowns for Falcon 9 and Starship, booster reuse stats, launch logs, widgets, and Live Activities.',
    href: 'https://apps.apple.com/us/app/redstone/id6755842069',
    iconUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5b/45/14/5b451499-2fc8-7581-0223-3c1523c6f0c4/RedstoneIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg',
    iconAlt: 'Redstone app icon',
    badge: 'App Store',
    tags: ['iPhone', 'iPad', 'Mac', 'Apple Watch'],
    tagsLabel: 'Supported Apple platforms',
    glow: '#c2410c',
  },
  {
    name: 'Starlink Stats',
    tagline: 'Public Starlink figures with sources and dates',
    description:
      'Tracks satellites in orbit, inclination shells, ground tracks, launch history, revenue, and direct-to-cell coverage, with a source and date on every number.',
    href: 'https://starlinkstats.com/',
    iconUrl: 'https://starlinkstats.com/icon/512',
    iconAlt: 'Starlink Stats icon',
    badge: 'starlinkstats.com',
    tags: ['Satellites', 'Ground tracks', 'Launch history', 'Direct to cell'],
    tagsLabel: 'Starlink Stats sections',
    glow: '#0284c7',
  },
]

export const FALLBACK_PINNED_REPOS: PinnedRepo[] = [
  {
    name: 'dotfiles',
    description: null,
    href: 'https://github.com/benbrackenbury/dotfiles',
    language: 'Shell',
    languageColor: '#89e051',
    stars: 0,
  },
  {
    name: 'MacGPT',
    description: 'ChatGPT in your menu bar',
    href: 'https://github.com/benbrackenbury/MacGPT',
    language: 'Swift',
    languageColor: '#F05138',
    stars: 10,
  },
  {
    name: 'RPi-NDVI',
    description: 'NDVI using RPi camera',
    href: 'https://github.com/benbrackenbury/RPi-NDVI',
    language: 'Python',
    languageColor: '#3572A5',
    stars: 6,
  },
  {
    name: 'Sheep-Tracking',
    description: 'CS23820 C/C++ Assignment',
    href: 'https://github.com/benbrackenbury/Sheep-Tracking',
    language: 'C',
    languageColor: '#555555',
    stars: 0,
  },
  {
    name: 'TokenPanel',
    description: 'AI token use in your menubar',
    href: 'https://github.com/benbrackenbury/TokenPanel',
    language: 'Swift',
    languageColor: '#F05138',
    stars: 0,
  },
]

export const STACK_GROUPS: StackGroup[] = [
  {
    label: 'Apple platforms',
    items: ['Swift', 'SwiftUI', 'UIKit'],
  },
  {
    label: 'Web',
    items: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    label: 'Backend & systems',
    items: ['Go', 'Rust', 'C/C++', 'Python', 'PHP', 'Laravel', 'WordPress'],
  },
]
