export const theme = {
  colors: {
    primary: {
      main: 'text-space-accent',
      bg: 'bg-space-accent',
      border: 'border-space-accent',
      hover: 'hover:bg-emerald-500',
      glow: 'shadow-space-accent/20',
      faintBg: 'bg-space-accent/10',
    },
    background: {
      page: 'bg-space-950',
      surface: 'bg-space-900', // Cards, main elements, main grid background
      elevated: 'bg-space-800', // Hover states, action items, secondary elements
      highlight: 'bg-space-700', // Active states
    },
    text: {
      primary: 'text-white',
      secondary: 'text-gray-300', // Brightened from gray-400
      tertiary: 'text-gray-400', // Brightened from gray-500
    },
    border: {
      base: 'border-white/10',
      primary: 'border-space-accent/40', // The green topped border
    }
  },
  layout: {
    container: 'max-w-7xl mx-auto px-8 sm:px-12 lg:px-16',
    section: 'py-24',
    gap: {
      section: 'gap-24',
      card: 'gap-6',
      item: 'gap-5',
    }
  },
  effects: {
    shadow: {
      card: 'shadow-[0_4px_32px_rgba(0,0,0,0.2)]',
      glow: 'shadow-lg',
    },
    transition: {
      base: 'transition-all duration-300',
    }
  },
  // Component-specific semantic definitions
  // These act as the "source of truth" for component styling
  components: {
    typography: {
      hero: 'font-display text-4xl md:text-5xl font-black uppercase tracking-tighter text-white',
      h1: 'font-display text-3xl md:text-4xl font-black uppercase tracking-tighter text-white',
      h2: 'font-display text-xl font-bold uppercase tracking-tight text-white',
      h3: 'font-display text-lg font-bold uppercase tracking-tight text-white',
      body: 'font-sans text-sm font-normal leading-relaxed text-gray-300', // Brightened and removed 'light' weight
      caption: 'font-sans text-xs font-normal leading-tight text-gray-400', // Brightened
      code: 'font-mono text-sm text-gray-200 bg-white/5 px-1.5 py-0.5 rounded',
    },
    button: {
      base: 'inline-flex items-center justify-center font-bold transition-all duration-300 rounded-xl active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
      size: {
        normal: 'px-6 py-3 text-lg',
        small: 'px-4 py-2 text-sm',
      },
      variant: {
        primary: 'bg-space-accent text-space-950 hover:bg-emerald-500 shadow-lg shadow-space-accent/20',
        secondary: 'bg-space-800 text-white hover:bg-space-700 border border-white/5',
        outline: 'border-2 border-white/10 text-white hover:bg-white/5 hover:border-white/20',
        ghost: 'text-gray-500 hover:text-white hover:bg-white/5',
      }
    },
    card: {
      base: 'bg-space-900 rounded-2xl border border-white/5 shadow-[0_4px_32px_rgba(0,0,0,0.2)] p-8',
      hoverable: 'hover:border-white/10 hover:bg-space-800 transition-all duration-300',
    },
    actionItem: {
      base: 'flex items-center justify-between p-5 bg-space-800 rounded-xl border border-white/5 transition-all duration-300 group',
      hover: 'hover:border-space-accent/40 hover:bg-space-700',
    }
  }
};

export type Theme = typeof theme;
