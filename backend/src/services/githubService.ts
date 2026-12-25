export interface GitHubSummary {
  configured: boolean;
  username: string | null;
  profile: {
    login: string;
    name: string | null;
    avatarUrl: string;
    htmlUrl: string;
    publicRepos: number;
    followers: number;
    following: number;
    bio: string | null;
  } | null;
  repositories: Array<{
    name: string;
    description: string | null;
    htmlUrl: string;
    language: string | null;
    stargazersCount: number;
    forksCount: number;
    updatedAt: string;
  }>;
  languages: Array<{ name: string; count: number }>;
  fetchedAt: string | null;
  error?: string;
}

const cache = new Map<string, { expiresAt: number; data: GitHubSummary }>();
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

export async function fetchGitHubSummary(rawUsername: string | null | undefined): Promise<GitHubSummary> {
  const username = rawUsername?.trim();
  if (!username) {
    return {
      configured: false,
      username: null,
      profile: null,
      repositories: [],
      languages: [],
      fetchedAt: null,
    };
  }

  const cached = cache.get(username.toLowerCase());
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'my-digital-universe-portfolio',
    };

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=12&type=owner`,
        { headers }
      ),
    ]);

    if (!userRes.ok) {
      return {
        configured: true,
        username,
        profile: null,
        repositories: [],
        languages: [],
        fetchedAt: new Date().toISOString(),
        error: `GitHub API returned status ${userRes.status}.`,
      };
    }

    const userJson = (await userRes.json()) as Record<string, unknown>;
    const reposJson = reposRes.ok ? ((await reposRes.json()) as Array<Record<string, unknown>>) : [];

    const languageMap = new Map<string, number>();
    const repositories = reposJson
      .filter((r) => !r.fork)
      .slice(0, 6)
      .map((r) => {
        const lang = typeof r.language === 'string' ? r.language : null;
        if (lang) {
          languageMap.set(lang, (languageMap.get(lang) ?? 0) + 1);
        }
        return {
          name: String(r.name ?? ''),
          description: typeof r.description === 'string' ? r.description : null,
          htmlUrl: String(r.html_url ?? ''),
          language: lang,
          stargazersCount: Number(r.stargazers_count ?? 0),
          forksCount: Number(r.forks_count ?? 0),
          updatedAt: String(r.updated_at ?? ''),
        };
      });

    // Count languages across all fetched non-fork repos
    languageMap.clear();
    for (const r of reposJson) {
      if (r.fork) continue;
      if (typeof r.language === 'string' && r.language.trim()) {
        languageMap.set(r.language, (languageMap.get(r.language) ?? 0) + 1);
      }
    }

    const languages = Array.from(languageMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    const summary: GitHubSummary = {
      configured: true,
      username,
      profile: {
        login: String(userJson.login ?? username),
        name: typeof userJson.name === 'string' ? userJson.name : null,
        avatarUrl: String(userJson.avatar_url ?? ''),
        htmlUrl: String(userJson.html_url ?? ''),
        publicRepos: Number(userJson.public_repos ?? 0),
        followers: Number(userJson.followers ?? 0),
        following: Number(userJson.following ?? 0),
        bio: typeof userJson.bio === 'string' ? userJson.bio : null,
      },
      repositories,
      languages,
      fetchedAt: new Date().toISOString(),
    };

    cache.set(username.toLowerCase(), {
      expiresAt: Date.now() + CACHE_TTL_MS,
      data: summary,
    });

    return summary;
  } catch {
    return {
      configured: true,
      username,
      profile: null,
      repositories: [],
      languages: [],
      fetchedAt: new Date().toISOString(),
      error: 'Unable to reach GitHub REST API at this time.',
    };
  }
}

