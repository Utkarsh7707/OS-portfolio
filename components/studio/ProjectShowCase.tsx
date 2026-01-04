"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  stack: string[];
  links: { repo: string; live: string };
  color: string;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-Commerce SaaS Platform",
    category: "Full Stack / Next.js",
    description: "A robust multi-tenant e-commerce solution with a live Admin Dashboard. Features store-specific APIs, secure Clerk auth, and Razorpay integration.",
    stack: ["Next.js 13", "Prisma","ShadCN UI", "Tailwind", "PostgreSQL", "Razorpay"],
    links: { repo: "https://github.com/Utkarsh7707/EcomSaaSPlatform", live: "https://ecom-saa-s-platform-2uob.vercel.app" },
    color: "from-blue-600 to-cyan-500"
  },
  {
    id: 2,
    title: "ASHA Assist AI",
    category: "Full Stack / Healthcare System",
    description: "RAG-based chatbot assisting community health workers. Ingests medical records to generate risk alerts using OpenAI & LangChain.",
    stack: ["OpenAI API","Whisper AI" ,"LangChain", "MongoDB", "Express", "React", "Node.js"],
    links: { repo: "https://github.com/Utkarsh7707/RAG---react-express", live: "" },
    color: "from-emerald-500 to-green-700"
  },
  {
    id: 3,
    title: "Brainly: Second Brain",
    category: "Content Aggregation",
    description: "A centralized vault for digital content. Users can organize tweets, videos, and documents with shareable public links.",
    stack: ["React", "TypeScript", "Mongoose", "JWT"],
    links: { repo: "https://github.com/Utkarsh7707/Brainly", live: "#" },
    color: "from-purple-600 to-indigo-600"
  }
];

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Card Entrance (Slide Up)
      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%", // Start when top of card hits 85% of viewport
          end: "top 60%",
          toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 100,
        duration: 1,
        ease: "power3.out"
      });
      
      // 2. Parallax Effect on the Visual block (Moves slower than scroll)
      gsap.to(visualRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        },
        y: -50, // Slight upward shift
        ease: "none"
      });
      
      // 3. Info Text Reveal (Slide from side)
      gsap.from(infoRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 80%"
        },
        opacity: 0,
        x: index % 2 === 0 ? 50 : -50, // Slide from right or left depending on index
        duration: 1,
        delay: 0.2,
        ease: "power3.out"
      });
      
      // 4. Staggered Tech Tags Pop-in
      gsap.fromTo(".tech-tag", 
        { 
          opacity: 0, 
          scale: 0.5 
        },
        {
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 70%"
          },
          opacity: 1,
          scale: 1,
          stagger: 0.05,
          duration: 0.4,
          ease: "back.out(1.7)"
        }
      );

    }, cardRef);
    
    return () => ctx.revert();
  }, [index]);
  
  // Mouse Move Handler for 3D Tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!visualRef.current) return;
    const rect = visualRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    // Calculate rotation (-15deg to +15deg)
    gsap.to(visualRef.current, {
      rotationX: (y - 0.5) * 15,
      rotationY: (x - 0.5) * -15,
      duration: 0.3,
      ease: "power2.out",
      transformPerspective: 1000,
      transformOrigin: "center"
    });
  };
  
  // Reset Tilt on Leave
  const handleMouseLeave = () => {
    if (!visualRef.current) return;
    gsap.to(visualRef.current, {
      rotationX: 0,
      rotationY: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.5)"
    });
    setIsHovered(false);
  };
  
  return (
    <div 
      ref={cardRef}
      className={`flex flex-col md:flex-row gap-12 items-center perspective-1000 ${
        index % 2 === 1 ? 'md:flex-row-reverse' : ''
      }`}
    >
      {/* --- VISUAL SIDE (With 3D Tilt) --- */}
      <div 
        ref={visualRef}
        className="w-full md:w-3/5 h-[400px] rounded-2xl relative group overflow-hidden cursor-pointer shadow-2xl border border-white/10"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{ transformStyle: 'preserve-3d' }} // Crucial for 3D effect
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${project.color} transition-transform duration-500`}>
          
          {/* Animated Grid Overlay */}
          <div className="absolute inset-0 opacity-20 mix-blend-overlay">
            <div className="h-full w-full" style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
              animation: 'gridMove 20s linear infinite'
            }} />
          </div>
          
          {/* Interactive Glowing Orb */}
          <div 
            className="absolute w-40 h-40 bg-white rounded-full blur-[80px] opacity-40 transition-all duration-700 ease-out pointer-events-none"
            style={{
              left: isHovered ? '60%' : '20%',
              top: isHovered ? '60%' : '20%',
            }}
          />
        </div>
        
        {/* Dark Overlay that fades on hover */}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
        
        {/* Category Badge */}
        <div className="absolute bottom-6 left-6 bg-black/60 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10 transform group-hover:translate-y-[-4px] transition-transform duration-300 translate-z-10">
          <span className="text-white font-mono text-sm tracking-wide">{project.category}</span>
        </div>
        
        {/* 'View Codebase' Button - Appears on Hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-black/60 backdrop-blur-sm z-20">
          <a 
            href={project.links.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)] flex items-center gap-2"
          >
            <FaGithub size={18} />
            View Codebase
          </a>
        </div>
        
        {/* Shiny Corner Reflection */}
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>

      {/* --- INFO SIDE --- */}
      <div ref={infoRef} className="w-full md:w-2/5 space-y-6">
        <div className="flex items-center gap-3 opacity-80">
          <div className="w-12 h-[2px] bg-purple-500" />
          <span className="text-purple-400 font-mono text-sm tracking-widest uppercase">
            Project 0{index + 1}
          </span>
        </div>
        
        <h3 className="text-3xl md:text-4xl font-bold text-white group-hover:text-purple-300 transition-colors duration-300">
          {project.title}
        </h3>
        
        <p className="text-gray-400 leading-relaxed text-base md:text-lg">
          {project.description}
        </p>
        
        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.stack.map((tech) => (
            <span 
              key={tech} 
              className="tech-tag text-xs font-mono text-purple-300 border border-purple-500/20 bg-purple-500/5 px-3 py-1.5 rounded text-center hover:bg-purple-500/20 hover:border-purple-400 transition-colors cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-6 pt-6 border-t border-white/5 mt-4">
          <a 
            href={project.links.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-all hover:translate-x-1 group/btn text-sm font-medium"
          >
            <FaGithub size={18} /> 
            <span className="border-b border-transparent group-hover/btn:border-white transition-colors">
              Source Code
            </span>
          </a>
          
          {project.links.live && project.links.live !== "#" ? (
            <a 
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition-all hover:translate-x-1 group/btn text-sm font-medium"
            >
              <FaExternalLinkAlt size={14} /> 
              <span className="border-b border-transparent group-hover/btn:border-purple-400 transition-colors">
                Live Demo
              </span>
            </a>
          ) : (
            <span className="flex items-center gap-2 text-gray-600 cursor-not-allowed text-sm font-medium">
              <FaExternalLinkAlt size={14} /> 
              Live Demo (Offline)
            </span>
          )}
        </div>
      </div>
      
      {/* CSS Animation for Grid */}
      <style>{`
        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(40px, 40px); }
        }
      `}</style>
    </div>
  );
};

const ProjectShowcase = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal the Section Title
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%"
        },
        opacity: 0,
        y: 50,
        duration: 1.2,
        ease: "power3.out"
      });
    }, sectionRef);
    
    return () => ctx.revert();
  }, []);
  
  return (
    <section ref={sectionRef} className="py-32 px-6 md:px-12 bg-[#050505] relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <h2 ref={titleRef} className="text-4xl md:text-7xl font-bold mb-24 text-white tracking-tighter text-center md:text-left">
          SELECTED <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">WORKS</span>
        </h2>
        
        <div className="space-y-32">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectShowcase;