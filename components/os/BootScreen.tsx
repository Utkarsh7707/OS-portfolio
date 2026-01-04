"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface BootScreenProps {
  onFinish: () => void;
}

const BootScreen = ({ onFinish }: BootScreenProps) => {
  const [progress, setProgress] = useState(0);

  // Reuse your Dino SVG (Clean White)
  const DinoLogo = () => (
    <svg 
      viewBox="0 0 285 306" 
      fill="currentColor"
      className="w-full h-full text-white"
    >
       <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
         <g transform="translate(-13.000000, 0.000000)" fill="currentColor">
           <polygon points="269.351585 91.6642857 226.916427 91.6642857 226.916427 80.0385714 297.492795 80.0385714 297.492795 14.3085714 283.198847 14.3085714 283.198847 0 168.400576 0 168.400576 14.3085714 154.553314 14.3085714 154.553314 105.972857 140.259366 105.972857 140.259366 119.834286 119.26513 119.834286 119.26513 134.142857 98.2708934 134.142857 98.2708934 148.451429 83.9769452 148.451429 83.9769452 162.312857 58.0691643 162.312857 58.0691643 148.004286 44.221902 148.004286 44.221902 134.142857 29.9279539 134.142857 29.9279539 105.972857 13.8472622 105.972857 13.8472622 192.718571 27.6945245 192.718571 27.6945245 207.027143 41.9884726 207.027143 41.9884726 220.888571 55.8357349 220.888571 55.8357349 235.197143 70.129683 235.197143 70.129683 249.058571 83.9769452 249.058571 83.9769452 305.398571 114.351585 305.398571 114.351585 289.301429 100.504323 289.301429 100.504323 277.228571 114.351585 277.228571 114.351585 263.367143 128.645533 263.367143 128.645533 249.058571 140.259366 249.058571 140.259366 263.367143 154.553314 263.367143 154.553314 305.398571 184.927954 305.398571 184.927954 289.301429 170.634006 289.301429 170.634006 235.197143 184.927954 235.197143 184.927954 220.888571 198.775216 220.888571 198.775216 199.872857 213.069164 199.872857 213.069164 150.687143 224.682997 150.687143 224.682997 164.548571 241.210375 164.548571 241.210375 134.142857 213.069164 134.142857 213.069164 108.208571 269.351585 108.208571"></polygon>
           <rect fill="transparent" x="182.247839" y="20.5685714" width="16.9740634" height="16.9914286"></rect>
         </g>
       </g>
    </svg>
  );

  useEffect(() => {
    // 2.5 second snappy boot time
    const duration = 2500;
    const interval = 20;
    const steps = duration / interval;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      // Non-linear progress (starts fast, slows at end)
      const rawProgress = step / steps;
      const easedProgress = 1 - Math.pow(1 - rawProgress, 3); 
      
      setProgress(Math.min(easedProgress * 100, 100));

      if (step >= steps) {
        clearInterval(timer);
        setTimeout(onFinish, 300);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <motion.div
      // Ensure it covers full screen and centers content
      className="fixed inset-0 h-screen w-screen bg-[#050505] z-[9999] flex flex-col items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0, 
        scale: 1.1, // Subtle zoom out on finish
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
      }}
    >
      
      {/* Container to hold logo and bar together */}
      <div className="flex flex-col items-center gap-8 w-64">
        
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-23 h-23 text-white opacity-90"
        >
          <DinoLogo />
        </motion.div>

        {/* Minimal Progress Bar */}
        <div className="w-full flex flex-col gap-2">
           {/* The Line */}
           <div className="h-[3px] w-full bg-[#1a1a1a] rounded-full overflow-hidden">
              <motion.div 
                 className="h-full bg-white"
                 initial={{ width: 0 }}
                 animate={{ width: `${progress}%` }}
                 transition={{ ease: "linear", duration: 0.1 }}
              />
           </div>
           
           {/* Minimal Text Info */}
           <div className="flex justify-between items-center text-[12px] font-mono text-gray-500 uppercase tracking-widest">
              <span>System Boot</span>
              <span>{Math.round(progress)}%</span>
           </div>
        </div>
        
      </div>

    </motion.div>
  );
};

export default BootScreen;