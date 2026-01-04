"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaCode, FaRocket, FaBrain } from "react-icons/fa";
import { ParticleField } from "./ParticleField";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

// 1. NEW: FILLED DINO COMPONENT
const FilledDinoLogo = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 285 306"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <g fillRule="evenodd">
      {/* Main Body - set to Fill current color */}
      <path
        d="M269.35,91.66 L226.92,91.66 L226.92,80.04 L297.49,80.04 L297.49,14.31 L283.20,14.31 L283.20,0 L168.40,0 L168.40,14.31 L154.55,14.31 L154.55,105.97 L140.26,105.97 L140.26,119.83 L119.27,119.83 L119.27,134.14 L98.27,134.14 L98.27,148.45 L83.98,148.45 L83.98,162.31 L58.07,162.31 L58.07,148.00 L44.22,148.00 L44.22,134.14 L29.93,134.14 L29.93,105.97 L13.85,105.97 L13.85,192.72 L27.69,192.72 L27.69,207.03 L41.99,207.03 L41.99,220.89 L55.84,220.89 L55.84,235.20 L70.13,235.20 L70.13,249.06 L83.98,249.06 L83.98,305.40 L114.35,305.40 L114.35,289.30 L100.50,289.30 L100.50,277.23 L114.35,277.23 L114.35,263.37 L128.65,263.37 L128.65,249.06 L140.26,249.06 L140.26,263.37 L154.55,263.37 L154.55,305.40 L184.93,305.40 L184.93,289.30 L170.63,289.30 L170.63,235.20 L184.93,235.20 L184.93,220.89 L198.78,220.89 L198.78,199.87 L213.07,199.87 L213.07,150.69 L224.68,150.69 L224.68,164.55 L241.21,164.55 L241.21,134.14 L213.07,134.14 L213.07,108.21 L269.35,108.21 Z"
        fill="currentColor"
      />
      {/* Eye Cutout - Filled black to look hollow against the background */}
      <rect fill="#000000" x="182.25" y="20.57" width="16.97" height="16.99" />
    </g>
  </svg>
);

const HeroSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const iconsRef = useRef<(HTMLDivElement | null)[]>([]);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);
  const blob3Ref = useRef<HTMLDivElement>(null);
  // 2. NEW REF FOR DINO
  const dinoRef = useRef<HTMLDivElement>(null);
  
  const [currentText, setCurrentText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const words = [
    "Hi there, I'm Utkarsh.",
    "Full stack web developer.",
    "I Build Scalable Systems.",
    "I Love C++ & Next.js.",
    "Welcome to My Studio."
  ];
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Cursor blink
      gsap.to(cursorRef.current, {
        opacity: 0,
        repeat: -1,
        yoyo: true,
        duration: 0.5,
        ease: "power2.inOut"
      });
      
      // Title entrance
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out"
      });
      
      // Subtitle entrance
      gsap.from(subtitleRef.current, {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.5,
        ease: "power3.out"
      });
      
      // Icons entrance with stagger
      gsap.from(iconsRef.current, {
        opacity: 0,
        y: 50,
        scale: 0,
        stagger: 0.2,
        duration: 1,
        delay: 1,
        ease: "back.out(1.7)"
      });
      
      // Floating animation for icons
      iconsRef.current.forEach((icon, i) => {
        if (!icon) return;
        gsap.to(icon, {
          y: -20,
          duration: 2 + i * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      });

      // 3. NEW: DINO FLOATING ANIMATION
      gsap.to(dinoRef.current, {
        y: -40,
        rotation: 2, // Subtle tilt
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      
      // Parallax blobs on scroll
      [blob1Ref, blob2Ref, blob3Ref].forEach((blob, i) => {
        if(!blob.current) return;
        gsap.to(blob.current, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1
          },
          y: 200 - (i * 50),
          scale: 1.2 + (i * 0.1),
          opacity: 0.2
        });
      });

    }, containerRef);
    
    // Mouse move effect
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 50;
      const y = (e.clientY / window.innerHeight - 0.5) * 50;
      
      if(blob1Ref.current) gsap.to(blob1Ref.current, { x: x, y: y, duration: 1.5, ease: "power2.out" });
      if(blob2Ref.current) gsap.to(blob2Ref.current, { x: -x, y: -y, duration: 1.5, ease: "power2.out" });
      if(blob3Ref.current) gsap.to(blob3Ref.current, { x: x * 0.5, y: y * 0.5, duration: 1.5, ease: "power2.out" });
      
      // 4. NEW: DINO PARALLAX (Moves slower than blobs for depth)
      if(dinoRef.current) gsap.to(dinoRef.current, { 
        x: x * 0.5, 
        y: y * 0.5, 
        rotationY: x * 0.3, // Added subtle 3D rotation tilt
        duration: 2, 
        ease: "power2.out" 
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      ctx.revert();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
  
  // Typewriter effect (UNCHANGED)
  useEffect(() => {
    const timeout = setTimeout(() => {
      const currentWord = words[wordIndex];
      
      if (!isDeleting && charIndex < currentWord.length) {
        setCurrentText(currentWord.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (isDeleting && charIndex > 0) {
        setCurrentText(currentWord.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (!isDeleting && charIndex === currentWord.length) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setWordIndex((wordIndex + 1) % words.length);
      }
    }, isDeleting ? 50 : 100);
    
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, wordIndex, words]);

  return (
    <section ref={containerRef} className="h-screen flex flex-col items-center justify-center relative overflow-hidden bg-black perspective-[1000px]">
      <ParticleField />
      
      {/* Animated Background Blobs */}
      <div ref={blob1Ref} className="absolute top-[20%] left-[20%] w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />
      <div ref={blob2Ref} className="absolute bottom-[20%] right-[20%] w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />
      <div ref={blob3Ref} className="absolute top-[50%] left-[50%] w-72 h-72 bg-pink-600/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />
      
      {/* 5. NEW: FILLED, GLOWING DINO BACKGROUND */}
      <div 
        ref={dinoRef}
        // Positioned top-right, large size.
        // opacity-30 makes it visible but still background.
        // drop-shadow-[...] creates the neon glow effect.
        className="absolute top-[5%] right-[2%] w-[500px] md:w-[700px] h-[500px] md:h-[700px] pointer-events-none z-0 opacity-30 mix-blend-screen"
      >
        <FilledDinoLogo className="w-full h-full text-purple-300 drop-shadow-[0_0_50px_rgba(168,85,247,0.6)]" />
      </div>


      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWx0ZXI9InVybCgjYSkiIG9wYWNpdHk9IjAuMDUiLz48L3N2Zz4=')]" />
      
      <div className="z-10 text-center px-4 relative">
        <h1 
          ref={titleRef}
          className="text-5xl md:text-8xl font-bold font-mono tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-gray-400 min-h-[1.2em]"
        >
          {currentText}
          <span ref={cursorRef} className="text-purple-500">_</span>
        </h1>
        
        <p 
          ref={subtitleRef}
          className="mt-8 text-gray-400 text-lg uppercase tracking-[0.3em] opacity-0"
        >
          Full Stack Engineer • Algo Specialist
        </p>
        
        {/* Floating Icons */}
        <div className="flex justify-center gap-8 mt-12">
          {[FaCode, FaRocket, FaBrain].map((Icon, i) => (
            <div
              key={i}
              ref={(el) => { iconsRef.current[i] = el; }}
              className="text-purple-500/50 text-3xl hover:text-purple-400 hover:scale-125 transition-all duration-300 cursor-pointer opacity-0"
            >
              <Icon />
            </div>
          ))}
        </div>
        
        <div className="mt-16 flex flex-col md:flex-row gap-6 items-center justify-center">
          
          {/* 1. Explore Work: Scrolls 1 viewport down */}
          <MagneticButton onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}>
            Explore Work 
            <span className="text-gray-400 group-hover:text-white group-hover:translate-y-1 transition-all duration-300">↓</span>
          </MagneticButton>

          {/* 2. Connect: Scrolls to the absolute bottom of the page */}
          <MagneticButton onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}>
            Let's Connect
            <span className="text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300">→</span>
          </MagneticButton>

        </div>

      </div>
    </section>
  );
};

export default HeroSection;