"use client";

import { useRef } from "react";
import gsap from "gsap";

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({ children, onClick }) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current;
    if (!button) return;
    
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // STRONGER PULL (0.5 multiplier instead of 0.2)
    gsap.to(button, {
      x: x * 0.5,
      y: y * 0.5,
      duration: 0.8, // Slower duration feels "heavier"
      ease: "power4.out" // Smooth, strong pull
    });
    
    // Move the text slightly less for a 3D parallax feel
    gsap.to(button.querySelector("span"), {
      x: x * 0.2,
      y: y * 0.2,
      duration: 0.8,
      ease: "power4.out"
    });
  };
  
  const handleMouseLeave = () => {
    if (!buttonRef.current) return;
    
    // SPRINGY SNAP BACK
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 1, // Long duration for wobble
      ease: "elastic.out(1, 0.3)" // The "Spring" effect
    });
    
    gsap.to(buttonRef.current.querySelector("span"), {
      x: 0,
      y: 0,
      duration: 1,
      ease: "elastic.out(1, 0.3)"
    });
  };
  
  return (
    <button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="relative px-10 py-5 bg-black rounded-full text-xl font-bold text-white flex items-center gap-4 border border-white/20 hover:border-purple-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-colors duration-300 group z-20"
    >
      <span className="relative z-10 flex items-center gap-3 pointer-events-none">
        {children}
      </span>
    </button>
  );
};