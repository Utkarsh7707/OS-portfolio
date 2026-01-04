"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

// Components
import StudioNavbar from "@/components/studio/StudioNavbar"; // <--- 1. IMPORT NAVBAR
import FloatingDock from "@/components/studio/FloatingDock"; // <--- 2. IMPORT DOCK
import HeroSection from "@/components/studio/HeroSection";
import ProjectShowcase from "@/components/studio/ProjectShowCase"; 
import SkillMatrix from "@/components/studio/SkillMatrix";
import ConnectSection from "@/components/studio/ConnectSection";
import TechStack from "@/components/studio/TechStack";
import AboutMe from "@/components/studio/AboutMe/AboutMe";

const StudioApp = () => {
  const mainRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
    }

    const ctx = gsap.context(() => {
      ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1,
        effects: true,
        normalizeScroll: true,
      });

      gsap.to(progressBarRef.current, {
        width: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0,
        }
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);
  
  return (
    <div ref={mainRef} className="bg-black text-white selection:bg-purple-500/30">
      
      {/* --- FIXED UI ELEMENTS --- */}
      
      {/* 1. Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-900 z-[101]">
        <div 
          ref={progressBarRef}
          className="h-full bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 w-0"
        />
      </div>

      {/* 2. Top Navbar (Shows only in Hero) */}
      <StudioNavbar />

      {/* 3. Bottom Floating Dock (Shows after Hero) */}
      <FloatingDock />


      {/* --- SCROLL CONTENT --- */}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          
          <div id="hero">
            <HeroSection />
          </div>
          
          <div className="border-t border-white/10" />
          
          <div id="projects">
            <ProjectShowcase />
          </div>
          
          <div className="border-t border-white/10" />
          
          <div id="skills">
            <SkillMatrix />
          </div>
          
          <div className="border-t border-white/10" />
          <div className="border-t border-white/10" />
          
          <div id="stack">
            <TechStack />
          </div>
          
          <div className="border-t border-white/10" />

          <div id="about">
            <AboutMe />
          </div>

          <div className="border-t border-white/10" />
          
          <div id="connect">
            <ConnectSection />
          </div>
          
          <div className="border-t border-white/10" />

          <footer className="py-8 text-center text-gray-600 text-sm font-mono border-t border-white/5">
            <p>© 2025 Utkarsh</p>
            <p className="mt-2 text-xs opacity-50">Built with Next.js, React & GSAP</p>
          </footer>

        </div>
      </div>
    </div>
  );
};

export default StudioApp;