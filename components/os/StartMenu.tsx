"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaPowerOff, FaSearch, FaCog, FaCode, FaFilePdf, FaTerminal, FaGlobe, FaMoon, FaUserCircle, FaChevronRight
} from 'react-icons/fa';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useOSStore } from '../../store/useOSStore';

// Imports
import RedirectWindow from './RedirectWindow'; 
import ShutdownScreen from './ShutDownScreen'; 

interface StartMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const StartMenu = ({ isOpen, onClose }: StartMenuProps) => {
  const router = useRouter();
  const { apps, launchApp } = useOSStore(); 
  
  const [showPowerMenu, setShowPowerMenu] = useState(false);
  
  // --- STATES ---
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [isShuttingDown, setIsShuttingDown] = useState(false);

  // --- HANDLER ---
  const handleAppLaunch = (action: string) => {
    // 1. STUDIO REDIRECT
    if (action === 'studio') {
      setIsRedirecting(true);
      return; 
    }

    // 2. EXTERNAL LINKS
    if (action.startsWith("http") || action.startsWith("https")) {
      window.open(action, "_blank", "noopener,noreferrer");
      onClose(); 
      return;    
    }
    
    // 3. INTERNAL APPS
    launchApp(action);
    onClose();
  };

  const handleSleep = () => {
    router.push('/sleep');
    onClose();
  };

  const isMenuVisible = isOpen && !isShuttingDown;

  return (
    <>
      {/* 1. OVERLAYS */}
      {isShuttingDown && <ShutdownScreen />}
      
      {/* 2. REDIRECT PORTAL */}
      {isRedirecting && (
        <RedirectWindow onClose={() => {
          setIsRedirecting(false);
          onClose(); 
        }} />
      )}

      {/* 3. MENU UI */}
      <AnimatePresence>
        {isMenuVisible && (
          <>
            {/* Click Backdrop */}
            <div className="fixed inset-0 z-[150]" onClick={onClose} />

            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute bottom-16 left-1/2 -translate-x-1/2 w-[600px] bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.5)] z-[200] flex flex-col overflow-hidden"
            >
              
              {/* DECORATIVE TOP LINE */}
              <div className="h-[2px] w-full bg-gradient-to-r from-cyan-500 via-purple-500 to-emerald-500 opacity-70" />

              {/* SEARCH BAR */}
              <div className="p-6 pb-4 shrink-0">
                <div className="relative group">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500 font-mono text-sm animate-pulse">{'>'}</span>
                  <input 
                    type="text" 
                    placeholder="Search system..." 
                    className="w-full bg-[#111] border border-white/5 rounded-lg py-3 pl-10 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white/20 focus:bg-[#161616] transition-all font-mono"
                    autoFocus
                  />
                  <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600" size={12} />
                </div>
              </div>

              {/* MAIN CONTENT */}
              <div className="flex-1 px-6 pb-6 space-y-6 overflow-y-auto custom-scrollbar">
                
                {/* 1. Pinned Apps Grid */}
                <div>
                  <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 pl-1">
                    Pinned Applications
                  </h3>
                  
                  <div className="grid grid-cols-5 gap-2">
                    {Object.values(apps).map((app) => (
                      <button 
                        key={app.id}
                        onClick={() => handleAppLaunch(app.id)}
                        className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/5 border border-transparent hover:border-white/5 transition-all group active:scale-95"
                      >
                        <div className="text-2xl text-gray-300 group-hover:text-white transition-colors filter drop-shadow-md">
                          {app.icon}
                        </div>
                        <span className="text-[10px] text-gray-400 group-hover:text-white font-medium truncate w-full text-center">
                          {app.title}
                        </span>
                      </button>
                    ))}
                    
                    {/* Settings Button */}
                    <button 
                      onClick={() => handleAppLaunch('settings')}
                      className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/5 border border-transparent hover:border-white/5 transition-all group active:scale-95"
                    >
                       <div className="text-2xl text-gray-500 group-hover:text-white transition-colors"><FaCog /></div>
                       <span className="text-[10px] text-gray-400 group-hover:text-white font-medium">System</span>
                    </button>
                  </div>
                </div>

                {/* 2. Recent Files (List View) */}
                <div>
                  <div className="flex items-center justify-between mb-2 pl-1">
                    <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      Recent Activity
                    </h3>
                  </div>
                  
                  <div className="space-y-1">
                     {[
                       { name: 'AshaAssist_Repo', desc: 'Git Repository • Main Branch', icon: <FaCode className="text-blue-400"/>, action: 'https://github.com/Utkarsh7707/RAG---react-express' },
                       { name: 'Resume_Final_v2.pdf', desc: 'PDF Document • 2.4 MB', icon: <FaFilePdf className="text-red-400"/>, action: 'resume' },
                       { name: 'System_Log_7707.txt', desc: 'Text File • 12 KB', icon: <FaTerminal className="text-gray-400"/>, action: 'terminal' },
                       { name: 'Launch Studio', desc: 'System Transfer Protocol', icon: <FaGlobe className="text-purple-400"/>, action: 'studio' },
                     ].map((item, idx) => (
                       <button 
                          key={idx} 
                          onClick={() => handleAppLaunch(item.action)}
                          className="w-full flex items-center gap-4 p-2.5 rounded-md hover:bg-white/5 group transition-colors border border-transparent hover:border-white/5"
                        >
                          <div className="w-8 h-8 flex items-center justify-center bg-[#151515] rounded border border-white/5 group-hover:border-white/10 text-sm">
                             {item.icon}
                          </div>
                          <div className="flex flex-col items-start flex-1">
                             <span className="text-xs font-semibold text-gray-300 group-hover:text-white">{item.name}</span>
                             <span className="text-[10px] text-gray-600">{item.desc}</span>
                          </div>
                          <FaChevronRight className="text-gray-700 group-hover:text-gray-500 text-[10px]" />
                       </button>
                     ))}
                  </div>
                </div>
              </div>

              {/* FOOTER BAR */}
              <div className="h-14 bg-[#0d0d0d] border-t border-white/10 flex items-center justify-between px-6 shrink-0 relative z-20">
                 
                 {/* User Profile */}
                 <div className="flex items-center gap-3 group cursor-default">
                    <div className="relative">
                      <div className="w-8 h-8 rounded-full bg-[#222] flex items-center justify-center text-gray-400 border border-white/10 overflow-hidden">
                        <FaUserCircle size={20} />
                      </div>
                      <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#0d0d0d]"></div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-gray-200 group-hover:text-white">Utkarsh</span>
                      <span className="text-[9px] text-gray-600 font-mono uppercase">Admin Access</span>
                    </div>
                 </div>

                 {/* Power Controls */}
                 <div className="relative">
                    <AnimatePresence>
                      {showPowerMenu && (
                        <motion.div
                          initial={{ opacity: 0, y: 5, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 5, scale: 0.95 }}
                          className="absolute bottom-full right-0 mb-4 w-48 bg-[#111] border border-white/10 rounded-lg shadow-2xl overflow-hidden py-1 z-[250]"
                        >
                          <button 
                            onClick={handleSleep} 
                            className="w-full text-left px-4 py-3 text-xs text-gray-300 hover:bg-white/5 hover:text-white flex items-center gap-3 transition-colors"
                          >
                            <FaMoon className="text-blue-400" /> 
                            <span>Sleep Mode</span>
                          </button>
                          
                          <div className="h-[1px] bg-white/5 mx-2" />
                          
                          <button 
                            onClick={() => setIsShuttingDown(true)}
                            className="w-full text-left px-4 py-3 text-xs text-gray-300 hover:bg-red-500/10 hover:text-red-400 flex items-center gap-3 transition-colors"
                          >
                            <FaPowerOff className="text-red-500" /> 
                            <span>System Shutdown</span>
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button 
                      onClick={() => setShowPowerMenu(!showPowerMenu)}
                      className={`
                        w-8 h-8 flex items-center justify-center rounded-md transition-all duration-300
                        ${showPowerMenu ? 'bg-red-500 text-white shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-[#1a1a1a] text-gray-400 hover:text-white hover:bg-[#222]'}
                      `}
                    >
                      <FaPowerOff size={14} />
                    </button>
                 </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default StartMenu;