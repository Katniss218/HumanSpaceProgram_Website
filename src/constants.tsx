import React from 'react';
import { Rocket, Globe, Cpu, Users, Monitor, HardDrive, Command, Image as ImageIcon, Download as DownloadIcon, BookOpen, Github, FileText, Code, BarChart, Heart, AlertTriangle } from 'lucide-react';
import { NavItem, GalleryImage, DownloadOption, Pillar, ComparisonItem } from './types';
import { FeatureText, FeatureEnables, FeatureCode, FeatureImage, FeatureNodes, FeatureTwoColumn } from './components/features/FeatureBlocks';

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
    content: (
      <FeatureTwoColumn 
        left={
          <FeatureCode 
            label="System Registration API"
            code={`// Example: Replacing the default Gravity Provider
public class CustomGravityProvider : IGravityProvider 
{
    public Vector3d GetGravity(Vector3d position) 
    {
        // Custom gravity logic here
        return Vector3d.zero;
    }
}

// Registering the new system
HSPRegistry.Systems.Register<IGravityProvider>(new CustomGravityProvider());`}
          />
        }
        right={
          <>
            <FeatureText>The engine is built as a collection of loosely coupled, replaceable systems. Core components communicate through interfaces and registries rather than hard-coded dependencies.</FeatureText>
            <FeatureText>Physics solvers, atmospheric models, rendering stages, resource simulation, UI layers, and gameplay logic can be removed, extended, or replaced entirely through the C# API.</FeatureText>
            <FeatureText>Mods are not limited to adding parts — they can redefine how the simulation itself behaves.</FeatureText>
            <FeatureEnables>Total conversions, experimental physics models, alternate gameplay rulesets — even transforming the project into a completely different genre.</FeatureEnables>
          </>
        }
      />
    ),
    icon: <Code className="w-6 h-6" />
  },
  {
    title: "Orbital Mechanics",
    statement: "Gravity simulated as a continuous physical interaction.",
    highlights: ["N-Body Simulation", "Multiple Solver Types", "Modular Integrators"],
    content: (
      <FeatureTwoColumn 
        left={
          <FeatureImage 
            label="N-Body Influence Map"
            src="https://picsum.photos/seed/nbody/800/800"
            alt="N-Body Gravity"
          />
        }
        right={
          <>
            <FeatureText>Many space games rely on 'patched conics' — an approximation where a vessel is influenced by only one celestial body at a time.</FeatureText>
            <FeatureText>HSP supports true N-body gravitation, where every relevant mass influences every other mass simultaneously.</FeatureText>
            <FeatureText>The solver architecture is modular: 2-body, N-body, analytical, and path-based approaches can coexist and be selected contextually.</FeatureText>
            <FeatureEnables>Stable Lagrange points, ballistic capture trajectories, gravitational slingshots, multi-body resonance effects, and emergent interplanetary transfer networks.</FeatureEnables>
          </>
        }
      />
    ),
    icon: <Globe className="w-6 h-6" />
  },
  {
    title: "Aerodynamics",
    statement: "Atmospheric flight governed by physical modeling.",
    highlights: ["Dynamic Drag", "Lift Modeling", "Future Empirical Model"],
    content: (
      <>
        <FeatureText>The current aerodynamic model is intentionally simple but structured for expansion.</FeatureText>
        <FeatureText>Future updates will introduce a FAR-like empirical system, where drag and lift are computed based on geometry, airflow direction, and atmospheric properties rather than part categories.</FeatureText>
        <FeatureText>Aerodynamic forces integrate directly with the rigidbody and resource systems.</FeatureText>
        <FeatureEnables>Realistic reentry heating, stability-driven design constraints, high-speed atmospheric flight envelopes, and meaningful wing and control surface design.</FeatureEnables>
      </>
    ),
    icon: <Globe className="w-6 h-6" />
  },
  {
    title: "Vehicle Architecture",
    statement: "Vehicles are graphs, not stacks.",
    highlights: ["Graph-Based Construction", "Arbitrary Branching", "Multi-Joint Structures"],
    content: (
      <>
        <FeatureText>Parts are connected as nodes in an undirected graph rather than a simple parent-child tree.</FeatureText>
        <FeatureText>This removes structural limitations — boosters can attach to boosters, trusses can form rings, and docking ports can create persistent orbital infrastructure.</FeatureText>
        <FeatureText>Launchpads, space stations, and ground facilities use the same structural abstraction as rockets — only their anchoring differs.</FeatureText>
        <FeatureImage 
          src="https://picsum.photos/seed/graph/1200/400"
          alt="Graph Architecture"
        />
        <FeatureEnables>Ring stations, asymmetrical ships, large orbital shipyards, modular bases, and complex multi-docked megastructures.</FeatureEnables>
      </>
    ),
    icon: <Rocket className="w-6 h-6" />
  },
  {
    title: "Planetary Systems",
    statement: "Entire star systems are data-driven.",
    highlights: ["Multiple Star Systems", "Dynamic System Definitions", "Save-Specific Universes"],
    content: (
      <>
        <FeatureText>Solar systems are defined through structured data and factories, not hard-coded assumptions.</FeatureText>
        <FeatureText>Different saves can contain entirely different star systems.</FeatureText>
        <FeatureText>Systems can evolve over time, allowing scripted or dynamic astronomical changes.</FeatureText>
        <FeatureEnables>Custom modded star systems, alternate historical timelines, science-fiction universes, and procedurally generated planetary systems.</FeatureEnables>
      </>
    ),
    icon: <Rocket className="w-6 h-6" />
  },
  {
    title: "Control Systems",
    statement: "Event-driven avionics and signal routing.",
    highlights: ["Signal Graphs", "Event-Based Logic", "Component Interconnects"],
    content: (
      <FeatureTwoColumn 
        left={
          <FeatureNodes 
            label="Avionics Signal Graph"
            nodes={[
              { id: '1', label: 'Inertial Sensor', type: 'input', connections: ['2'] },
              { id: '2', label: 'PID Controller', type: 'logic', connections: ['3', '4'] },
              { id: '3', label: 'Gimbal Actuator', type: 'output', connections: [] },
              { id: '4', label: 'RCS Thruster', type: 'output', connections: [] }
            ]}
          />
        }
        right={
          <>
            <FeatureText>Control is modeled as signal propagation between components rather than a monolithic input handler.</FeatureText>
            <FeatureText>Engines, actuators, RCS, and sensors can be wired through configurable logical pathways.</FeatureText>
            <FeatureText>Control surfaces and actuators can respond to compound signals, automation logic, or custom modded controllers.</FeatureText>
            <FeatureEnables>Custom autopilots, failover systems, stage sequencing logic, and emergent control architectures.</FeatureEnables>
          </>
        }
      />
    ),
    icon: <Rocket className="w-6 h-6" />
  },
  {
    title: "Resource Flow",
    statement: "Propellants behave like physical substances.",
    highlights: ["Lumped-Parameter Simulation", "Dynamic Tank States", "Real-Time Flow"],
    content: (
      <>
        <FeatureText>Resources are not abstract counters. Tanks maintain internal state including mass distribution and pressure approximations.</FeatureText>
        <FeatureText>A physics-grounded lumped-parameter model determines how fluids move through pipes and between tanks.</FeatureText>
        <FeatureText>Flow depends on connectivity, pressure differences, and system configuration.</FeatureText>
        <FeatureEnables>Boiloff, ullage effects, crossfeed behavior, phase transitions, pressurization systems, and realistic propellant management.</FeatureEnables>
      </>
    ),
    icon: <Rocket className="w-6 h-6" />
  },
  {
    title: "Scenarios",
    statement: "Define the starting conditions of your universe.",
    highlights: ["Custom Start Dates", "Infrastructure Presets", "Configurable Origins"],
    content: (
      <>
        <FeatureText>Scenarios define initial celestial configurations, technological state, starting funds, infrastructure, and homeworld selection.</FeatureText>
        <FeatureText>Players or modders can create structured starting points ranging from early rocketry to interplanetary civilizations.</FeatureText>
        <FeatureEnables>Historical recreations, alternate timelines, sandbox presets, and narrative-driven campaign setups.</FeatureEnables>
      </>
    ),
    icon: <Rocket className="w-6 h-6" />
  },
  {
    title: "Reference Frames",
    statement: "Precision at astronomical scale.",
    highlights: ["Floating Origin", "Floating Velocity", "Hierarchical Frames"],
    content: (
      <>
        <FeatureText>To maintain numerical precision across solar-system distances, the active scene is recentered dynamically using floating origin techniques.</FeatureText>
        <FeatureText>Velocity frames are also shifted to avoid precision loss at high orbital speeds.</FeatureText>
        <FeatureText>Reference frames are first-class objects — they can translate, rotate, and nest hierarchically.</FeatureText>
        <FeatureEnables>Stable long-duration simulations, interplanetary travel without jitter, and near-constant precision regardless of distance from the origin.</FeatureEnables>
      </>
    ),
    icon: <Monitor className="w-6 h-6" />
  },
  {
    title: "Save & Serialization",
    statement: "Transparent, inspectable persistence.",
    highlights: ["Plain JSON Saves", "Version Migration DSL", "External Tool Friendly"],
    content: (
      <FeatureTwoColumn 
        left={
          <FeatureCode 
            label="Save File Structure"
            code={`{
  "version": "0.1.0",
  "timeline": "main",
  "vessels": [
    {
      "id": "vessel-123",
      "name": "Orbiter 1",
      "orbit": {
        "semiMajorAxis": 6771000,
        "eccentricity": 0.001
      }
    }
  ]
}`}
          />
        }
        right={
          <>
            <FeatureText>Save files are human-readable JSON structures. They can be inspected, version-controlled, or programmatically modified.</FeatureText>
            <FeatureText>A structured migration system allows saves and content definitions to evolve safely between versions.</FeatureText>
            <FeatureText>Serialization mappings are explicit and extensible.</FeatureText>
            <FeatureEnables>Manual save editing, scripted mission generation, external analysis tools, collaborative ship sharing, and long-term compatibility.</FeatureEnables>
          </>
        }
      />
    ),
    icon: <HardDrive className="w-6 h-6" />
  }
];



export const PLANNED_FEATURES: Pillar[] = [
  {
    title: "Rendering Overhaul",
    statement: "Space rendered with physical and visual fidelity.",
    highlights: ["Advanced PBR", "Volumetric Atmospheres", "Procedural Terrain"],
    content: (
      <>
        <FeatureText>A full rendering pipeline overhaul is planned, including advanced physically based shading and terrain systems.</FeatureText>
        <FeatureText>Volumetric clouds, atmospheric scattering LUTs, terrain displacement, forests, rock formations, and large-scale cities are planned.</FeatureText>
        <FeatureText>Rendering improvements will integrate directly with planetary scale and lighting models.</FeatureText>
        <FeatureText>Techniques include Hybrid Forward+ rendering, cascaded shadow maps, and raymarched shadows for eclipses.</FeatureText>
        <FeatureEnables isPlanned>Visual fidelity comparable to modern simulation titles without compromising physical scale.</FeatureEnables>
      </>
    ),
    icon: <ImageIcon className="w-6 h-6" />
  },
  {
    title: "Career Mode & Base Building",
    statement: "Structured progression with infrastructure growth.",
    highlights: ["Economy", "Research Tree", "Facility Expansion"],
    content: (
      <>
        <FeatureText>Players manage funding, accept contracts, unlock technologies, and expand infrastructure.</FeatureText>
        <FeatureText>Launchpads, VABs, research facilities, and production chains become physical assets rather than menu abstractions.</FeatureText>
        <FeatureText>Research is driven by 'Engineering Experience' (EE) gained from missions, which is processed by staffed labs into Research Progress.</FeatureText>
        <FeatureText>Program management includes financial planning, personnel hiring, and inventory management.</FeatureText>
        <FeatureEnables isPlanned>A long-term progression loop grounded in engineering, logistics, and strategic expansion.</FeatureEnables>
      </>
    ),
    icon: <BarChart className="w-6 h-6" />
  },
  {
    title: "Ground Support Equipment",
    statement: "Launch operations are systems, not buttons.",
    highlights: ["Fuel Farms", "Transport Lines", "Launch Infrastructure"],
    content: (
      <>
        <FeatureText>Rockets require fueling, transport, and preparation through simulated infrastructure.</FeatureText>
        <FeatureText>Ground facilities are persistent, upgradeable entities integrated into the vehicle graph system.</FeatureText>
        <FeatureText>Players design custom launchpads with Mobile Launch Platforms (MLPs), crawler-ways, and fluid logistics.</FeatureText>
        <FeatureText>Water deluge systems must be engineered with tanks, pipes, and nozzles to protect pads from exhaust damage.</FeatureText>
        <FeatureEnables isPlanned>Realistic pre-launch operations and meaningful infrastructure planning.</FeatureEnables>
      </>
    ),
    icon: <Rocket className="w-6 h-6" />
  },
  {
    title: "Life Support",
    statement: "Crew survival as an engineering problem.",
    highlights: ["Atmospheric Management", "Thermal Systems", "Radiation Protection"],
    content: (
      <>
        <FeatureText>Closed-loop environmental systems regulate oxygen, carbon dioxide, temperature, and waste.</FeatureText>
        <FeatureText>Radiation exposure and solar events introduce mission risk factors.</FeatureText>
        <FeatureText>Long-duration missions require sustainable system design.</FeatureText>
        <FeatureText>Construction of sensitive components may require 'Cleanroom' environments projected by specialized facility parts.</FeatureText>
        <FeatureEnables isPlanned>Colony-scale life support systems and high-stakes deep-space missions.</FeatureEnables>
      </>
    ),
    icon: <Heart className="w-6 h-6" />
  },
  {
    title: "Part Damage & Failures",
    statement: "Engineering under stress.",
    highlights: ["Material Stress Modeling", "Soft-Body Elements", "Optional Failure Modes"],
    content: (
      <>
        <FeatureText>Structural stresses, thermal loads, and dynamic forces can damage components.</FeatureText>
        <FeatureText>Failures range from degraded performance to catastrophic breakups.</FeatureText>
        <FeatureText>Systems remain optional for players who prefer a less punitive experience.</FeatureText>
        <FeatureText>Reliability is dynamic, based on a design's 'Flight Heritage' and the 'Quality Assurance' level chosen during manufacturing.</FeatureText>
        <FeatureEnables isPlanned>Emergent problem-solving scenarios and engineering-driven risk management.</FeatureEnables>
      </>
    ),
    icon: <AlertTriangle className="w-6 h-6" />
  },
  {
    title: "Procedural Systems",
    statement: "Design parts parametrically.",
    highlights: ["Resizable Components", "Dynamic Mass Calculation", "Geometry-Driven Properties"],
    content: (
      <>
        <FeatureText>Parts can be resized and reshaped parametrically.</FeatureText>
        <FeatureText>Mass, volume, and aerodynamic properties are computed dynamically from geometry and material definitions.</FeatureText>
        <FeatureText>Players can save custom configurations as 'Presets' which become reusable, standard parts in their library.</FeatureText>
        <FeatureText>Procedural templates allow for high-cost tooling but low-cost reproduction of custom hardware.</FeatureText>
        <FeatureEnables isPlanned>Mission-optimized vehicles, reduced part clutter, and distinctive structural aesthetics.</FeatureEnables>
      </>
    ),
    icon: <Cpu className="w-6 h-6" />
  }
];


export const COMPARISON_DATA: ComparisonItem[] = [
  // Core simulation fundamentals
  { category: "Scale", typical: { text: "Usually smaller scale", status: "neutral" }, hsp: { text: "Full 1:1 scale", status: "neutral" } },
  { category: "Numerical Precision", typical: { text: "64-bit", status: "check" }, hsp: { text: "64-bit", status: "check" } },
  { category: "Gravity Model", typical: { text: "Keplerian patched conics", status: "neutral" }, hsp: { text: "Newtonian N-body + Newtonian 2-body", status: "check" } },
  { category: "Time Warp", typical: { text: "On-rails warp", status: "neutral" }, hsp: { text: "Physical / On-rails warp", status: "check" } },

  // Environment simulation
  { category: "Atmospheric Model", typical: { text: "Density curves", status: "neutral" }, hsp: { text: "Density curves", status: "neutral" } },
  { category: "Aerodynamic Simulation", typical: { text: "Semi-empirical/lookup", status: "neutral" }, hsp: { text: "Future: FAR-like empirical", status: "wip" } },
  { category: "Thermal Simulation", typical: { text: "Semi-empirical/lookup", status: "neutral" }, hsp: { text: "Future: Semi-empirical", status: "wip" } },

  // Vehicle architecture & physics
  { category: "Vehicle Topology", typical: { text: "Tree", status: "x" }, hsp: { text: "Graph", status: "check" } },
  { category: "Structural Physics", typical: { text: "Jointed rigidbodies", status: "x" }, hsp: { text: "Hybrid / fused jointed rigidbodies", status: "check" } },
  { category: "Resource Flow", typical: { text: "Rules-based crossfeed", status: "neutral" }, hsp: { text: "Physics-based (lumped-parameter)", status: "neutral" } },
  { category: "Failure Modeling", typical: { text: "Limited", status: "neutral" }, hsp: { text: "Planned: Detailed stress/wear", status: "wip" } },

  // Flight systems
  { category: "Autopilot / SAS", typical: { text: "Rudimentary", status: "x" }, hsp: { text: "Basic stability assist", status: "check" } },
  { category: "Mission Planning", typical: { text: "Maneuver nodes", status: "check" }, hsp: { text: "Basic trajectory lines", status: "wip" } },

  // Game structure
  { category: "Game modes", typical: { text: "Career + sandbox", status: "check" }, hsp: { text: "Sandbox (Career planned)", status: "wip" } },
  { category: "Scenarios / missions", typical: { text: "Varies", status: "neutral" }, hsp: { text: "Full support", status: "check" } },
  { category: "Onboarding", typical: { text: "In-game tutorials", status: "check" }, hsp: { text: "Planned: Tutorials", status: "wip" } },
  { category: "Multiplayer", typical: { text: "Singleplayer only", status: "neutral" }, hsp: { text: "Singleplayer only", status: "neutral" } },

  // Presentation
  { category: "Graphics", typical: { text: "Production art", status: "check" }, hsp: { text: "In-progress art", status: "wip" } },
  { category: "Audio", typical: { text: "Production audio", status: "check" }, hsp: { text: "In-progress audio", status: "wip" } },
  { category: "Interiors", typical: { text: "Varies", status: "check" }, hsp: { text: "Planned", status: "wip" } },

  // Platform / ecosystem
  { category: "Performance Scaling", typical: { text: "Optimized", status: "check" }, hsp: { text: "Optimized", status: "check" } },
  { category: "Mod support", typical: { text: "Usually good", status: "check" }, hsp: { text: "Very good", status: "check" } },
  { category: "Licensing", typical: { text: "Proprietary", status: "x" }, hsp: { text: "Permissive", status: "check" } }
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
    question: "What engine is HSP built with?",
    answer: "HSP is built with Unity, collisions use PhysX, graphics use DirectX/OpenGL/Vulkan (platform-dependent), and all actual game systems are custom-built."
  },
  {
    question: "Does HSP have multiplayer?",
    answer: "No, though its architecture are decoupled enough that I expect someone to be able to make a mod for that."
  },
  {
    question: "Does HSP simulate full N-body gravity?",
    answer: "Partly, Vessels do use N-body gravity by default, but celestial bodies typically use 2-body Newtonian gravity. Point masses only. Mods can extend it by adding their own solvers, gravity providers, etc."
  },
  {
    question: "Does HSP simulate part failures or damage?",
    answer: "Not yet, but a detailed system for material stress, wear, and manufacturing quality is planned. The goal is to make engineering reliability a core gameplay mechanic."
  },
  {
    question: "Is there a career mode or science progression?",
    answer: "Not yet, but a deep career mode is planned. It will feature 'Factorio-like' logistics, base building, and an experience-based R&D system rather than simple science points."
  },
  {
    question: "Does HSP include autopilot or MechJeb-style features?",
    answer: "There is currently basic avionics/stability assist, and a quite fun connection system. More advanced guidance and automation features are planned."
  },
  {
    question: "How does the save system work? Will updates break my saves?",
    answer: "Saves are JSON files located in `Saves` directory. Each save belongs to a 'Timeline', where you can have multiple saves acting like snapshots. Migrations can upgrade saves from older versions. Mods can modify/add their own migrations."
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
    answer: "There are appropriate links on the download page, and social links in the footer."
  },
  {
    question: "Is HSP compatible with KSP mods?",
    answer: "It can't be. Even though both use Unity, the architecture is completely different."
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