import { getCached, setCached } from './githubService';

export type OS = 'Windows' | 'macOS' | 'Linux' | 'Unknown';

export interface DownloadArtifact {
  id: string;
  name: string;
  os: OS;
  downloadUrl: string;
  sizeBytes: number;
}

export interface DownloadRelease {
  id: string;
  version: string;
  releaseDate: string;
  artifacts: DownloadArtifact[];
  releaseNotes?: string;
  isPrerelease: boolean;
  url: string;
}

export interface DownloadProvider {
  name: string;
  indexUrl: string;
  getReleases(): Promise<DownloadRelease[]>;
  getLatestRelease(): Promise<DownloadRelease | null>;
}

export class GitHubDownloadProvider implements DownloadProvider {
  name = 'GitHub';
  indexUrl: string;
  
  constructor(private owner: string, private repo: string) {
    this.indexUrl = `https://github.com/${owner}/${repo}/releases`;
  }

  private determineOS(filename: string): OS {
    const lower = filename.toLowerCase();
    if (lower.includes('win') || lower.includes('windows') || lower.endsWith('.exe') || lower.endsWith('.msi') || lower.endsWith('.zip')) {
      return 'Windows';
    } else if (lower.includes('mac') || lower.includes('osx') || lower.endsWith('.dmg') || lower.includes('apple')) {
      return 'macOS';
    } else if (lower.includes('linux') || lower.endsWith('.tar.gz') || lower.endsWith('.appimage')) {
      return 'Linux';
    }
    // Defaulting to Windows as requested if no convention matches
    return 'Windows';
  }

  async getReleases(): Promise<DownloadRelease[]> {
    const key = `provider-releases-${this.owner}-${this.repo}`;
    const cached = getCached<DownloadRelease[]>(key);
    if (cached) return cached;

    try {
      const response = await fetch(`https://api.github.com/repos/${this.owner}/${this.repo}/releases`);
      if (!response.ok) throw new Error('Failed to fetch releases');
      const data = await response.json();
      
      const releases: DownloadRelease[] = data.map((release: any) => ({
        id: release.id.toString(),
        version: release.tag_name,
        releaseDate: release.published_at,
        releaseNotes: release.body,
        isPrerelease: release.prerelease,
        url: release.html_url,
        artifacts: release.assets.map((asset: any) => ({
          id: asset.id.toString(),
          name: asset.name,
          os: this.determineOS(asset.name),
          downloadUrl: asset.browser_download_url,
          sizeBytes: asset.size
        }))
      }));

      setCached(key, releases);
      return releases;
    } catch (error) {
      console.error('Error fetching releases from GitHub:', error);
      return [];
    }
  }

  async getLatestRelease(): Promise<DownloadRelease | null> {
    const releases = await this.getReleases();
    return releases.length > 0 ? releases[0] : null;
  }
}

// Current active provider
export const activeDownloadProvider: DownloadProvider = new GitHubDownloadProvider('Katniss218', 'HumanSpaceProgram');
