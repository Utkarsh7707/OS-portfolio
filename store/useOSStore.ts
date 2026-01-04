// store/useOSStore.ts
import { create } from 'zustand';

interface App {
  id: string;
  title: string;
  icon: string;
}

interface OSState {
  wallpaper: string;
  apps: Record<string, App>;
  openApps: string[];
  minimizedApps: string[]; // <--- NEW: Tracks hidden apps
  focusedAppId: string | null;
  
  launchApp: (appId: string) => void;
  closeApp: (appId: string) => void;
  focusApp: (appId: string) => void;
  minimizeApp: (appId: string) => void; // <--- NEW Action
  setWallpaper: (url: string) => void;
}

export const useOSStore = create<OSState>((set) => ({
  wallpaper: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
  
  apps: {
    resume: { id: 'resume', title: 'Resume.pdf', icon: '📄' },
    contact: { id: 'contact', title: 'Mail Client', icon: '✉️' },
    about: { id: 'about', title: 'System Info', icon: 'ℹ️' },
    terminal: { id: 'terminal', title: 'Terminal', icon: '💻' },
    settings: { id: 'settings', title: 'Settings', icon: '⚙️' },
    games: { id: 'games', title: 'Games', icon: '🎮' },
    studio: { id: 'studio', title: 'Studio', icon: '🎨' },
    connect : { id: 'socials', title: 'Connect', icon: '🌐'},
  },
  openApps: [],
  minimizedApps: [], // Start empty
  focusedAppId: null,

  launchApp: (appId) => set((state) => {
    // If it's already open but minimized, restore it!
    if (state.minimizedApps.includes(appId)) {
      return {
        minimizedApps: state.minimizedApps.filter(id => id !== appId),
        focusedAppId: appId
      };
    }
    // If already open and visible, just focus it
    if (state.openApps.includes(appId)) {
      return { focusedAppId: appId };
    }
    // Launch new
    return { 
      openApps: [...state.openApps, appId], 
      focusedAppId: appId 
    };
  }),

  closeApp: (appId) => set((state) => ({
    openApps: state.openApps.filter((id) => id !== appId),
    minimizedApps: state.minimizedApps.filter((id) => id !== appId), // Remove from minimized too
    focusedAppId: null
  })),

  focusApp: (appId) => set((state) => {
    // Focusing an app also un-minimizes it
    if (state.minimizedApps.includes(appId)) {
      return {
        minimizedApps: state.minimizedApps.filter(id => id !== appId),
        focusedAppId: appId
      };
    }
    return { focusedAppId: appId };
  }),

  minimizeApp: (appId) => set((state) => ({
    minimizedApps: [...state.minimizedApps, appId],
    focusedAppId: null // Lose focus when minimizing
  })),

  setWallpaper: (url) => set({ wallpaper: url }),
}));