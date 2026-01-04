"use client";

import { useState, useEffect, useRef } from "react";
import { 
  motion, 
  AnimatePresence, 
  useMotionValue, 
  useSpring, 
  useTransform, 
  MotionValue 
} from "framer-motion";
import { 
  FaLayerGroup, 
  FaBolt, 
  FaCode, 
  FaUserAstronaut, 
  FaPaperPlane 
} from "react-icons/fa";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

// Ensure GSAP Plugin is registered
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollToPlugin);
}

// --- YOUR CUSTOM DINO COMPONENT ---
const FilledDinoLogo = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 285 306"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    width="1em"
    height="1em"
  >
    <g fillRule="evenodd">
      <path
        d="M269.35,91.66 L226.92,91.66 L226.92,80.04 L297.49,80.04 L297.49,14.31 L283.20,14.31 L283.20,0 L168.40,0 L168.40,14.31 L154.55,14.31 L154.55,105.97 L140.26,105.97 L140.26,119.83 L119.27,119.83 L119.27,134.14 L98.27,134.14 L98.27,148.45 L83.98,148.45 L83.98,162.31 L58.07,162.31 L58.07,148.00 L44.22,148.00 L44.22,134.14 L29.93,134.14 L29.93,105.97 L13.85,105.97 L13.85,192.72 L27.69,192.72 L27.69,207.03 L41.99,207.03 L41.99,220.89 L55.84,220.89 L55.84,235.20 L70.13,235.20 L70.13,249.06 L83.98,249.06 L83.98,305.40 L114.35,305.40 L114.35,289.30 L100.50,289.30 L100.50,277.23 L114.35,277.23 L114.35,263.37 L128.65,263.37 L128.65,249.06 L140.26,249.06 L140.26,263.37 L154.55,263.37 L154.55,305.40 L184.93,305.40 L184.93,289.30 L170.63,289.30 L170.63,235.20 L184.93,235.20 L184.93,220.89 L198.78,220.89 L198.78,199.87 L213.07,199.87 L213.07,150.69 L224.68,150.69 L224.68,164.55 L241.21,164.55 L241.21,134.14 L213.07,134.14 L213.07,108.21 L269.35,108.21 Z"
        fill="currentColor"
      />
      <rect fill="#000000" x="182.25" y="20.57" width="16.97" height="16.99" />
    </g>
  </svg>
);

const NAV_ITEMS = [
  { id: "hero", label: "Start", icon: <FilledDinoLogo /> },
  { id: "projects", label: "Work", icon: <FaLayerGroup /> },
  { id: "skills", label: "Skills", icon: <FaBolt /> },
  { id: "stack", label: "Stack", icon: <FaCode /> },
  { id: "about", label: "About", icon: <FaUserAstronaut /> },
  { id: "connect", label: "Connect", icon: <FaPaperPlane /> },
];

const FloatingDock = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isIdle, setIsIdle] = useState(false); // New State for idle transparency
  const mouseX = useMotionValue(Infinity);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null); // Ref to store timer

  // Helper to reset the idle timer
  const resetIdleTimer = () => {
    setIsIdle(false);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    
    // Set new timer for 3 seconds
    timeoutRef.current = setTimeout(() => {
      setIsIdle(true);
    }, 3000);
  };

  // 1. Scroll & Visibility Logic
  useEffect(() => {
    const handleScroll = () => {
      // Show dock only after scrolling 100px down
      if (window.scrollY > 100) {
        setIsVisible(true);
        resetIdleTimer(); // Scrolling counts as activity
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    
    // Initialize timer on mount
    resetIdleTimer();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // 2. GSAP Smooth Scroll
  const scrollToSection = (id: string) => {
    resetIdleTimer(); // Clicking counts as activity
    const target = id === "hero" ? 0 : `#${id}`;
    
    gsap.to(window, { 
      duration: 1.2, 
      scrollTo: { y: target, offsetY: 50 },
      ease: "power3.inOut" 
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          // Animate opacity based on isIdle state
          animate={{ 
            y: 0, 
            opacity: isIdle ? 0 : 1,
            pointerEvents: "auto" // Keep "auto" so hovering the empty space wakes it up
          }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ 
            opacity: { duration: 0.5 }, // Smooth fade
            layout: { type: "spring", stiffness: 200, damping: 20 } 
          }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100]"
          
          // Interaction Listeners to wake up the dock
          onMouseMove={(e) => {
            mouseX.set(e.pageX);
            resetIdleTimer();
          }}
          onMouseLeave={() => {
            mouseX.set(Infinity);
            // Don't reset here, just let the existing timer running from the last move finish
          }}
          onMouseEnter={resetIdleTimer}
        >
          {/* Dock Container */}
          <div 
            className="flex items-end gap-3 px-4 py-3 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl ring-1 ring-white/5"
          >
            {NAV_ITEMS.map((item) => (
              <DockIcon 
                key={item.id} 
                item={item} 
                mouseX={mouseX}
                onClick={() => scrollToSection(item.id)} 
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Physics Icon Component ---
const DockIcon = ({ 
  item, 
  mouseX, 
  onClick 
}: { 
  item: any, 
  mouseX: MotionValue, 
  onClick: () => void 
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Calculations for Magnification
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // Map distance to width: Default 45px, max 90px when mouse is close
  const widthTransform = useTransform(distance, [-150, 0, 150], [45, 90, 45]);
  
  // Add spring physics to the width change
  const width = useSpring(widthTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  // Calculate icon size based on container width
  const iconSize = useTransform(width, [45, 90], [20, 40]);

  return (
    <div className="relative flex flex-col items-center">
      
      {/* Tooltip */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: -12, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.8 }}
            className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#1a1a1a] border border-white/20 rounded-lg text-xs text-white font-mono whitespace-nowrap z-20 shadow-xl"
          >
            {item.label}
            {/* Tiny arrow pointing down */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#1a1a1a] border-b border-r border-white/20 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* The Icon Button */}
      <motion.div
        ref={ref}
        style={{ width, height: width }}
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="aspect-square rounded-full bg-gradient-to-b from-white/10 to-white/5 border border-white/10 flex items-center justify-center relative cursor-pointer shadow-lg hover:shadow-purple-500/20 hover:border-white/30 transition-shadow"
      >
        <motion.div 
          style={{ fontSize: iconSize }} 
          className="text-gray-300 relative z-10 flex items-center justify-center"
        >
          {item.icon}
        </motion.div>

        {/* Active/Hover Glow Indicator */}
        <div className={`absolute bottom-1 w-1 h-1 bg-white/50 rounded-full transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
      </motion.div>
    </div>
  );
};

export default FloatingDock;