"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, type Transition } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

// Ensure GSAP plugin is registered
gsap.registerPlugin(ScrollToPlugin);

// Reusable Spring Config for that "Dock" feel
const springTransition: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 15,
  mass: 1,
};

// --- DINO LOGO (Static/Standard Hover) ---
const DinoLogo = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 285 306"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="currentColor"
  >
    <path d="M269.35,91.66 L226.92,91.66 L226.92,80.04 L297.49,80.04 L297.49,14.31 L283.20,14.31 L283.20,0 L168.40,0 L168.40,14.31 L154.55,14.31 L154.55,105.97 L140.26,105.97 L140.26,119.83 L119.27,119.83 L119.27,134.14 L98.27,134.14 L98.27,148.45 L83.98,148.45 L83.98,162.31 L58.07,162.31 L58.07,148.00 L44.22,148.00 L44.22,134.14 L29.93,134.14 L29.93,105.97 L13.85,105.97 L13.85,192.72 L27.69,192.72 L27.69,207.03 L41.99,207.03 L41.99,220.89 L55.84,220.89 L55.84,235.20 L70.13,235.20 L70.13,249.06 L83.98,249.06 L83.98,305.40 L114.35,305.40 L114.35,289.30 L100.50,289.30 L100.50,277.23 L114.35,277.23 L114.35,263.37 L128.65,263.37 L128.65,249.06 L140.26,249.06 L140.26,263.37 L154.55,263.37 L154.55,305.40 L184.93,305.40 L184.93,289.30 L170.63,289.30 L170.63,235.20 L184.93,235.20 L184.93,220.89 L198.78,220.89 L198.78,199.87 L213.07,199.87 L213.07,150.69 L224.68,150.69 L224.68,164.55 L241.21,164.55 L241.21,134.14 L213.07,134.14 L213.07,108.21 L269.35,108.21 Z" />
    <rect fill="#000000" x="182.25" y="20.57" width="16.97" height="16.99" />
  </svg>
);

const StudioNavbar = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.8;
      if (window.scrollY > threshold) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    gsap.to(window, { 
      duration: 1.2, 
      scrollTo: { y: `#${id}`, offsetY: 50 }, 
      ease: "power3.inOut" 
    });
  };



  return (
    <AnimatePresence>
      {isVisible && (
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed top-0 left-0 w-full z-[100] border-b border-white/5 bg-black/50 backdrop-blur-md supports-[backdrop-filter]:bg-black/20"
        >
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            
            {/* Left: Brand / Logo (NO POP ANIMATION) */}
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <div className="w-6 h-6 text-white group-hover:text-purple-400 transition-colors">
                <DinoLogo className="w-full h-full" />
              </div>
              <span className="font-semibold text-sm tracking-wide text-gray-200 group-hover:text-white transition-colors">
                THE STUDIO
              </span>
            </div>

            {/* Center: Navigation Links (WITH POP ANIMATION) */}
            <nav className="hidden md:flex items-center gap-8">
              {['Projects', 'Stack', 'Connect'].map((item) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-sm font-medium text-gray-400 hover:text-white relative group"
                  // Pop / Scale Up Effect
                  whileHover={{ scale: 1.3, y: -2, color: "#ffffff" }}
                  whileTap={{ scale: 0.9 }}
                  transition={springTransition}
                >
                  {item}
                  {/* Keep the underline, but it scales with the text now */}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-purple-500 transition-all duration-300 group-hover:w-full" />
                </motion.button>
              ))}
            </nav>

            {/* Right: Socials & CTA (WITH POP ANIMATION) */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4 border-r border-white/10 pr-6">
                <DockSocialIcon href="https://github.com/Utkarsh7707" icon={<FaGithub />} />
                <DockSocialIcon href="mailto:your.email@example.com" icon={<FaEnvelope />} />
                <DockSocialIcon href="#" icon={<FaLinkedin />} />
              </div>
              
              <motion.button 
                onClick={() => scrollToSection('connect')}
                className="text-xs font-mono bg-white/10 border border-white/10 text-white px-4 py-2 rounded"
                // Pop / Scale Up Effect for Button
                whileHover={{ scale: 1.15, y: -2, backgroundColor: "rgba(255,255,255,0.2)" }}
                whileTap={{ scale: 0.95 }}
                transition={springTransition}
              >
                Let's Talk
              </motion.button>
            </div>

          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
};

// --- Interactive "Dock Style" Icon Component ---
const DockSocialIcon = ({ href, icon }: { href: string, icon: React.ReactNode }) => {
  return (
    <motion.a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="text-gray-400 flex items-center justify-center"
      // Dock Interaction Logic (Big Pop):
      whileHover={{ 
        scale: 1.5, 
        y: -3,
        color: "#ffffff" 
      }}
      whileTap={{ scale: 0.9 }}
      transition={springTransition}
    >
      <span className="text-lg">{icon}</span>
    </motion.a>
  );
};

export default StudioNavbar;