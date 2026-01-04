"use client";

import { useOSStore } from '../../store/useOSStore';
import { FaDesktop, FaCloudUploadAlt, FaCheck, FaImage } from 'react-icons/fa';

const PRESETS = [
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop", // Dark Abstract
  "https://images.unsplash.com/photo-1477346611705-65d1883cee1e?q=80&w=2670&auto=format&fit=crop", // Mountains
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop", // Cyberpunk City
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop", // Space
];

const SettingsApp = () => {
  const { setWallpaper, wallpaper } = useOSStore();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setWallpaper(objectUrl);
    }
  };

  return (
    <div className="h-full w-full bg-[#111] text-gray-200 flex flex-col font-sans">
      
      {/* Header Panel */}
      <div className="px-6 py-4 border-b border-white/10 bg-[#151515] flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-lg font-bold flex items-center gap-2">
            <FaDesktop className="text-purple-500" />
            <span>DISPLAY_CONFIG</span>
          </h2>
          <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest mt-1">
            System Appearance & Backgrounds
          </p>
        </div>
        <div className="text-[10px] font-mono text-gray-600 border border-white/5 px-2 py-1 rounded">
          v1.0.4
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-8">
        
        {/* Section 1: Presets */}
        <section>
          <div className="flex items-center gap-2 mb-4">
             <FaImage className="text-gray-500 text-xs" />
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Standard Presets</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {PRESETS.map((src, index) => {
              const isActive = wallpaper === src;
              return (
                <button 
                  key={index}
                  onClick={() => setWallpaper(src)}
                  className={`
                    group relative aspect-video rounded-lg overflow-hidden border transition-all duration-300
                    ${isActive 
                      ? 'border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.3)] scale-[1.02]' 
                      : 'border-white/5 hover:border-white/20 hover:scale-[1.02]'
                    }
                  `}
                >
                  <img src={src} alt={`Preset ${index}`} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                  
                  {/* Active Indicator overlay */}
                  {isActive && (
                    <div className="absolute inset-0 bg-purple-500/10 flex items-center justify-center backdrop-blur-[1px]">
                      <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white shadow-lg">
                        <FaCheck size={12} />
                      </div>
                    </div>
                  )}
                  
                  {/* Hover Label */}
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm px-3 py-2 transform translate-y-full group-hover:translate-y-0 transition-transform duration-200">
                     <span className="text-[10px] font-mono text-white">PRESET_0{index + 1}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 2: Upload */}
        <section>
          <div className="flex items-center gap-2 mb-4">
             <FaCloudUploadAlt className="text-gray-500 text-xs" />
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Custom Asset</h3>
          </div>

          <label className="group block relative cursor-pointer">
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleFileUpload}
            />
            
            <div className="
              h-32 rounded-xl border-2 border-dashed border-white/10 bg-[#1a1a1a]
              flex flex-col items-center justify-center gap-3
              group-hover:border-purple-500/50 group-hover:bg-purple-500/5 transition-all duration-300
            ">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <FaCloudUploadAlt className="text-2xl text-gray-400 group-hover:text-purple-400 transition-colors" />
              </div>
              
              <div className="text-center">
                <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                  Upload System Image
                </p>
                <p className="text-[10px] text-gray-500 font-mono mt-1 group-hover:text-purple-400/70 transition-colors">
                  JPG, PNG, WEBP // MAX 5MB
                </p>
              </div>
            </div>
          </label>
        </section>

      </div>
    </div>
  );
};

export default SettingsApp;