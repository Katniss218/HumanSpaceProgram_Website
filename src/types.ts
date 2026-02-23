export interface NavItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
}

export interface GameFeature {
  title: string;
  description: string;
  longDescription?: string;
  icon: React.ReactNode;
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

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}