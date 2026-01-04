"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface BentoCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  className?: string;
}

const BentoCard = ({ children, className = "", ...props }: BentoCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -5 }} // Lifts up for a premium feel
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, ease: "backOut" }}
      className={`
        relative overflow-hidden rounded-3xl 
        bg-[#0a0a0a] border border-white/5 
        shadow-2xl hover:shadow-purple-900/10
        group flex flex-col justify-between
        transition-all duration-300
        p-6
        ${className}
      `}
      {...props}
    >
      {/* 1. Base Shine (Glass effect) */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-transparent pointer-events-none" />

      {/* 2. Tech Grid (Reveals on Hover) */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 pointer-events-none"
        style={{ 
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', 
          backgroundSize: '20px 20px' 
        }}
      />

      {/* 3. Ambient Glow (Purple Accent) */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      
      {/* 4. Border Highlight */}
      <div className="absolute inset-0 rounded-3xl border border-white/0 group-hover:border-white/10 transition-colors duration-300 pointer-events-none" />

      {/* Content Z-Index Wrapper */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
};

export default BentoCard;