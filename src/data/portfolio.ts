export interface Project {
  name: string
  description: string
  href: string
  language: string
  languageColor: string
  category: string
  year: string
}

export interface StackGroup {
  label: string
  items: string[]
}

export const PROFILE = {
  name: 'Ben Brackenbury',
  role: 'Web & iOS Developer',
  location: 'United Kingdom',
  avatarUrl: 'https://avatars.githubusercontent.com/u/13574556?v=4',
  bio: 'I design and build software for the web and Apple platforms — from Next.js applications and developer tools to native Swift apps for iPhone, iPad, Mac, and Apple Watch.',
  links: {
    github: 'https://github.com/benbrackenbury',
    githubRepos: 'https://github.com/benbrackenbury?tab=repositories',
    appStore:
      'https://apps.apple.com/us/developer/ben-brackenbury/id6828978458',
    x: 'https://x.com/ben_brackenbury',
  },
} as const

export const FEATURED_APP = {
  name: 'Redstone',
  tagline: 'SpaceX launch tracker for Apple platforms',
  description:
    'Live countdowns for Falcon 9 and Starship missions, booster reuse telemetry, launch logs, Home and Lock Screen widgets, and Live Activities across your devices.',
  href: 'https://apps.apple.com/us/app/redstone/id6755842069',
  iconUrl:
    'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5b/45/14/5b451499-2fc8-7581-0223-3c1523c6f0c4/RedstoneIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg',
  platforms: ['iPhone', 'iPad', 'Mac', 'Apple Watch'],
  badge: 'App Store',
} as const

export const PROJECTS: Project[] = [
  {
    name: 'TokenPanel',
    description:
      'Track AI token usage at a glance from a native macOS menu bar utility.',
    href: 'https://github.com/benbrackenbury/TokenPanel',
    language: 'Swift',
    languageColor: '#f05138',
    category: 'macOS',
    year: '2026',
  },
  {
    name: 'macwm',
    description:
      'A lightweight dwindle tiling window manager built natively for macOS.',
    href: 'https://github.com/benbrackenbury/macwm',
    language: 'Swift',
    languageColor: '#f05138',
    category: 'macOS',
    year: '2026',
  },
  {
    name: 'CAD',
    description:
      'Native Mac solid modeller designed for 3D printing workflows.',
    href: 'https://github.com/benbrackenbury/CAD',
    language: 'Swift',
    languageColor: '#f05138',
    category: 'macOS',
    year: '2026',
  },
  {
    name: 'starlinkstats',
    description:
      'Clean web dashboard for inspecting Starlink telemetry and connection stats.',
    href: 'https://github.com/benbrackenbury/starlinkstats',
    language: 'TypeScript',
    languageColor: '#3178c6',
    category: 'Web',
    year: '2026',
  },
  {
    name: 'rtop',
    description:
      'Responsive terminal process monitor focused on speed and clarity.',
    href: 'https://github.com/benbrackenbury/rtop',
    language: 'Rust',
    languageColor: '#dea584',
    category: 'CLI',
    year: '2026',
  },
  {
    name: 'yt2pod',
    description:
      'Turns YouTube channels into personal podcast RSS feeds automatically.',
    href: 'https://github.com/benbrackenbury/yt2pod',
    language: 'Python',
    languageColor: '#3572a5',
    category: 'Tool',
    year: '2026',
  },
]

export const STACK_GROUPS: StackGroup[] = [
  {
    label: 'Apple Platforms',
    items: ['Swift', 'SwiftUI', 'UIKit'],
  },
  {
    label: 'Web & UI',
    items: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    label: 'Backend & Systems',
    items: ['Go', 'Rust', 'C/C++', 'Python', 'PHP', 'Laravel', 'WordPress'],
  },
]
