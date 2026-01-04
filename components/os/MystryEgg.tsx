"use client";

import { motion } from "framer-motion";

interface MysteryEggProps {
  onClick: () => void;
}

const MysteryEgg = ({ onClick }: MysteryEggProps) => {
  return (
    <button 
      onClick={onClick} 
      className="group relative flex flex-col items-center gap-2 w-24 p-2 rounded hover:bg-white/5 transition-colors cursor-pointer"
    >
      {/* Container for the animated egg */}
      <div className="relative w-12 h-16 flex items-center justify-center">
        
        {/* Glow behind the egg */}
        <motion.div 
          animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-yellow-400/30 blur-xl rounded-full"
        />

        {/* Sparkles (Floating stars) */}
        <motion.span 
          animate={{ opacity: [0, 1, 0], y: -10, x: 10 }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
          className="absolute -top-2 -right-2 text-yellow-300 text-xs"
        >✨</motion.span>
        <motion.span 
          animate={{ opacity: [0, 1, 0], y: 10, x: -10 }}
          transition={{ duration: 1.2, repeat: Infinity, delay: 0.7 }}
          className="absolute -bottom-2 -left-2 text-yellow-300 text-xs"
        >✨</motion.span>

        {/* THE EGG ITSELF */}
        <motion.div
          // Violent shake animation
          animate={{ 
            rotate: [0, -15, 15, -5, 5, 0],
            x: [0, -2, 2, -1, 1, 0],
            scale: [1, 1.05, 0.95, 1]
          }}
          transition={{ 
            duration: 0.5, // Fast shake
            repeat: Infinity, 
            repeatDelay: 1.5 // Pause between shakes
          }}
          // CSS EGG SHAPE
          className="w-full h-full bg-gradient-to-br from-white via-gray-100 to-gray-300 shadow-xl border border-white/40"
          style={{
            borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", // Egg geometry
          }}
        >
          {/* Surface texture/cracks hint */}
          <div className="absolute top-3 left-3 w-3 h-3 bg-white/60 rounded-full blur-[1px]" />
        </motion.div>
      </div>

      {/* Label */}
      <span className="text-yellow-200 text-xs font-bold text-shadow bg-black/40 px-3 py-0.5 rounded-full border border-yellow-500/30 group-hover:bg-yellow-500/20 transition-colors">
        Studio
      </span>
    </button>
  );
};

export default MysteryEgg;

// "use client";

// import { motion } from "framer-motion";
// import { FaCube } from "react-icons/fa";

// interface MysteryEggProps {
//   onClick: () => void;
// }

// const MysteryEgg = ({ onClick }: MysteryEggProps) => {
//   return (
//     <button 
//       onClick={onClick} 
//       className="group flex flex-col items-center gap-2 w-24 p-2 transition-all duration-200 cursor-pointer focus:outline-none"
//     >
//       {/* Icon Container */}
//       <div className="relative w-14 h-14 flex items-center justify-center">
        
//         {/* 1. Behind Glow (Pulsing) */}
//         <motion.div 
//           animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.8, 1.1, 0.8] }}
//           transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute inset-0 bg-fuchsia-500/40 blur-xl rounded-full"
//         />

//         {/* 2. Glass Container */}
//         <div className="
//           relative w-full h-full rounded-xl 
//           bg-gradient-to-br from-fuchsia-900/80 to-purple-900/80 
//           backdrop-blur-md border border-fuchsia-500/30
//           flex items-center justify-center
//           group-hover:border-fuchsia-400/60 group-hover:shadow-[0_0_20px_rgba(232,121,249,0.3)]
//           transition-all duration-300
//         ">
          
//           {/* 3. The Artifact (Rotating Cube) */}
//           <motion.div
//             animate={{ 
//               rotateY: [0, 180, 360],
//               rotateZ: [0, 5, -5, 0],
//               scale: [1, 1.1, 1]
//             }}
//             transition={{ 
//               duration: 10, 
//               repeat: Infinity, 
//               ease: "linear" 
//             }}
//             className="text-2xl text-fuchsia-200 filter drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
//           >
//             <FaCube />
//           </motion.div>

//           {/* Glitch Overlay effect */}
//           <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
//         </div>
//       </div>

//       {/* Label */}
//       <span className="text-fuchsia-300 text-[11px] font-bold tracking-wide group-hover:text-white transition-colors bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm border border-fuchsia-500/20">
//         Studio
//       </span>
//     </button>
//   );
// };

// export default MysteryEgg;