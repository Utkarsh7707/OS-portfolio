"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaExternalLinkAlt, FaTimes, FaRocket, FaExclamationTriangle } from "react-icons/fa";

interface RedirectWindowProps {
  onClose: () => void;
}

const RedirectWindow = ({ onClose }: RedirectWindowProps) => {
  const [count, setCount] = useState(3);
  const [mounted, setMounted] = useState(false);
  const [hasAttemptedRedirect, setHasAttemptedRedirect] = useState(false);

  // 1. Mount Check
  useEffect(() => {
    setMounted(true);
  }, []);

  // 2. Stable Timer Logic
  useEffect(() => {
    if (!mounted) return;

    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          attemptRedirect();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [mounted]);

  // 3. Redirect Logic
  const attemptRedirect = () => {
    setHasAttemptedRedirect(true);
    const newWindow = window.open('/studio', '_blank');

    if (newWindow) {
      onClose();
    } else {
      console.log("Popup blocked. Waiting for manual click.");
    }
  };

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <AnimatePresence>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="w-full max-w-md bg-[#111] border border-white/10 rounded-2xl shadow-2xl overflow-hidden relative"
        >
          {/* Top Decorative Line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-600 via-purple-600 to-blue-600" />

          <div className="p-8 flex flex-col items-center text-center">
            
            {/* Header Icon */}
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 relative group">
              <div className="absolute inset-0 bg-fuchsia-500/20 rounded-full blur-md animate-pulse" />
              <FaRocket className="text-2xl text-fuchsia-400 relative z-10 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-500" />
            </div>

            <h2 className="text-2xl font-bold text-white tracking-tight mb-2">
              Initiating Launch
            </h2>
            <p className="text-gray-400 text-sm mb-8 max-w-xs mx-auto">
              Transferring session to full-screen creative studio environment.
            </p>

            {/* DYNAMIC CONTENT AREA */}
            <div className="w-full bg-[#1a1a1a] rounded-xl border border-white/5 p-6 mb-6 min-h-[120px] flex items-center justify-center relative overflow-hidden">
              
              {!hasAttemptedRedirect ? (
                // 1. COUNTDOWN VIEW
                <div className="flex flex-col items-center relative z-10">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-2 font-mono">
                    Auto-Redirect in
                  </span>
                  <div className="text-6xl font-mono font-black text-white tabular-nums tracking-tighter">
                    0{count}
                  </div>
                </div>
              ) : (
                // 2. POPUP BLOCKED VIEW
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="flex flex-col items-center w-full"
                >
                  <div className="flex items-center gap-2 text-amber-400 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                    <FaExclamationTriangle /> Popup Blocked
                  </div>
                  
                  <button 
                    onClick={() => {
                      window.open('/studio', '_blank');
                      onClose();
                    }}
                    className="w-full py-3 bg-white text-black hover:bg-fuchsia-400 hover:text-white rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>Launch Manually</span>
                    <FaExternalLinkAlt size={12} />
                  </button>
                </motion.div>
              )}

              {/* Background Grid Pattern inside the dark box */}
              <div className="absolute inset-0 opacity-10 pointer-events-none" 
                  style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '10px 10px' }} 
              />
            </div>

            {/* Footer / Cancel */}
            <button 
              onClick={onClose}
              className="text-xs font-medium text-gray-500 hover:text-white transition-colors flex items-center gap-2 group"
            >
              <FaTimes className="group-hover:rotate-90 transition-transform" />
              Cancel Navigation
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>,
    document.body
  );
};

export default RedirectWindow;