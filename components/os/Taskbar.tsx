"use client";

import { useState, useEffect } from 'react';
import { useOSStore } from '../../store/useOSStore';
import { motion } from 'framer-motion';
import StartMenu from './StartMenu';

const CustomDinoIcon = () => (
  <svg 
    width="24" 
    height="24" 
    viewBox="0 0 285 306" 
    version="1.1" 
    xmlns="http://www.w3.org/2000/svg" 
    fill="currentColor"
  >
    <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
      <g transform="translate(-13.000000, 0.000000)" fill="currentColor">
        <polygon points="269.351585 91.6642857 226.916427 91.6642857 226.916427 80.0385714 297.492795 80.0385714 297.492795 14.3085714 283.198847 14.3085714 283.198847 0 168.400576 0 168.400576 14.3085714 154.553314 14.3085714 154.553314 105.972857 140.259366 105.972857 140.259366 119.834286 119.26513 119.834286 119.26513 134.142857 98.2708934 134.142857 98.2708934 148.451429 83.9769452 148.451429 83.9769452 162.312857 58.0691643 162.312857 58.0691643 148.004286 44.221902 148.004286 44.221902 134.142857 29.9279539 134.142857 29.9279539 105.972857 13.8472622 105.972857 13.8472622 192.718571 27.6945245 192.718571 27.6945245 207.027143 41.9884726 207.027143 41.9884726 220.888571 55.8357349 220.888571 55.8357349 235.197143 70.129683 235.197143 70.129683 249.058571 83.9769452 249.058571 83.9769452 305.398571 114.351585 305.398571 114.351585 289.301429 100.504323 289.301429 100.504323 277.228571 114.351585 277.228571 114.351585 263.367143 128.645533 263.367143 128.645533 249.058571 140.259366 249.058571 140.259366 263.367143 154.553314 263.367143 154.553314 305.398571 184.927954 305.398571 184.927954 289.301429 170.634006 289.301429 170.634006 235.197143 184.927954 235.197143 184.927954 220.888571 198.775216 220.888571 198.775216 199.872857 213.069164 199.872857 213.069164 150.687143 224.682997 150.687143 224.682997 164.548571 241.210375 164.548571 241.210375 134.142857 213.069164 134.142857 213.069164 108.208571 269.351585 108.208571"></polygon>
        <rect fill="transparent" x="182.247839" y="20.5685714" width="16.9740634" height="16.9914286"></rect>
      </g>
    </g>
  </svg>
);

const Taskbar = () => {
  const { openApps, apps, focusApp, focusedAppId, minimizedApps } = useOSStore();
  const [time, setTime] = useState<Date | null>(null);
  const [isStartOpen, setIsStartOpen] = useState(false);

  useEffect(() => {
    setTime(new Date());
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (

    <div className="h-14 w-full bg-[#1c1c1c]/80 backdrop-blur-xl border-t border-white/5 flex items-center px-4 justify-center absolute bottom-0 z-[100]">
      
      {/* CENTER: Start Button & Dock Area */}
      <div className="flex items-center gap-4 relative z-10">
        
        <StartMenu isOpen={isStartOpen} onClose={() => setIsStartOpen(false)} />

        {/* Dino Button (Black BG) */}
        <button 
          onClick={() => setIsStartOpen(!isStartOpen)}
          className={`
            flex items-center justify-center w-10 h-10 rounded-lg shadow-lg transition-all text-white overflow-hidden
            ${isStartOpen 
              ? 'bg-neutral-800 scale-95 shadow-black/50' 
              : 'bg-black hover:bg-neutral-800'}
          `}
        >
           <div className="scale-[0.8]">
             <CustomDinoIcon />
           </div>
        </button>

        <div className="h-8 w-[1px] bg-white/10 mx-1"></div>

        {/* Apps Dock */}
        <div className="flex gap-2">
          {openApps.map((appId) => {
             const app = apps[appId];
             const isActive = focusedAppId === appId;
             const isMinimized = minimizedApps.includes(appId);

             return (
               <motion.button 
                 key={appId}
                 onClick={() => focusApp(appId)}
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 className={`
                    relative group flex flex-col items-center justify-center w-12 h-12 rounded-lg transition-all
                    ${isActive && !isMinimized ? 'bg-white/10 shadow-inner' : 'hover:bg-white/5'}
                 `}
               >
                 <span className="text-2xl mb-1 filter drop-shadow-md">{app.icon}</span>
                 <div className={`
                    w-1.5 h-1.5 rounded-full transition-colors 
                    ${isActive && !isMinimized ? 'bg-green-400' : 'bg-gray-500'}
                 `}></div>
                 <span className="absolute -top-10 bg-black/80 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-white/10">
                    {app.title}
                 </span>
               </motion.button>
             );
          })}
        </div>
      </div>

      {/* RIGHT: Clock (Positioned Absolutely to the right of the Taskbar container) */}
      <div className="absolute right-4 flex flex-col items-end cursor-default select-none">
         <span className="text-white text-xs font-medium">
            {time?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
         </span>
         <span className="text-white/50 text-[10px]">
            {time?.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
         </span>
      </div>
    </div>
  );
};

export default Taskbar;