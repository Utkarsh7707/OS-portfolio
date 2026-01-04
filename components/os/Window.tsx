"use client";

import { motion, PanInfo, Variants } from 'framer-motion';
import { useOSStore } from '../../store/useOSStore';
import { ReactNode, useState, useEffect } from 'react';

interface WindowProps {
  appId: string;
  children: ReactNode;
}

const Window = ({ appId, children }: WindowProps) => {
  const { apps, closeApp, focusApp, minimizeApp, focusedAppId, minimizedApps } = useOSStore();
  const [isMaximized, setIsMaximized] = useState(false);
  
  const appInfo = apps[appId];
  const isFocused = focusedAppId === appId;
  const isMinimized = minimizedApps.includes(appId);

  // Animation Variants for cleaner logic
  const variants = {
    initial: { 
      opacity: 0, 
      scale: 0.9, 
      y: 20 
    },
    // 1. Normal Window State (Centered-ish)
    normal: { 
      opacity: 1, 
      scale: 1, 
      y: 0, 
      x: 0,
      width: 'min(90vw, 800px)', // Responsive width
      height: '500px',
      borderRadius: '12px',
      top: '10%', // approximate center start
      left: 'calc(50% - min(45vw, 400px))', // Center horizontally
      transition: { type: "spring", stiffness: 300, damping: 30 }
    },
    // 2. Full Screen State
    maximized: { 
      opacity: 1, 
      scale: 1, 
      y: 0, 
      x: 0, // Reset drag position
      width: "100vw", 
      height: "100vh", 
      borderRadius: 0,
      top: 0,
      left: 0,
      transition: { type: "spring", stiffness: 300, damping: 30 }
    },
    // 3. Minimized State (The "Genie" Effect Lite)
    minimized: { 
      opacity: 0, 
      scale: 0.5, 
      y: 500, // Move down towards taskbar
      x: 0,
      transition: { duration: 0.3, ease: "easeInOut" }
    }
  } as Variants;

  return (
    <motion.div
      // Use variants to control state
      initial="initial"
      animate={isMinimized ? "minimized" : isMaximized ? "maximized" : "normal"}
      variants={variants}
      
      // Drag Logic
      drag={!isMaximized} // Only drag if NOT maximized
      dragMomentum={false}
      dragElastic={0.1} // Little bit of resistance
      
      // Focus logic
      onPointerDown={() => focusApp(appId)}
      
      // Classes
      className={`absolute flex flex-col overflow-hidden shadow-2xl bg-[#1e1e1e]
        ${isFocused ? 'shadow-black/60 z-50' : 'z-40 opacity-95'}
        ${isMinimized ? 'pointer-events-none' : ''} // Prevent clicks when animating out
      `}
    >
      {/* MAC-STYLE HEADER */}
      <div 
        className="h-9 bg-[#2e2e2e] flex items-center justify-between px-4 select-none shrink-0"
        onDoubleClick={() => setIsMaximized(!isMaximized)}
      >
        {/* Traffic Lights Container */}
        <div className="flex gap-2 w-20 group">
          {/* Close (Red) */}
          <button 
            onClick={(e) => { e.stopPropagation(); closeApp(appId); }}
            className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e] flex items-center justify-center hover:brightness-90 active:brightness-75 transition-all"
          >
            <span className="opacity-0 group-hover:opacity-100 text-[8px] font-bold text-black/60">✕</span>
          </button>
          
          {/* Minimize (Yellow) */}
          <button 
            onClick={(e) => { e.stopPropagation(); minimizeApp(appId); }}
            className="w-3 h-3 rounded-full bg-[#febc2e] border border-[#d89e24] flex items-center justify-center hover:brightness-90 active:brightness-75 transition-all"
          >
            <span className="opacity-0 group-hover:opacity-100 text-[10px] font-bold text-black/50 mb-[2px]">-</span>
          </button>
          
          {/* Maximize (Green) */}
          <button 
            onClick={(e) => { e.stopPropagation(); setIsMaximized(!isMaximized); }}
            className="w-3 h-3 rounded-full bg-[#28c840] border border-[#1aab29] flex items-center justify-center hover:brightness-90 active:brightness-75 transition-all"
          >
            <span className="opacity-0 group-hover:opacity-100 text-[8px] font-bold text-black/50 transform rotate-45">
                {isMaximized ? '↙' : '↗'}
            </span>
          </button>
        </div>

        {/* Title & Icon */}
        <div className="flex items-center gap-2 text-gray-400 text-xs font-semibold font-sans">
          <span className="text-sm">{appInfo.icon}</span>
          <span>{appInfo.title}</span>
        </div>

        {/* Spacer */}
        <div className="w-20"></div>
      </div>

      {/* Content Area */}
      <div className="flex-1 bg-[#1e1e1e] text-gray-200 overflow-auto relative custom-scrollbar">
        {children}
      </div>
    </motion.div>
  );
};

export default Window;