"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SleepPage() {
  const router = useRouter();
  const [time, setTime] = useState<Date | null>(null);

  // 1. Wake Up Logic
  useEffect(() => {
    const wakeUp = () => {
      router.push('/');
    };
    
    window.addEventListener('keydown', wakeUp);
    window.addEventListener('click', wakeUp);
    window.addEventListener('touchstart', wakeUp);

    return () => {
      window.removeEventListener('keydown', wakeUp);
      window.removeEventListener('click', wakeUp);
      window.removeEventListener('touchstart', wakeUp);
    };
  }, [router]);

  // 2. Clock Logic
  useEffect(() => {
    setTime(new Date());
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  // Prevent hydration mismatch
  if (!time) return <div className="h-screen w-full bg-black" />;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 bg-black w-screen h-screen cursor-none flex items-center justify-center overflow-hidden select-none z-[9999]"
    >
      {/* --- BACKGROUND: BREATHING DINO --- */}
      <motion.div 
        animate={{ opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none grayscale"
      >
        <svg 
          width="600px" 
          height="640px" 
          viewBox="13 0 285 306" 
          version="1.1" 
          xmlns="http://www.w3.org/2000/svg" 
          className="text-white fill-current"
        >
          <g transform="translate(13.000000, 0.000000)">
            <polygon points="256.35 91.66 213.92 91.66 213.92 80.04 284.49 80.04 284.49 14.31 270.2 14.31 270.2 0 155.4 0 155.4 14.31 141.55 14.31 141.55 105.97 127.26 105.97 127.26 119.83 106.27 119.83 106.27 134.14 85.27 134.14 85.27 148.45 70.98 148.45 70.98 162.31 45.07 162.31 45.07 148.00 31.22 148.00 31.22 134.14 16.93 134.14 16.93 105.97 0.85 105.97 0.85 192.72 14.69 192.72 14.69 207.03 28.99 207.03 28.99 220.89 42.84 220.89 42.84 235.20 57.13 235.20 57.13 249.06 70.98 249.06 70.98 305.40 101.35 305.40 101.35 289.30 87.50 289.30 87.50 277.23 101.35 277.23 101.35 263.37 115.65 263.37 115.65 249.06 127.26 249.06 127.26 263.37 141.55 263.37 141.55 305.40 171.93 305.40 171.93 289.30 157.63 289.30 157.63 235.20 171.93 235.20 171.93 220.89 185.78 220.89 185.78 199.87 200.07 199.87 200.07 150.69 211.68 150.69 211.68 164.55 228.21 164.55 228.21 134.14 200.07 134.14 200.07 108.21 256.35 108.21" />
            <rect x="169.25" y="20.57" width="16.97" height="16.99" className="text-black fill-current" />
          </g>
        </svg>
      </motion.div>

      {/* --- FOREGROUND CLOCK --- */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Time */}
        <h1 className="text-6xl md:text-8xl font-light text-white tracking-tighter drop-shadow-2xl font-mono opacity-90">
          {formatTime(time)}
        </h1>
        
        {/* Date */}
        <p className="text-sm md:text-base text-gray-500 font-medium tracking-[0.3em] uppercase mt-2 mb-12">
          {formatDate(time)}
        </p>
      </div>

    </motion.div>
  );
}