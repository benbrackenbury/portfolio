import {
  FALLBACK_PINNED_REPOS,
  GITHUB_USERNAME,
  type PinnedRepo,
} from '@/data/portfolio'

const HTML_ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&#x27;': "'",
}

function decodeHtmlEntities(value: string): string {
  return value.replace(
    /&(?:amp|lt|gt|quot|#39|#x27);/g,
    (entity) => HTML_ENTITIES[entity] ?? entity,
  )
}

interface GraphQLPinnedResponse {
  data?: {
    user?: {
      pinnedItems?: {
        nodes?: Array<{
          name?: string
          description?: string | null
          url?: string
          stargazerCount?: number
          primaryLanguage?: {
            name?: string
            color?: string | null
          } | null
        } | null>
      }
    }
  }
}

async function fetchPinnedViaGraphQL(
  username: string,
  token: string,
): Promise<PinnedRepo[] | null> {
  const query = `
    query PinnedRepos($login: String!) {
      user(login: $login) {
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            ... on Repository {
              name
              description
              url
              stargazerCount
              primaryLanguage {
                name
                color
              }
            }
          }
        }
      }
    }
  `

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'benbrackenbury-portfolio',
    },
    body: JSON.stringify({ query, variables: { login: username } }),
    next: { revalidate: 3600 },
  })

  if (!res.ok) return null

  const json = (await res.json()) as GraphQLPinnedResponse
  const nodes = json.data?.user?.pinnedItems?.nodes
  if (!Array.isArray(nodes) || nodes.length === 0) return null

  return nodes
    .filter((node): node is NonNullable<typeof node> =>
      Boolean(node?.name && node?.url),
    )
    .map((node) => ({
      name: node.name!,
      description: node.description?.trim() || null,
      href: node.url!,
      language: node.primaryLanguage?.name ?? null,
      languageColor: node.primaryLanguage?.color ?? null,
      stars: node.stargazerCount ?? 0,
    }))
}

async function fetchPinnedFromProfile(
  username: string,
): Promise<PinnedRepo[] | null> {
  const res = await fetch(`https://github.com/${username}`, {
    headers: {
      Accept: 'text/html',
      'User-Agent': 'benbrackenbury-portfolio',
    },
    next: { revalidate: 3600 },
  })

  if (!res.ok) return null

  const html = await res.text()
  const listMatch = html.match(
    /<ol[^>]*js-pinned-items-reorder-list[^>]*>([\s\S]*?)<\/ol>/,
  )
  if (!listMatch) return null

  const repos: PinnedRepo[] = []

  for (const itemMatch of listMatch[1].matchAll(/<li[\s\S]*?<\/li>/g)) {
    const item = itemMatch[0]
    const nameMatch = item.match(
      /<span[^>]*class="repo"[^>]*>([\s\S]*?)<\/span>/,
    )
    const hrefMatch =
      item.match(/href="(\/[^"]+)"[^>]*>\s*<span[^>]*class="repo"/) ??
      item.match(new RegExp(`href="(/${username}/[^"]+)"`))

    if (!nameMatch || !hrefMatch) continue

    const name = decodeHtmlEntities(nameMatch[1].trim())
    const href = `https://github.com${hrefMatch[1]}`

    const descRaw = item
      .match(/<p[^>]*class="pinned-item-desc[^"]*"[^>]*>([\s\S]*?)<\/p>/)?.[1]
      ?.replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim()
    const description = descRaw ? decodeHtmlEntities(descRaw) : null

    const language =
      item
        .match(/itemprop="programmingLanguage"[^>]*>([\s\S]*?)<\/span>/)?.[1]
        ?.trim() ?? null

    const languageColor =
      item
        .match(
          /class="repo-language-color"[^>]*style="background-color:\s*([^;"]+)/,
        )?.[1]
        ?.trim() ?? null

    const starsRaw =
      item.match(/aria-label="(\d+)\s+stars?"/)?.[1] ??
      item.match(/\/stargazers"[^>]*>[\s\S]*?<\/svg>\s*([\d,]+)/)?.[1]
    const stars = starsRaw ? Number(starsRaw.replace(/,/g, '')) : 0

    repos.push({
      name,
      description,
      href,
      language,
      languageColor,
      stars: Number.isFinite(stars) ? stars : 0,
    })
  }

  return repos.length > 0 ? repos : null
}

export async function getPinnedRepositories(
  username = GITHUB_USERNAME,
): Promise<PinnedRepo[]> {
  try {
    const token = process.env.GITHUB_TOKEN
    if (token) {
      const fromGraphQL = await fetchPinnedViaGraphQL(username, token)
      if (fromGraphQL && fromGraphQL.length > 0) return fromGraphQL
    }

    const fromProfile = await fetchPinnedFromProfile(username)
    if (fromProfile && fromProfile.length > 0) return fromProfile
  } catch {
    // Fall back to cached snapshot when offline or rate-limited.
  }

  return FALLBACK_PINNED_REPOS
}
