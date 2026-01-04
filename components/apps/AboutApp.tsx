"use client";

import { motion } from "framer-motion";
import { FaMicrochip, FaMemory, FaLayerGroup, FaGithub, FaReact } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiFramer } from "react-icons/si";

// 1. DINO LOGO COMPONENT
const DinoLogo = () => (
  <svg 
    viewBox="0 0 285 306" 
    fill="currentColor"
    className="w-full h-full"
  >
    <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
      <g transform="translate(-13.000000, 0.000000)" fill="currentColor">
        <polygon points="269.351585 91.6642857 226.916427 91.6642857 226.916427 80.0385714 297.492795 80.0385714 297.492795 14.3085714 283.198847 14.3085714 283.198847 0 168.400576 0 168.400576 14.3085714 154.553314 14.3085714 154.553314 105.972857 140.259366 105.972857 140.259366 119.834286 119.26513 119.834286 119.26513 134.142857 98.2708934 134.142857 98.2708934 148.451429 83.9769452 148.451429 83.9769452 162.312857 58.0691643 162.312857 58.0691643 148.004286 44.221902 148.004286 44.221902 134.142857 29.9279539 134.142857 29.9279539 105.972857 13.8472622 105.972857 13.8472622 192.718571 27.6945245 192.718571 27.6945245 207.027143 41.9884726 207.027143 41.9884726 220.888571 55.8357349 220.888571 55.8357349 235.197143 70.129683 235.197143 70.129683 249.058571 83.9769452 249.058571 83.9769452 305.398571 114.351585 305.398571 114.351585 289.301429 100.504323 289.301429 100.504323 277.228571 114.351585 277.228571 114.351585 263.367143 128.645533 263.367143 128.645533 249.058571 140.259366 249.058571 140.259366 263.367143 154.553314 263.367143 154.553314 305.398571 184.927954 305.398571 184.927954 289.301429 170.634006 289.301429 170.634006 235.197143 184.927954 235.197143 184.927954 220.888571 198.775216 220.888571 198.775216 199.872857 213.069164 199.872857 213.069164 150.687143 224.682997 150.687143 224.682997 164.548571 241.210375 164.548571 241.210375 134.142857 213.069164 134.142857 213.069164 108.208571 269.351585 108.208571"></polygon>
        <rect fill="transparent" x="182.247839" y="20.5685714" width="16.9740634" height="16.9914286"></rect>
      </g>
    </g>
  </svg>
);

const AboutApp = () => {
  return (
    <div className="h-full w-full bg-[#0a0a0a] text-gray-200 font-sans flex flex-col relative overflow-hidden">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      {/* Header Bar */}
      <div className="px-6 py-4 border-b border-white/10 bg-[#0f0f0f] flex items-center justify-between shrink-0 z-10">
        <div className="flex items-center gap-3">
          <FaMicrochip className="text-purple-500" />
          <div>
             <h2 className="text-sm font-bold text-white tracking-wide">SYSTEM_INFO</h2>
             <p className="text-[10px] text-gray-500 font-mono uppercase">Kernel Configuration</p>
          </div>
        </div>
      </div>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-10 relative z-10">
        <div className="max-w-3xl mx-auto space-y-8">
          
          {/* 1. Hero Section */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 border-b border-white/10 pb-8">
            {/* Logo Box */}
            <div className="w-32 h-32 bg-gradient-to-br from-[#1a1a1a] to-black rounded-2xl border border-white/10 flex items-center justify-center text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-purple-500/10 blur-xl opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="w-16 h-16 text-white/90 relative z-10">
                <DinoLogo />
              </div>
            </div>

            {/* Info Text */}
            <div className="text-center md:text-left flex-1">
              <h1 className="text-3xl font-bold text-white mb-2">Portfolio OS</h1>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-4">
                <span className="text-xs font-mono text-purple-400 border border-purple-500/20 bg-purple-500/10 px-2 py-1 rounded">
                  v2.0.0-stable
                </span>
                <span className="text-xs font-mono text-gray-500">
                  Build 2025.01.05
                </span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed max-w-lg">
                An interactive operating system simulation designed to showcase advanced frontend engineering. Built with a focus on performance, aesthetics, and user experience.
              </p>
            </div>
          </div>

          {/* 2. Tech Stack Grid */}
          <div>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <FaLayerGroup /> Architecture Stack
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { name: "Next.js 14", icon: <SiNextdotjs />, color: "text-white" },
                { name: "React 18", icon: <FaReact />, color: "text-blue-400" },
                { name: "TypeScript", icon: <SiTypescript />, color: "text-blue-500" },
                { name: "Tailwind", icon: <SiTailwindcss />, color: "text-cyan-400" },
                { name: "Framer Motion", icon: <SiFramer />, color: "text-fuchsia-400" },
                { name: "Zustand", icon: <FaMemory />, color: "text-yellow-400" }, // Using Memory icon for State
              ].map((tech) => (
                <div key={tech.name} className="flex items-center gap-3 p-3 rounded-lg bg-[#111] border border-white/5 hover:border-white/10 transition-colors">
                  <div className={`text-lg ${tech.color}`}>{tech.icon}</div>
                  <span className="text-xs font-semibold text-gray-300">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Developer Info */}
          <div className="bg-[#111] border border-white/5 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
             <div>
                <h4 className="text-sm font-bold text-white mb-1">BY UTKARSH</h4>
                <p className="text-xs text-gray-500">
                  Full Stack Developer • IIIT Guwahati
                </p>
             </div>
             
             <a 
               href="https://github.com/Utkarsh7707/OS-portfolio" 
               target="_blank" 
               rel="noopener noreferrer"
               className="flex items-center gap-2 px-4 py-2 bg-white text-black text-xs font-bold rounded hover:bg-purple-500 hover:text-white transition-all"
             >
               <FaGithub size={14} />
               <span>View Source</span>
             </a>
          </div>

        </div>
      </div>
      
    </div>
  );
};

export default AboutApp;