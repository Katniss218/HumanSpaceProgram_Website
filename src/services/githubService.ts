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
  commits: number;
  contributors: number;
  createdAt: string;
  lastCommitDate: string;
}

export const fetchRepoStats = async (owner: string, repo: string): Promise<RepoStats> => {
  const key = `stats-${owner}-${repo}`;
  const cached = getCached<RepoStats>(key);
  if (cached) return cached;

  try {
    const [repoResponse, releasesResponse, commitsResponse, contributorsResponse] = await Promise.all([
      fetch(`https://api.github.com/repos/${owner}/${repo}`),
      fetch(`https://api.github.com/repos/${owner}/${repo}/releases`),
      fetch(`https://api.github.com/repos/${owner}/${repo}/commits?per_page=1`),
      fetch(`https://api.github.com/repos/${owner}/${repo}/contributors?per_page=1&anon=true`)
    ]);

    if (!repoResponse.ok) throw new Error('Failed to fetch repo stats');

    const repoData = await repoResponse.json();
    
    // Calculate downloads
    let totalDownloads = 0;
    if (releasesResponse.ok) {
      const releasesData = await releasesResponse.json();
      if (Array.isArray(releasesData)) {
        releasesData.forEach((release: any) => {
          release.assets.forEach((asset: any) => {
            totalDownloads += asset.download_count;
          });
        });
      }
    }

    // Estimate commits from Link header & get last commit date
    let commits = 0;
    let lastCommitDate = new Date().toISOString(); // Default to now if fail

    if (commitsResponse.ok) {
      const linkHeader = commitsResponse.headers.get('link');
      if (linkHeader) {
        const match = linkHeader.match(/page=(\d+)>; rel="last"/);
        if (match) {
          commits = parseInt(match[1], 10);
        }
      } else {
        commits = 1; 
      }

      // Get last commit date from the first commit in the list
      const commitsData = await commitsResponse.json();
      if (Array.isArray(commitsData) && commitsData.length > 0) {
        lastCommitDate = commitsData[0].commit.committer.date;
      }
    }

    // Estimate contributors from Link header
    let contributors = 0;
    if (contributorsResponse.ok) {
        const linkHeader = contributorsResponse.headers.get('link');
        if (linkHeader) {
          const match = linkHeader.match(/page=(\d+)>; rel="last"/);
          if (match) {
            contributors = parseInt(match[1], 10);
          }
        } else {
            contributors = 1;
        }
    }

    const stats = {
      stars: repoData.stargazers_count,
      forks: repoData.forks_count,
      totalDownloads,
      commits,
      contributors,
      createdAt: repoData.created_at,
      lastCommitDate
    };
    setCached(key, stats);
    return stats;
  } catch (error) {
    console.error('Error fetching repo stats:', error);
    return { 
      stars: 0, 
      forks: 0, 
      totalDownloads: 0, 
      commits: 0, 
      contributors: 0, 
      createdAt: new Date().toISOString(), 
      lastCommitDate: new Date().toISOString() 
    };
  }
};
