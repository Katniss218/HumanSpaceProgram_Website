import React from 'react';
import { Rocket, Globe, Cpu, Users, Monitor, HardDrive, Command, Image as ImageIcon, Download as DownloadIcon, BookOpen, Github, FileText, Code, BarChart, Heart, AlertTriangle } from 'lucide-react';
import { NavItem, GalleryImage, DownloadOption, Pillar, ComparisonItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Features', path: '/features', icon: <Cpu className="w-4 h-4" /> },
  { label: 'Gallery', path: '/gallery', icon: <ImageIcon className="w-4 h-4" /> },
  { label: 'FAQ', path: '/blog', icon: <BookOpen className="w-4 h-4" /> },
  { label: 'Download', path: '/download', icon: <DownloadIcon className="w-4 h-4" /> },
];

export const PILLARS: Pillar[] = [

  {
    title: "Modding & Extensibility",
    statement: "Nothing is sacred. Everything is replaceable.",
    highlights: ["Deep Modular Architecture", "Public C# API", "Replace-in-place Systems"],
    details: {
      text: [
        "The engine is built as a collection of loosely coupled, replaceable systems. Core components communicate through interfaces and registries rather than hard-coded dependencies.",
        "Physics solvers, atmospheric models, rendering stages, resource simulation, UI layers, and gameplay logic can be removed, extended, or replaced entirely through the C# API.",
        "Mods are not limited to adding parts — they can redefine how the simulation itself behaves."
      ],
      enables: "Total conversions, experimental physics models, alternate gameplay rulesets — even transforming the project into a completely different genre."
    },
    icon: <Code className="w-6 h-6" />
  },

  {
    title: "Orbital Mechanics",
    statement: "Gravity simulated as a continuous physical interaction.",
    highlights: ["N-Body Simulation", "Multiple Solver Types", "Modular Integrators"],
    details: {
      text: [
        "Many space games rely on 'patched conics' — an approximation where a vessel is influenced by only one celestial body at a time.",
        "HSP supports true N-body gravitation, where every relevant mass influences every other mass simultaneously.",
        "The solver architecture is modular: 2-body, N-body, analytical, and path-based approaches can coexist and be selected contextually."
      ],
      enables: "Stable Lagrange points, ballistic capture trajectories, gravitational slingshots, multi-body resonance effects, and emergent interplanetary transfer networks."
    },
    icon: <Globe className="w-6 h-6" />
  },

  {
    title: "Aerodynamics",
    statement: "Atmospheric flight governed by physical modeling.",
    highlights: ["Dynamic Drag", "Lift Modeling", "Future Empirical Model"],
    details: {
      text: [
        "The current aerodynamic model is intentionally simple but structured for expansion.",
        "Future updates will introduce a FAR-like empirical system, where drag and lift are computed based on geometry, airflow direction, and atmospheric properties rather than part categories.",
        "Aerodynamic forces integrate directly with the rigidbody and resource systems."
      ],
      enables: "Realistic reentry heating, stability-driven design constraints, high-speed atmospheric flight envelopes, and meaningful wing and control surface design."
    },
    icon: <Globe className="w-6 h-6" />
  },

  {
    title: "Vehicle Architecture",
    statement: "Vehicles are graphs, not stacks.",
    highlights: ["Graph-Based Construction", "Arbitrary Branching", "Multi-Joint Structures"],
    details: {
      text: [
        "Parts are connected as nodes in an undirected graph rather than a simple parent-child tree.",
        "This removes structural limitations — boosters can attach to boosters, trusses can form rings, and docking ports can create persistent orbital infrastructure.",
        "Launchpads, space stations, and ground facilities use the same structural abstraction as rockets — only their anchoring differs."
      ],
      enables: "Ring stations, asymmetrical ships, large orbital shipyards, modular bases, and complex multi-docked megastructures."
    },
    icon: <Rocket className="w-6 h-6" />
  },

  {
    title: "Planetary Systems",
    statement: "Entire star systems are data-driven.",
    highlights: ["Multiple Star Systems", "Dynamic System Definitions", "Save-Specific Universes"],
    details: {
      text: [
        "Solar systems are defined through structured data and factories, not hard-coded assumptions.",
        "Different saves can contain entirely different star systems.",
        "Systems can evolve over time, allowing scripted or dynamic astronomical changes."
      ],
      enables: "Custom modded star systems, alternate historical timelines, science-fiction universes, and procedurally generated planetary systems."
    },
    icon: <Rocket className="w-6 h-6" />
  },

  {
    title: "Control Systems",
    statement: "Event-driven avionics and signal routing.",
    highlights: ["Signal Graphs", "Event-Based Logic", "Component Interconnects"],
    details: {
      text: [
        "Control is modeled as signal propagation between components rather than a monolithic input handler.",
        "Engines, actuators, RCS, and sensors can be wired through configurable logical pathways.",
        "Control surfaces and actuators can respond to compound signals, automation logic, or custom modded controllers."
      ],
      enables: "Custom autopilots, failover systems, stage sequencing logic, and emergent control architectures."
    },
    icon: <Rocket className="w-6 h-6" />
  },

  {
    title: "Resource Flow",
    statement: "Propellants behave like physical substances.",
    highlights: ["Lumped-Parameter Simulation", "Dynamic Tank States", "Real-Time Flow"],
    details: {
      text: [
        "Resources are not abstract counters. Tanks maintain internal state including mass distribution and pressure approximations.",
        "A physics-grounded lumped-parameter model determines how fluids move through pipes and between tanks.",
        "Flow depends on connectivity, pressure differences, and system configuration."
      ],
      enables: "Boiloff, ullage effects, crossfeed behavior, phase transitions, pressurization systems, and realistic propellant management."
    },
    icon: <Rocket className="w-6 h-6" />
  },

  {
    title: "Scenarios",
    statement: "Define the starting conditions of your universe.",
    highlights: ["Custom Start Dates", "Infrastructure Presets", "Configurable Origins"],
    details: {
      text: [
        "Scenarios define initial celestial configurations, technological state, starting funds, infrastructure, and homeworld selection.",
        "Players or modders can create structured starting points ranging from early rocketry to interplanetary civilizations."
      ],
      enables: "Historical recreations, alternate timelines, sandbox presets, and narrative-driven campaign setups."
    },
    icon: <Rocket className="w-6 h-6" />
  },

  {
    title: "Reference Frames",
    statement: "Precision at astronomical scale.",
    highlights: ["Floating Origin", "Floating Velocity", "Hierarchical Frames"],
    details: {
      text: [
        "To maintain numerical precision across solar-system distances, the active scene is recentered dynamically using floating origin techniques.",
        "Velocity frames are also shifted to avoid precision loss at high orbital speeds.",
        "Reference frames are first-class objects — they can translate, rotate, and nest hierarchically."
      ],
      enables: "Stable long-duration simulations, interplanetary travel without jitter, and near-constant precision regardless of distance from the origin."
    },
    icon: <Monitor className="w-6 h-6" />
  },

  {
    title: "Save & Serialization",
    statement: "Transparent, inspectable persistence.",
    highlights: ["Plain JSON Saves", "Version Migration DSL", "External Tool Friendly"],
    details: {
      text: [
        "Save files are human-readable JSON structures. They can be inspected, version-controlled, or programmatically modified.",
        "A structured migration system allows saves and content definitions to evolve safely between versions.",
        "Serialization mappings are explicit and extensible."
      ],
      enables: "Manual save editing, scripted mission generation, external analysis tools, collaborative ship sharing, and long-term compatibility."
    },
    icon: <HardDrive className="w-6 h-6" />
  }
];


export const PLANNED_FEATURES: Pillar[] = [

  {
    title: "Rendering Overhaul",
    statement: "Space rendered with physical and visual fidelity.",
    highlights: ["Advanced PBR", "Volumetric Atmospheres", "Procedural Terrain"],
    details: {
      text: [
        "A full rendering pipeline overhaul is planned, including advanced physically based shading and terrain systems.",
        "Volumetric clouds, atmospheric scattering LUTs, terrain displacement, forests, rock formations, and large-scale cities are planned.",
        "Rendering improvements will integrate directly with planetary scale and lighting models."
      ],
      enables: "Visual fidelity comparable to modern simulation titles without compromising physical scale."
    },
    icon: <ImageIcon className="w-6 h-6" />
  },

  {
    title: "Career Mode & Base Building",
    statement: "Structured progression with infrastructure growth.",
    highlights: ["Economy", "Research Tree", "Facility Expansion"],
    details: {
      text: [
        "Players manage funding, accept contracts, unlock technologies, and expand infrastructure.",
        "Launchpads, VABs, research facilities, and production chains become physical assets rather than menu abstractions."
      ],
      enables: "A long-term progression loop grounded in engineering, logistics, and strategic expansion."
    },
    icon: <BarChart className="w-6 h-6" />
  },

  {
    title: "Ground Support Equipment",
    statement: "Launch operations are systems, not buttons.",
    highlights: ["Fuel Farms", "Transport Lines", "Launch Infrastructure"],
    details: {
      text: [
        "Rockets require fueling, transport, and preparation through simulated infrastructure.",
        "Ground facilities are persistent, upgradeable entities integrated into the vehicle graph system."
      ],
      enables: "Realistic pre-launch operations and meaningful infrastructure planning."
    },
    icon: <Rocket className="w-6 h-6" />
  },

  {
    title: "Life Support",
    statement: "Crew survival as an engineering problem.",
    highlights: ["Atmospheric Management", "Thermal Systems", "Radiation Protection"],
    details: {
      text: [
        "Closed-loop environmental systems regulate oxygen, carbon dioxide, temperature, and waste.",
        "Radiation exposure and solar events introduce mission risk factors.",
        "Long-duration missions require sustainable system design."
      ],
      enables: "Colony-scale life support systems and high-stakes deep-space missions."
    },
    icon: <Heart className="w-6 h-6" />
  },

  {
    title: "Part Damage & Failures",
    statement: "Engineering under stress.",
    highlights: ["Material Stress Modeling", "Soft-Body Elements", "Optional Failure Modes"],
    details: {
      text: [
        "Structural stresses, thermal loads, and dynamic forces can damage components.",
        "Failures range from degraded performance to catastrophic breakups.",
        "Systems remain optional for players who prefer a less punitive experience."
      ],
      enables: "Emergent problem-solving scenarios and engineering-driven risk management."
    },
    icon: <AlertTriangle className="w-6 h-6" />
  },

  {
    title: "Procedural Systems",
    statement: "Design parts parametrically.",
    highlights: ["Resizable Components", "Dynamic Mass Calculation", "Geometry-Driven Properties"],
    details: {
      text: [
        "Parts can be resized and reshaped parametrically.",
        "Mass, volume, and aerodynamic properties are computed dynamically from geometry and material definitions."
      ],
      enables: "Mission-optimized vehicles, reduced part clutter, and distinctive structural aesthetics."
    },
    icon: <Cpu className="w-6 h-6" />
  }
];


export const COMPARISON_DATA: ComparisonItem[] = [
  // Core simulation fundamentals
  { category: "Scale", typical: { text: "Smaller 1:10 / 1:4 scale", status: "neutral" }, hsp: { text: "Full 1:1 scale", status: "check" } },
  { category: "Numerical Precision", typical: { text: "64-bit", status: "check" }, hsp: { text: "64-bit", status: "check" } },
  { category: "Gravity Model", typical: { text: "Keplerian patched conics", status: "neutral" }, hsp: { text: "Newtonian N-body + Newtonian 2-body", status: "check" } },
  { category: "Time Warp", typical: { text: "On-rails warp", status: "neutral" }, hsp: { text: "Physical / On-rails warp", status: "check" } },

  // Environment simulation
  { category: "Atmospheric Model", typical: { text: "Density curves", status: "neutral" }, hsp: { text: "Density curves", status: "neutral" } },
  { category: "Aerodynamic Simulation", typical: { text: "Semi-empirical/lookup", status: "neutral" }, hsp: { text: "Semi-empirical/lookup", status: "wip" } },
  { category: "Thermal Simulation", typical: { text: "Semi-empirical/lookup", status: "neutral" }, hsp: { text: "Semi-empirical/lookup", status: "wip" } },

  // Vehicle architecture & physics
  { category: "Vehicle Topology", typical: { text: "Tree", status: "x" }, hsp: { text: "Graph", status: "check" } },
  { category: "Structural Physics", typical: { text: "Jointed rigidbodies", status: "x" }, hsp: { text: "Hybrid / fused rigidbody", status: "check" } },
  { category: "Resource Flow", typical: { text: "Rule-based crossfeed", status: "neutral" }, hsp: { text: "Physics-based (lumped-parameter)", status: "neutral" } },
  { category: "Failure Modeling", typical: { text: "Limited", status: "neutral" }, hsp: { text: "None", status: "wip" } },

  // Flight systems
  { category: "Autopilot / SAS", typical: { text: "Rudimentary", status: "x" }, hsp: { text: "None", status: "wip" } },
  { category: "Mission Planning", typical: { text: "Maneuver nodes", status: "check" }, hsp: { text: "None", status: "wip" } },

  // Game structure
  { category: "Game modes", typical: { text: "Career + sandbox", status: "check" }, hsp: { text: "Sandbox", status: "wip" } },
  { category: "Onboarding", typical: { text: "In-game tutorials", status: "check" }, hsp: { text: "None", status: "wip" } },
  { category: "Multiplayer", typical: { text: "Singleplayer only", status: "neutral" }, hsp: { text: "Singleplayer only", status: "neutral" } },

  // Presentation
  { category: "Graphics", typical: { text: "Production art", status: "check" }, hsp: { text: "In-progress art", status: "wip" } },
  { category: "Audio", typical: { text: "Production audio", status: "check" }, hsp: { text: "In-progress audio", status: "wip" } },
  { category: "Interiors", typical: { text: "Varies", status: "check" }, hsp: { text: "No IVA", status: "wip" } },

  // Platform / ecosystem
  { category: "Performance Scaling", typical: { text: "Optimized", status: "check" }, hsp: { text: "Optimized", status: "check" } },
  { category: "Mod support", typical: { text: "Usually good", status: "check" }, hsp: { text: "Very good", status: "check" } },
  { category: "Licensing", typical: { text: "Proprietary", status: "x" }, hsp: { text: "Open-Source", status: "check" } }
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
    question: "Is Human Space Program (HSP) just a clone of KSP?",
    answer: "No, HSP has different [imo better] architecture and long-term design goals."
  },
  {
    question: "How is HSP different from other space games?",
    answer: "Different mechanics, depth, planned depth."
  },
  {
    question: "What stage of development is HSP currently in?",
    answer: "HSP is currently in early Alpha, but most of the core systems are in place and functioning."
  },
  {
    question: "Does HSP have multiplayer?",
    answer: "No, but its internals are decoupled enough that someone could probably make a mod for that."
  },
  {
    question: "How realistic is the physics simulation?",
    answer: "The celestial simulation uses 64-bit floating point numbers and Newtonian mechanics by default, whereas collisions use 32-bit PhysX engine in local scene space."
  },
  {
    question: "Does HSP simulate full N-body gravity?",
    answer: "Partly, Vessels do use N-body gravity by default, but celestial bodies typically use 2-body Newtonian gravity. Point masses only. Mods can extend it by adding their own solvers, gravity providers, etc."
  },
  {
    question: "Does HSP simulate part failures or damage?",
    answer: "Not yet, though it is planned for a future milestone."
  },
  {
    question: "Is there a career mode or science progression?",
    answer: "Not yet, it will come later."
  },
  {
    question: "Does HSP include autopilot or MechJeb-style features?",
    answer: "There is currently basic avionics/stability assist, and a quite fun connection system. More advanced guidance and automation features are planned."
  },
  {
    question: "What engine is HSP built with?",
    answer: "HSP is built with Unity, collisions use PhysX, graphics use DirectX/OpenGL/Vulkan (platform-dependent), and all actual game systems are custom-built."
  },
  {
    question: "How does the save system work? Will updates break my saves?",
    answer: "Saves are JSON files located in `Saves` directory. Each save belongs to a 'Timeline', where you can have multiple saves acting like snapshots. Migrations can upgrade saves from older versions. Mods can modify/add their own migrations."
  },
  {
    question: "Is HSP free and open source?",
    answer: "Yes, HSP is open source, and free to play and modify under a GPL-compatible license."
  },
  {
    question: "Can I create mods for HSP?",
    answer: "Yes, the architecture is designed to be as moddable as possible. The core game is not a monolithic block, but a collection of mostly self-contained bricks that talk to each other via HSPEvents, with the default Vanilla implementations built on top of that. Almost everything in the game can be changed or replaced: Parts, Planets, Mechanics, UI, etc."
  },
  {
    question: "Can I create my own planets or entire solar systems?",
    answer: "Yes. Mods can replace or extend nearly all parts of the default game, including celestial bodies."
  },
  {
    question: "What platforms does HSP support?",
    answer: "Currently only builds for Windows are provided. Though, it is possible to build it from source for any OS. Each commit originating a version is marked appropriately."
  },
  {
    question: "Is HSP 1:1 scale, or smaller?",
    answer: "HSP uses our real solar system by default."
  },
  {
    question: "Will HSP run on lower-end hardware?",
    answer: "Will it run? Yes. Will it run at a decent framerate? Maybe. Will it run at high graphics settings? No."
  },
  {
    question: "Is HSP intended to be realistic or accessible?",
    answer: "It's more 'realistic' than e.g. RealismOverhaul, but I have some plans on how to introduce these mechanics to the player in a hopefully understandable way."
  },
  {
    question: "Can I play it casually, or is it hardcore-only?",
    answer: "You can play it however you want :)"
  },
  {
    question: "Where can I follow development or contribute?",
    answer: "It's more 'realistic' than e.g. RealismOverhaul, but I have some plans on how to introduce these mechanics to the player in a hopefully understandable way."
  },
  {
    question: "Is HSP compatible with KSP mods?",
    answer: "Uhh... No, it isn't. And it won't be - the architecture is completely different."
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