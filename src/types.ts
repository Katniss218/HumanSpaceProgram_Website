export interface NavItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
}



export interface GalleryImage {
  id: number;
  url: string;
  caption: string;
  featured?: boolean;
  category?: string;
}

export interface DownloadOption {
  os: string;
  version: string;
  size: string;
  icon: React.ReactNode;
  link: string;
  extension?: string;
  subtitle?: string;
}

export interface Pillar {
  title: string;
  statement: string;
  highlights: string[];
  details: {
    text: string[];
    enables: string;
    diagram?: React.ReactNode;
  };
  icon: React.ReactNode;
}

export interface ComparisonItem {
  category: string;
  typical: { text: string; status: 'check' | 'x' | 'neutral' | 'wip' };
  hsp: { text: string; status: 'check' | 'x' | 'neutral' | 'wip' };
}