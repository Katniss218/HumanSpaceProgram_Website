import React from 'react';
import { Rocket, Globe, Cpu, Users, Monitor, HardDrive, Command, Image as ImageIcon, Download as DownloadIcon, BookOpen, Github, FileText, Code } from 'lucide-react';
import { NavItem, GameFeature, GalleryImage, DownloadOption } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Features', path: '/features', icon: <Cpu className="w-4 h-4" /> },
  { label: 'Gallery', path: '/gallery', icon: <ImageIcon className="w-4 h-4" /> },
  { label: 'FAQ', path: '/blog', icon: <BookOpen className="w-4 h-4" /> },
  { label: 'Download', path: '/download', icon: <DownloadIcon className="w-4 h-4" /> },
];

export const FEATURES: GameFeature[] = [
  {
    title: "Real Scale Systems",
    description: "1:1 scale solar system simulation.",
    longDescription: "HSP utilizes a floating origin system and double-precision physics to render the solar system at true 1:1 scale. From the surface of Earth to the outer reaches of the Kuiper Belt, distances are physically accurate, requiring precise orbital transfers and fuel management.",
    icon: <Globe className="w-8 h-8 text-space-accent" />
  },
  {
    title: "Modular Rockets",
    description: "Procedural parts and free-form construction.",
    longDescription: "Vessels are constructed from a tree of parts, each with defined mass, drag coefficients, and thermal properties. The system supports procedural generation for fuel tanks and structural elements, allowing for arbitrary dimensions and capacities within the physics engine's constraints.",
    icon: <Cpu className="w-8 h-8 text-space-accent" />
  },
  {
    title: "Highly Flexible",
    description: "Built for modding from day one.",
    longDescription: "The architecture relies on a dependency injection system that allows mods to swap out core subsystems. Physics integrators, atmospheric models, and even the rendering pipeline can be hooked or replaced via the C# modding API.",
    icon: <Rocket className="w-8 h-8 text-space-accent" />
  },
  {
    title: "Realistic Physics",
    description: "N-body gravitation and Newtonian mechanics.",
    longDescription: "Propulsion and orbital mechanics are driven by a custom N-body physics solver. We simulate non-spherical gravity sources, atmospheric density gradients based on real telemetry data, and specific impulse variations across different pressure regimes.",
    icon: <Users className="w-8 h-8 text-space-accent" />
  },
  {
    title: "Open Source",
    description: "AGPLv3 licensed. Code-first transparency.",
    longDescription: "The entire codebase is available under the GNU Affero General Public License v3.0. We utilize a code-first approach with minimal reliance on binary assets, ensuring that the development process is transparent and version-control friendly.",
    icon: <Code className="w-8 h-8 text-space-accent" />
  },
  {
    title: "Cross Platform",
    description: "Native builds for Windows, macOS, and Linux.",
    longDescription: "Built on Unity's multi-platform pipeline, we maintain feature parity across Windows, macOS (Silicon/Intel), and Linux. The render pipeline is optimized for Vulkan and Metal, ensuring consistent performance across different hardware architectures.",
    icon: <Monitor className="w-8 h-8 text-space-accent" />
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 1, url: "https://picsum.photos/seed/space1/1280/720", caption: "Orbital Sunrise", featured: true, category: "Planetary" },
  { id: 2, url: "https://picsum.photos/seed/space2/1280/720", caption: "Lunar Base Alpha", featured: true, category: "Bases" },
  { id: 3, url: "https://picsum.photos/seed/space3/1280/720", caption: "Nebula Crossing", category: "Deep Space" },
  { id: 4, url: "https://picsum.photos/seed/space4/1280/720", caption: "Cockpit View", category: "Interiors" },
  { id: 5, url: "https://picsum.photos/seed/space5/1280/720", caption: "Rover Expedition", category: "Vehicles" },
  { id: 6, url: "https://picsum.photos/seed/space6/1280/720", caption: "Docking Procedure", category: "Stations" },
  { id: 7, url: "https://picsum.photos/seed/space7/1280/720", caption: "Atmospheric Entry", category: "Physics" },
  { id: 8, url: "https://picsum.photos/seed/space8/1280/720", caption: "Deep Space Probe", category: "Vehicles" },
  { id: 9, url: "https://picsum.photos/seed/space9/1280/720", caption: "Martian Sunset", category: "Planetary" },
  { id: 10, url: "https://picsum.photos/seed/space10/1280/720", caption: "Asteroid Mining", category: "Stations" },
  { id: 11, url: "https://picsum.photos/seed/space11/1280/720", caption: "Space Station Expansion", category: "Stations" },
  { id: 12, url: "https://picsum.photos/seed/space12/1280/720", caption: "Interstellar Voyage", category: "Deep Space" },
];

export const DOWNLOAD_OPTIONS: DownloadOption[] = [
  {
    os: "Windows (64-bit)",
    version: "v0.9.2 Beta",
    size: "450 MB",
    extension: ".exe",
    icon: <Monitor className="w-6 h-6" />,
    link: "#"
  },
  {
    os: "macOS (Universal)",
    version: "v0.9.2 Beta",
    size: "480 MB",
    extension: ".dmg",
    icon: <Command className="w-6 h-6" />,
    link: "#"
  },
  {
    os: "Linux (AppImage)",
    version: "v0.9.2 Beta",
    size: "445 MB",
    extension: ".AppImage",
    icon: <HardDrive className="w-6 h-6" />,
    link: "#"
  }
];

export const DOWNLOAD_EXTRAS = [
  {
    label: "Source Code",
    description: "The full source code on GitHub",
    icon: <Github className="w-5 h-5" />,
    link: "https://github.com/Katniss218/HumanSpaceProgram"
  },
  {
    label: "Documentation",
    description: "Technical info and API docs",
    icon: <FileText className="w-5 h-5" />,
    link: "#"
  },
  {
    label: "Tooling",
    description: "Modmaking tools, export addons, etc",
    icon: <ImageIcon className="w-5 h-5" />,
    link: "#"
  }
];

export const BLOG_CONFIG = {
  blogUrl: 'https://raw.githubusercontent.com/human-space-program/hsp/main/README.md',
  qaUrl: 'https://raw.githubusercontent.com/Katniss218/HumanSpaceProgram/master/README.md'
};

export const FAQ_DATA = [
  {
    question: "Is Human Space Program a clone of KSP?",
    answer: "No, it is designed from the ground up as a completely fresh game, and the technical architecture is quite different."
  },
  {
    question: "What makes Human Space Program different from other space games?",
    answer: ""
  },
  {
    question: "What stage of development is the game in?",
    answer: "[INSERT ANSWER: Multiplayer is planned for a later milestone. Our current focus is...]"
  },
  {
    question: "Will there be multiplayer?",
    answer: "[INSERT ANSWER: Multiplayer is planned for a later milestone. Our current focus is...]"
  },
  {
    question: "How accurate is the physics simulation?",
    answer: "The celestial simulation uses 64-bit floating point numbers, and Newtonian laws of motion by default."
  },
  {
    question: "Does the game simulate N-Body gravity?",
    answer: "Yes, and no. By default, rockets and other ships are N-Body, while planeta are 2-Body (though still Newtonian)."
  },
  {
    question: "Are there part failures or damage?",
    answer: "No, though there are plans to have that eventually."
  },
  {
    question: "Is there a career or science mode?",
    answer: "Not yet."
  },
  {
    question: "Will there be autopilot/MechJeb?",
    answer: "The game has a somewhat rudimentary avionics, more are planned for later."
  },
  {
    question: "What engine is HSP built on?",
    answer: "HSP is built on Unity, and collisions are handled by PhysX, though almost everything else is custom."
  },
  {
    question: "Is the simulation deterministic?",
    answer: "Not necessarily."
  },
  {
    question: "How are saves handled? Will my saves stop working if I update?",
    answer: "HSP stores save file data in form of JSON files. The files can be migrated when the game detects that the save was created in an earlier version."
  },
  {
    question: "Does the game support multithreading?",
    answer: "Yes, quite extensively, and even more is coming."
  },
  {
    question: "Is the game free to play?",
    answer: "Yes, Human Space Program is open source and free to play and modify, provided you use a GPL-compatible license."
  },
  {
    question: "Can I create mods?",
    answer: "Yes! In fact, the vanilla game itself is in some ways also a mod."
  },
  {
    question: "Can I create my own planets or solar systems?",
    answer: "Yes, mods can replace almost all of the vanilla game. If you're determined enough, you could even turn this into a fantasy RPG."
  },
  {
    question: "What platforms are supported?",
    answer: "[INSERT ANSWER: We currently support Windows, macOS, and Linux...]"
  }
];

export const SYSTEM_REQUIREMENTS = {
  minimum: {
    os: "Windows 10+, macOS 11+, Linux",
    processor: "AMD Ryzen 5 3600X / Intel i5-10600K",
    memory: "16 GB RAM",
    graphics: "NVIDIA RTX 3060 / AMD RX 6600",
    storage: "10 GB SSD space"
  },
  recommended: {
    os: "Windows 10+, macOS 11+, Linux",
    processor: "AMD Ryzen 7 5800X3D",
    memory: "32 GB RAM",
    graphics: "NVIDIA RTX 4070 / AMD RX 7800 XT",
    storage: "10 GB SSD space"
  }
};

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', path: '/privacy' },
  { label: 'Terms of Service', path: '/terms' },
  { label: 'Cookie Policy', path: '/cookies' },
];