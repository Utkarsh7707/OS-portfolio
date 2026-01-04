"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  SiCplusplus, SiNextdotjs, SiReact, SiTypescript, 
  SiNodedotjs, SiPrisma, SiMongodb, SiPostgresql, 
  SiTailwindcss, SiGit, SiLinux 
} from "react-icons/si";
import { FaNetworkWired } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  { name: "C++", icon: SiCplusplus, color: "#00599C" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Prisma", icon: SiPrisma, color: "#FFFFFF" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "SQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "System Design", icon: FaNetworkWired, color: "#FFD700" },
  { name: "OS", icon: SiLinux, color: "#FCC624" },
];

const TechStack = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const bgText = bgTextRef.current;
      
      if (!track || !bgText) return;

      // Helper to calculate scroll width dynamically
      const getScrollAmount = () => {
        let trackWidth = track.scrollWidth;
        return -(trackWidth - window.innerWidth);
      };

      const tween = gsap.to(track, {
        x: getScrollAmount, // Use function for dynamic recalculation
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true, // Recalculate on resize
          end: () => "+=" + (track.scrollWidth - window.innerWidth)
        }
      });

      // Parallax effect for the background text
      gsap.to(bgText, {
        x: 300, // Moves slightly right as cards move left
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => "+=" + (track.scrollWidth - window.innerWidth),
          scrub: 1,
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="h-screen bg-[#050505] overflow-hidden flex items-center relative">
      
      {/* Decorative Background Text (Parallax) */}
      <div 
        ref={bgTextRef} 
        className="absolute top-1/2 left-20 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none z-0 whitespace-nowrap"
      >
        <h2 className="text-[15rem] font-black text-white leading-none tracking-tighter">
          TECHNICAL ARSENAL
        </h2>
      </div>

      {/* The Horizontal Track */}
      <div ref={trackRef} className="flex gap-12 px-10 md:px-20 relative z-10 items-center h-full">
        
        {/* Intro Card */}
        <div className="min-w-[300px] md:min-w-[500px] flex flex-col justify-center pl-10">
          <div className="w-12 h-1 bg-purple-500 mb-8" />
          <h3 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">Tech Stack</span>
          </h3>
          <p className="text-gray-400 text-lg max-w-md leading-relaxed">
            A curated collection of the languages, frameworks, and tools I use to build robust, scalable applications.
          </p>
          <div className="mt-12 flex items-center gap-4 text-sm font-mono text-purple-400/80">
             <span className="animate-bounce">↓</span> SCROLL TO EXPLORE
          </div>
        </div>

        {/* Skill Cards */}
        {SKILLS.map((skill, index) => (
          <div 
            key={skill.name}
            className="group relative min-w-[280px] h-[400px] bg-[#0a0a0a] border border-white/5 hover:border-white/20 rounded-3xl flex flex-col items-center justify-center gap-8 cursor-default transition-all duration-500 hover:-translate-y-4 shadow-xl"
          >
            {/* Subtle Gradient Glow */}
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 bg-gradient-to-b from-transparent to-current rounded-3xl"
              style={{ color: skill.color }}
            />

            {/* Icon Container */}
            <div 
              className="relative w-28 h-28 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-6xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-2xl"
              style={{ 
                boxShadow: `0 0 0 1px ${skill.color}20` // Subtle colored border hint
              }}
            >
              <skill.icon style={{ color: skill.color }} />
              
              {/* Inner Reflection */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent rounded-2xl" />
            </div>

            {/* Text Info */}
            <div className="text-center z-10">
              <h4 className="text-2xl font-bold text-white mb-3 tracking-wide">{skill.name}</h4>
              <span 
                className="text-xs font-mono px-3 py-1 rounded-full border bg-white/5 tracking-wider uppercase"
                style={{ color: skill.color, borderColor: `${skill.color}40` }}
              >
                0{index + 1}
              </span>
            </div>
          </div>
        ))}
        
        {/* End Padding */}
        <div className="min-w-[200px]" />
      </div>
    </section>
  );
};

export default TechStack;