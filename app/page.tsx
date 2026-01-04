"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useOSStore } from '../store/useOSStore';
import Window from '../components/os/Window';
import Taskbar from '../components/os/Taskbar';
import BootScreen from '../components/os/BootScreen';
import RedirectWindow from '../components/os/RedirectWindow';
import MysteryEgg from '../components/os/MystryEgg'; 

// Import Icons
import { 
  FaTerminal, 
  FaUserAstronaut, 
  FaGamepad, 
  FaCog, 
  FaGlobeAmericas, 
  FaFileCode, 
  FaEnvelopeOpenText,
  FaPowerOff,
  FaMoon
} from 'react-icons/fa';

// Import Apps
import TerminalApp from '../components/apps/TerminalApp';
import ResumeApp from '../components/apps/ResumeApp';
import ContactApp from '../components/apps/ContactApp';
import AboutApp from '../components/apps/AboutApp';
import SettingsApp from '../components/apps/SettingsApp';
import GameApp from '@/components/apps/GameApp';
import ConnectApp from '@/components/apps/ConnectApp';
import ShutdownScreen from '@/components/os/ShutDownScreen'; // Ensure path matches your file structure

// --- CLEAN ICON COMPONENT ---
interface DesktopIconProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  color: string;
}

function DesktopIcon({ icon, label, onClick, color }: DesktopIconProps) {
  return (
    <button 
      onClick={onClick} 
      className="group flex flex-col items-center gap-2 w-[90px] py-3 rounded-lg transition-colors duration-200 hover:bg-white/10 focus:outline-none focus:bg-white/15"
    >
      {/* Icon: Floating with drop shadow */}
      <div className={`
        text-4xl filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)] 
        transition-transform duration-300 group-hover:scale-110 group-active:scale-95
        ${color}
      `}>
        {icon}
      </div>

      {/* Label: Clean text with heavy shadow for readability */}
      <span className="text-gray-100 text-[11px] font-medium tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,1)] px-1 rounded group-hover:text-white">
        {label}
      </span>
    </button>
  );
}

export default function Home() {
  const { openApps, launchApp, wallpaper } = useOSStore();
  const [isBooting, setIsBooting] = useState(true);
  
  // State for System Actions
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [isShuttingDown, setIsShuttingDown] = useState(false);
  
  const router = useRouter();

  useEffect(() => {
    const hasBooted = sessionStorage.getItem("osHasBooted");
    if (hasBooted) {
      setIsBooting(false);
    } else {
      sessionStorage.setItem("osHasBooted", "true");
    }
  }, []);

  // System Actions
  const handleShutdown = () => {
    // We simply set this to true. The <ShutdownScreen /> component
    // handles the logic (clearing session, animation, closing window) inside its own useEffect.
    setIsShuttingDown(true);
  };

  const handleSleep = () => {
    router.push('/sleep'); 
  };

  return (
    <>
      {/* 1. Global Overlays (Mount first or parallel to main content) */}
      {isShuttingDown && <ShutdownScreen />}

      <AnimatePresence mode="wait">
        {isBooting ? (
          <BootScreen key="boot-screen" onFinish={() => setIsBooting(false)} />
        ) : (
          <motion.main
            key="desktop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="h-screen w-screen overflow-hidden relative bg-cover bg-center font-sans selection:bg-blue-500/30"
            style={{ backgroundImage: `url(${wallpaper})` }}
          >
            {/* Subtle overlay for text readability */}
            <div className="absolute inset-0 bg-black/10 pointer-events-none" />

            {/* --- DESKTOP GRID --- */}
            {/* Fills Top->Bottom, then moves Right */}
            <div className="absolute top-6 left-6 grid grid-flow-col grid-rows-[repeat(auto-fill,100px)] gap-x-2 gap-y-1 h-[calc(100vh-100px)] w-fit z-0">
              
              {/* 1. Resume */}
              <DesktopIcon 
                icon={<FaFileCode />} 
                label="Resume" 
                color="text-amber-400"
                onClick={() => launchApp('resume')} 
              />

              {/* 2. Contact */}
              <DesktopIcon 
                icon={<FaEnvelopeOpenText />} 
                label="Contact" 
                color="text-sky-400"
                onClick={() => launchApp('contact')} 
              />

              {/* 3. Connect */}
              <DesktopIcon 
                icon={<FaGlobeAmericas />} 
                label="Connect" 
                color="text-emerald-400"
                onClick={() => launchApp('connect')} 
              />

              {/* 4. Terminal */}
              <DesktopIcon 
                icon={<FaTerminal />} 
                label="Terminal" 
                color="text-gray-300"
                onClick={() => launchApp('terminal')} 
              />

              {/* 5. Studio (Mystery Egg) */}
              <div className="flex items-center justify-center">
                 <MysteryEgg onClick={() => setIsRedirecting(true)} />
              </div>

              {/* 6. Games */}
              <DesktopIcon 
                icon={<FaGamepad />} 
                label="Arcade" 
                color="text-rose-400"
                onClick={() => launchApp('games')} 
              />

              {/* 7. Settings */}
              <DesktopIcon 
                icon={<FaCog />} 
                label="System" 
                color="text-slate-400"
                onClick={() => launchApp('settings')} 
              />

              {/* 8. About */}
              <DesktopIcon 
                icon={<FaUserAstronaut />} 
                label="About" 
                color="text-indigo-400"
                onClick={() => launchApp('about')} 
              />

              {/* 9. Sleep */}
              <DesktopIcon 
                icon={<FaMoon />} 
                label="Sleep" 
                color="text-blue-200"
                onClick={handleSleep} 
              />

              {/* 10. Shutdown */}
              <DesktopIcon 
                icon={<FaPowerOff />} 
                label="Shut Down" 
                color="text-red-500"
                onClick={handleShutdown} 
              />

            </div>

            {/* Windows Layer */}
            <AnimatePresence>
              {openApps.map((appId) => (
                  <Window key={appId} appId={appId}>
                    {appId === 'resume' && <ResumeApp />}
                    {appId === 'contact' && <ContactApp />}
                    {appId === 'about' && <AboutApp />}
                    {appId === 'terminal' && <TerminalApp />}
                    {appId === 'settings' && <SettingsApp />}
                    {appId === 'games' && <GameApp />}
                    {appId === 'connect' && <ConnectApp />}
                  </Window>
              ))}
            </AnimatePresence>

            {/* Redirection Modal */}
            {isRedirecting && (
              <RedirectWindow onClose={() => setIsRedirecting(false)} />
            )}

            <Taskbar />
          </motion.main>
        )}
      </AnimatePresence>
    </>
  );
}