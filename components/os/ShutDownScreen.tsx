"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const ShutdownScreen = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // 1. Clear session immediately so next reload is a fresh boot
    sessionStorage.removeItem("osHasBooted");

    // 2. Wait for the animation (3.5s) then kill the tab
    const timer = setTimeout(() => {
      try {
        window.close();
        window.open("", "_self", "");
        window.close();
        window.location.href = "about:blank";
      } catch (e) {
        window.location.href = "about:blank";
      }
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  // Use Portal to render directly to document.body (Guarantees Full Screen & Centering)
  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 bg-black z-[99999] flex flex-col items-center justify-center pb-20">
      <motion.div
        // FLICKER ANIMATION:
        // 0 -> 1 (Fade In)
        // 1 -> 0.2 -> 1 (Flicker)
        // 1 -> 0 (Fade Out)
        animate={{
          opacity: [0, 1, 0.2, 1, 0.5, 1, 0],
          scale: [0.95, 1, 1, 1, 0.98, 1, 0.9]
        }}
        transition={{
          duration: 3.2,
          times: [0, 0.1, 0.25, 0.4, 0.5, 0.8, 1],
          ease: "easeInOut"
        }}
        className="mb-12"
      >
        {/* EXACT DINO SVG FROM YOUR BOOTSCREEN */}
        <svg 
          width="285px" 
          height="306px" 
          viewBox="13 0 285 306" 
          version="1.1" 
          xmlns="http://www.w3.org/2000/svg" 
          xmlnsXlink="http://www.w3.org/1999/xlink"
          className="w-24 h-24 text-white" 
        >
          <g 
            id="Group-3" 
            stroke="none" 
            strokeWidth="1" 
            fill="none" 
            fillRule="evenodd" 
            transform="translate(13.000000, 0.000000)"
          >
            <polygon 
              id="Path" 
              fill="currentColor" 
              points="256.351585 91.6642857 213.916427 91.6642857 213.916427 80.0385714 284.492795 80.0385714 284.492795 14.3085714 270.198847 14.3085714 270.198847 0 155.400576 0 155.400576 14.3085714 141.553314 14.3085714 141.553314 105.972857 127.259366 105.972857 127.259366 119.834286 106.26513 119.834286 106.26513 134.142857 85.2708934 134.142857 85.2708934 148.451429 70.9769452 148.451429 70.9769452 162.312857 45.0691643 162.312857 45.0691643 148.004286 31.221902 148.004286 31.221902 134.142857 16.9279539 134.142857 16.9279539 105.972857 0.847262248 105.972857 0.847262248 192.718571 14.6945245 192.718571 14.6945245 207.027143 28.9884726 207.027143 28.9884726 220.888571 42.8357349 220.888571 42.8357349 235.197143 57.129683 235.197143 57.129683 249.058571 70.9769452 249.058571 70.9769452 305.398571 101.351585 305.398571 101.351585 289.301429 87.5043228 289.301429 87.5043228 277.228571 101.351585 277.228571 101.351585 263.367143 115.645533 263.367143 115.645533 249.058571 127.259366 249.058571 127.259366 263.367143 141.553314 263.367143 141.553314 305.398571 171.927954 305.398571 171.927954 289.301429 157.634006 289.301429 157.634006 235.197143 171.927954 235.197143 171.927954 220.888571 185.775216 220.888571 185.775216 199.872857 200.069164 199.872857 200.069164 150.687143 211.682997 150.687143 211.682997 164.548571 228.210375 164.548571 228.210375 134.142857 200.069164 134.142857 200.069164 108.208571 256.351585 108.208571"
            />
            <rect 
              id="Rectangle" 
              fill="currentColor" 
              x="169.247839" 
              y="20.5685714" 
              width="16.9740634" 
              height="16.9914286"
              className="text-black" 
            />
          </g>
        </svg>
      </motion.div>
      
      {/* Optional: Text under Dino */}
      <motion.p
         animate={{ opacity: [0, 1, 0] }}
         transition={{ duration: 3, times: [0, 0.2, 1] }}
         className="text-white/40 font-mono text-sm"
      >
        System Halted
      </motion.p>
    </div>,
    document.body
  );
};

export default ShutdownScreen;