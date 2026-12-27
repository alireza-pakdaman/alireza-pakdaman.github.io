import snapshot from './github-snapshot.json';
import { profile } from './profile';

export interface Repo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  pushed_at: string;
  /** Bytes of code per language, as GitHub counts them. */
  languages: Record<string, number>;
}

/**
 * Fetched once at build time. Falls back to the committed snapshot if the
 * GitHub API is unreachable or rate-limited, so a build never fails on it.
 */
export async function getRepos(): Promise<{ repos: Repo[]; live: boolean }> {
  try {
    const token = import.meta.env.GITHUB_TOKEN ?? process.env.GITHUB_TOKEN;
    const get = async (url: string) => {
      const res = await fetch(url, {
        headers: {
          Accept: 'application/vnd.github+json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
      if (!res.ok) throw new Error(`GitHub API ${res.status}`);
      return res.json();
    };
    const all = (await get(
      `https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=updated`
    )) as (Repo & { fork: boolean; languages_url: string })[];
    const repos = await Promise.all(
      all
        .filter((r) => !r.fork)
        .map(async ({ name, description, language, stargazers_count, html_url, pushed_at, languages_url }) => ({
          name,
          description,
          language,
          stargazers_count,
          html_url,
          pushed_at,
          languages: await get(languages_url),
        }))
    );
    if (repos.length === 0) throw new Error('empty response');
    return { repos, live: true };
  } catch {
    return { repos: snapshot as Repo[], live: false };
  }
}

/**
 * Share of the code per language; anything under 1% counts as "Other".
 * Notebooks are left out, because most of their size is saved output.
 */
export function languageStats(repos: Repo[], top = 6): { language: string; share: number }[] {
  const bytes = new Map<string, number>();
  for (const r of repos) {
    for (const [language, n] of Object.entries(r.languages)) {
      if (language !== 'Jupyter Notebook') bytes.set(language, (bytes.get(language) ?? 0) + n);
    }
  }
  const total = [...bytes.values()].reduce((sum, n) => sum + n, 0);
  const head = [...bytes.entries()]
    .map(([language, n]) => ({ language, share: n / total }))
    .sort((a, b) => b.share - a.share)
    .filter(({ share }) => share >= 0.01)
    .slice(0, top);
  const rest = 1 - head.reduce((sum, { share }) => sum + share, 0);
  if (rest > 0.0005) head.push({ language: 'Other', share: rest });
  return head;
}
