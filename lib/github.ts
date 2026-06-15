export type GitHubRepo = {
  name: string;
  description: string | null;
  stars: number;
  language: string | null;
};

export type GitHubStats = {
  publicRepos: number;
  totalStars: number;
  followers: number;
  topRepos: GitHubRepo[];
};

type GitHubProfileResponse = {
  public_repos: number;
  followers: number;
};

type GitHubRepoResponse = {
  name: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
};

const fallbackStats: GitHubStats = {
  publicRepos: 5,
  totalStars: 0,
  followers: 0,
  topRepos: [
    {
      name: 'Portfolio Site',
      description: 'Personal terminal-style portfolio website.',
      stars: 0,
      language: 'HTML'
    },
    {
      name: 'Learning Projects',
      description: 'Projects from my coding and DSA learning journey.',
      stars: 0,
      language: 'Python'
    },
    {
      name: 'App Development',
      description: 'Flutter app development practice and experiments.',
      stars: 0,
      language: 'Dart'
    }
  ]
};

export async function getGitHubStats(username = 'Jaspalsingh2463'): Promise<GitHubStats> {
  try {
    const [profileResponse, reposResponse] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        next: { revalidate: 3600 }
      }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100`, {
        next: { revalidate: 3600 }
      })
    ]);

    if (!profileResponse.ok || !reposResponse.ok) return fallbackStats;

    const profile = (await profileResponse.json()) as GitHubProfileResponse;
    const repos = (await reposResponse.json()) as GitHubRepoResponse[];
    const totalStars = repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
    const topRepos = repos
      .slice()
      .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
      .slice(0, 3)
      .map(repo => ({
        name: repo.name,
        description: repo.description,
        stars: repo.stargazers_count || 0,
        language: repo.language
      }));

    return {
      publicRepos: profile.public_repos ?? fallbackStats.publicRepos,
      totalStars,
      followers: profile.followers ?? fallbackStats.followers,
      topRepos: topRepos.length ? topRepos : fallbackStats.topRepos
    };
  } catch {
    return fallbackStats;
  }
}
