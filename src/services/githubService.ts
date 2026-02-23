const cache: Record<string, { data: any; timestamp: number }> = {};
const CACHE_DURATION = 1000 * 60 * 5; // 5 minutes

export const getCached = <T>(key: string): T | null => {
  const cached = cache[key];
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data as T;
  }
  return null;
};

export const setCached = (key: string, data: any) => {
  cache[key] = { data, timestamp: Date.now() };
};

/**
 * Service to fetch markdown content from GitHub or other external sources.
 */
export const fetchMarkdown = async (url: string): Promise<string> => {
  const cached = getCached<string>(url);
  if (cached) return cached;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch markdown: ${response.statusText}`);
    }
    const text = await response.text();
    setCached(url, text);
    return text;
  } catch (error) {
    console.error('Error fetching markdown:', error);
    return '# Error\nCould not load content at this time.';
  }
};

export interface GitHubRelease {
  tag_name: string;
  name: string;
  published_at: string;
  html_url: string;
  assets: {
    name: string;
    browser_download_url: string;
    size: number;
    download_count: number;
  }[];
}

export const fetchReleases = async (owner: string, repo: string): Promise<GitHubRelease[]> => {
  const key = `releases-${owner}-${repo}`;
  const cached = getCached<GitHubRelease[]>(key);
  if (cached) return cached;

  try {
    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/releases`);
    if (!response.ok) throw new Error('Failed to fetch releases');
    const data = await response.json();
    setCached(key, data);
    return data;
  } catch (error) {
    console.error('Error fetching releases:', error);
    return [];
  }
};

export interface RepoStats {
  stars: number;
  forks: number;
  totalDownloads: number;
}

export const fetchRepoStats = async (owner: string, repo: string): Promise<RepoStats> => {
  const key = `stats-${owner}-${repo}`;
  const cached = getCached<RepoStats>(key);
  if (cached) return cached;

  try {
    const [repoResponse, releasesResponse] = await Promise.all([
      fetch(`https://api.github.com/repos/${owner}/${repo}`),
      fetch(`https://api.github.com/repos/${owner}/${repo}/releases`)
    ]);

    if (!repoResponse.ok || !releasesResponse.ok) throw new Error('Failed to fetch stats');

    const repoData = await repoResponse.json();
    const releasesData = await releasesResponse.json();

    let totalDownloads = 0;
    releasesData.forEach((release: any) => {
      release.assets.forEach((asset: any) => {
        totalDownloads += asset.download_count;
      });
    });

    const stats = {
      stars: repoData.stargazers_count,
      forks: repoData.forks_count,
      totalDownloads
    };
    setCached(key, stats);
    return stats;
  } catch (error) {
    console.error('Error fetching repo stats:', error);
    return { stars: 0, forks: 0, totalDownloads: 0 };
  }
};
