"use client";

import { useState } from "react";
import { FaGithub, FaPlay, FaArrowLeft, FaMicrochip, FaGamepad } from "react-icons/fa";

// DATA (Updated with your specific links)
const GAMES = [
  { 
    id: 'snake', 
    title: 'SNAKE_PROTOCOL', 
    subtitle: 'Classic Redux',
    description: 'The legendary reptile rebuilt with C++. Features high-velocity asset streaming.',
    url: '/games/snake/index.html', 
    repo: 'https://github.com/Utkarsh7707/snake-gameusing-c-and-raylib', 
    gradient: 'from-emerald-500/20 to-green-900/20',
    accent: 'text-emerald-400',
    border: 'group-hover:border-emerald-500/50'
  },
  { 
    id: 'space', 
    title: 'VOID_DEFENDER', 
    subtitle: 'Space Invaders',
    description: 'Planetary defense system. Neutralize alien waves using OOP ballistics.',
    url: '/games/space Invader/index.html', 
    repo: 'https://github.com/Utkarsh7707/space-invaders-game', 
    gradient: 'from-purple-500/20 to-indigo-900/20',
    accent: 'text-purple-400',
    border: 'group-hover:border-purple-500/50'
  },
  { 
    id: 'pong', 
    title: 'PONG_OS', 
    subtitle: 'Physics Sim',
    description: 'The genesis of competition. A study in vector math and collision cycles.',
    url: '/games/pong/index.html', 
    repo: 'https://github.com/Utkarsh7707/Pong-game-cpp-and-raylib', 
    gradient: 'from-orange-500/20 to-red-900/20',
    accent: 'text-orange-400',
    border: 'group-hover:border-orange-500/50'
  }
];

const GameApp = () => {
  const [activeGame, setActiveGame] = useState<string | null>(null);

  return (
    <div className="h-full w-full bg-[#050505] flex flex-col font-mono text-gray-200 relative overflow-hidden">
      
      {/* Background Grid Effect */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#1a1a1a 1px, transparent 1px), linear-gradient(90deg, #1a1a1a 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      {/* 1. VIEW: GAME SELECTION */}
      {!activeGame ? (
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-8 z-10">
          
          {/* Header - Optimized for smaller vertical space */}
          <div className="mb-6 md:mb-10 flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <FaMicrochip className="text-purple-500 animate-pulse text-xs" />
                <span className="text-[10px] tracking-[0.3em] text-gray-500">SYSTEM_READY</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tighter">
                ARCADE<span className="text-purple-500">.exe</span>
              </h2>
            </div>
            <div className="text-right mt-2 md:mt-0">
               <p className="text-[20px] text-gray-500 uppercase tracking-widest">Raylib & WASM Core</p>
            </div>
          </div>

          {/* Cards Grid - Responsive: 1 col on mobile, 2 on medium (windowed), 3 on large (fullscreen) */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
            {GAMES.map((game) => (
              <div 
                key={game.id}
                className={`group relative h-[320px] bg-[#0a0a0a] border border-white/10 rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl ${game.border}`}
              >
                {/* Background Glow */}
                <div className={`absolute inset-0 bg-gradient-to-b ${game.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="absolute inset-0 p-6 flex flex-col z-10">
                  {/* Top: Icon & ID */}
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-2 bg-white/5 rounded-lg backdrop-blur-md border border-white/5 ${game.accent} group-hover:bg-white/10 transition-colors`}>
                      <FaGamepad size={20} />
                    </div>
                    <span className="text-[9px] text-gray-600 font-bold border border-white/5 px-2 py-1 rounded">
                      ID: {game.id.toUpperCase()}
                    </span>
                  </div>

                  {/* Middle: Title */}
                  <div className="mb-auto">
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:translate-x-1 transition-transform truncate">
                      {game.title}
                    </h3>
                    <p className={`text-xs font-bold opacity-60 ${game.accent}`}>
                      // {game.subtitle}
                    </p>
                    <div className="w-8 h-[1px] bg-white/20 my-3 group-hover:w-full transition-all duration-500" />
                    <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
                      {game.description}
                    </p>
                  </div>

                  {/* Bottom: Actions */}
                  <div className="flex gap-2 mt-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <button
                      onClick={() => setActiveGame(game.url)}
                      className={`flex-1 py-2 bg-white text-black font-bold text-[10px] uppercase tracking-wider hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 rounded-sm`}
                    >
                      <FaPlay size={8} /> Initialize
                    </button>
                    
                    <a
                      href={game.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 bg-black border border-white/20 text-white hover:border-white transition-colors flex items-center justify-center rounded-sm"
                      title="Source Code"
                    >
                      <FaGithub size={14} />
                    </a>
                  </div>
                </div>

                {/* Decorative Scanlines */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-[5] bg-[length:100%_4px,6px_100%] pointer-events-none opacity-20" />
              </div>
            ))}
          </div>

        </div>
      ) : (
        
        // 2. VIEW: ACTIVE GAME
        <div className="flex-1 flex flex-col h-full bg-black z-20">
          {/* Retro Header */}
          <div className="h-10 bg-[#0a0a0a] border-b border-white/10 flex items-center justify-between px-4 select-none shrink-0">
            <button 
              onClick={() => setActiveGame(null)}
              className="flex items-center gap-2 text-[10px] font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-wider"
            >
              <FaArrowLeft className="text-purple-500" /> Abort
            </button>
            
            <div className="flex items-center gap-3">
               <span className="flex items-center gap-2 text-[9px] font-bold text-green-500 border border-green-500/20 px-2 py-0.5 rounded bg-green-500/5">
                 <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse"></span>
                 RUNNING
               </span>
            </div>
          </div>
          
          {/* CRT Screen Effect Container */}
          <div className="flex-1 relative overflow-hidden bg-black flex items-center justify-center">
             <iframe 
                src={activeGame}
                className="w-full h-full border-none relative z-10"
                title="Game Container"
                allow="autoplay; fullscreen; gamepad"
             />
             
             {/* Vignette Overlay */}
             <div className="absolute inset-0 pointer-events-none z-20 bg-[radial-gradient(circle,transparent_60%,rgba(0,0,0,0.4)_100%)]" />
          </div>
        </div>
      )}
  
    </div>
  );
};

export default GameApp;