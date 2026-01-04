"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { 
  FaMapMarkerAlt, 
  FaDumbbell, 
  FaFilm, 
  FaInfinity, 
  FaCamera, 
  FaChevronRight, 
  FaChevronLeft
} from "react-icons/fa";

// --- DATA DEFINITION ---
const SLIDES = [
  {
    id: "bio",
    title: "The Philosophy",
    subtitle: "Consistency Over Motivation",
    description: "I believe in discipline over motivation. Whether it's debugging a race condition or hitting a PR, consistency is the algorithm for success.",
    bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop", 
    icon: <FaInfinity className="text-purple-400" size={32} />,
    accent: "from-purple-500 to-blue-600"
  },
  {
    id: "photo",
    title: "Visuals & Color",
    subtitle: "Photography",
    description: "Capturing moments and grading colors. I translate the aesthetics of the real world into digital experiences.",
    bgImage: "/Slides/CAM.jpg", 
    icon: <FaCamera className="text-cyan-400" size={32} />,
    accent: "from-cyan-500 to-blue-500"
  },
  {
    id: "fitness",
    title: "Iron Therapy",
    subtitle: "Discipline",
    description: "The gym is my debugger. Lifting heavy weights resets the mental stack and builds the endurance needed for long coding sessions.",
    bgImage: "/Slides/GYM.jpg", 
    icon: <FaDumbbell className="text-emerald-400" size={32} />,
    accent: "from-emerald-500 to-green-600"
  },
  {
    id: "cinema",
    title: "", 
    subtitle: "Cinema",
    description: "Favorite Genres: Psychological Thriller, Mystery, Sci-Fi, Dramas.",
    bgImage: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop", 
    icon: <FaFilm className="text-yellow-400" size={32} />,
    accent: "from-yellow-500 to-orange-500"
  }
];

// --- SETTINGS ---
const AUTOPLAY_DELAY = 3500; // 3.5 seconds

// --- ANIMATION VARIANTS ---
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
  }),
};

const textVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({ 
    opacity: 1, 
    y: 0,
    transition: { delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] }
  })
};

const AboutMe = () => {
  const [[page, direction], setPage] = useState([0, 0]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const index = Math.abs(page % SLIDES.length);
  const currentSlide = SLIDES[index];

  const paginate = useCallback((newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  }, [page]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        paginate(1);
        setIsAutoPlaying(false);
      } else if (e.key === "ArrowLeft") {
        paginate(-1);
        setIsAutoPlaying(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [paginate]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => paginate(1), AUTOPLAY_DELAY);
    return () => clearInterval(timer);
  }, [isAutoPlaying, paginate]);

  return (
    <section className="relative w-full bg-black overflow-hidden flex flex-col items-center py-20">
      
      {/* HEADER */}
      <div className="relative z-10 mb-10 text-center px-4 max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          Beyond the <span className="text-purple-500">Terminal</span>
        </h2>
        <p className="text-gray-400 mx-auto max-w-lg text-sm md:text-base">
          People hire people, not just code. A glimpse into what drives me AFK.
        </p>
      </div>

      {/* FULL WIDTH SLIDER */}
      <div className="relative w-full h-[600px] md:h-[700px] bg-[#050505] overflow-hidden group border-y border-white/5">
        
        {/* Navigation Buttons */}
        <button 
          onClick={() => { paginate(-1); setIsAutoPlaying(false); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/30 hover:bg-black/60 text-white transition-all backdrop-blur-sm border border-white/5 hidden md:block opacity-0 group-hover:opacity-100 duration-300"
        >
          <FaChevronLeft size={20} />
        </button>
        <button 
          onClick={() => { paginate(1); setIsAutoPlaying(false); }}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/30 hover:bg-black/60 text-white transition-all backdrop-blur-sm border border-white/5 hidden md:block opacity-0 group-hover:opacity-100 duration-300"
        >
          <FaChevronRight size={20} />
        </button>

        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={page}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 400, damping: 40 },
              opacity: { duration: 0.2 },
            }}
            className="absolute inset-0 w-full h-full"
          >
            
            {/* IMAGE LAYER */}
            <div className="absolute inset-0 w-full h-full">
                <motion.img 
                   src={currentSlide.bgImage}
                   alt={currentSlide.subtitle}
                   initial={{ scale: 1 }}
                   animate={{ scale: 1.05 }}
                   transition={{ duration: AUTOPLAY_DELAY / 1000 + 1, ease: "linear" }}
                   className="w-full h-full object-cover object-center opacity-80"
                />
                
                {/* GRADIENTS */}
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent hidden md:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent md:hidden" />
            </div>

            {/* CONTENT LAYER */}
            {/* Changes: 
                1. Removed 'max-w-7xl' and 'mx-auto' -> Now uses 'w-full'
                2. Reduced padding: 'px-4 md:px-10' (This pushes it much closer to the left)
            */}
            <div className="relative z-20 h-full w-full px-4 md:px-10 flex flex-col justify-end md:justify-center items-start text-left pb-24 md:pb-0 pointer-events-none">
                
                <div className="max-w-3xl pointer-events-auto">
                    {/* Floating Icon Badge */}
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mb-6 p-3 bg-white/10 backdrop-blur-md border border-white/10 rounded-xl inline-flex items-center gap-3 w-fit"
                    >
                        {currentSlide.icon}
                        
                        {currentSlide.title && (
                          <div className="flex items-center gap-2">
                             <span className="w-1 h-4 bg-white/20 rounded-full mx-1"></span>
                             <span className="text-xs font-mono text-gray-200 uppercase tracking-widest">
                                {currentSlide.title}
                             </span>
                          </div>
                        )}
                    </motion.div>

                    <motion.h2 
                       custom={0.2}
                       variants={textVariants}
                       initial="hidden"
                       animate="visible"
                       className="text-4xl md:text-7xl font-bold text-white mb-6 leading-tight"
                    >
                       {currentSlide.subtitle}
                    </motion.h2>

                    <motion.p 
                       custom={0.3}
                       variants={textVariants}
                       initial="hidden"
                       animate="visible"
                       className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-xl drop-shadow-md"
                    >
                       {currentSlide.description}
                    </motion.p>
                </div>
                
                {/* Number indicator */}
                <span className="absolute top-8 right-8 text-[60px] md:text-[120px] font-bold text-white/5 font-mono select-none pointer-events-none">
                   0{index + 1}
                </span>

            </div>

          </motion.div>
        </AnimatePresence>

        {/* PROGRESS BAR */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-30">
            <motion.div 
                key={page}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: AUTOPLAY_DELAY / 1000, ease: "linear" }}
                className={`h-full bg-gradient-to-r black from-purple-500 to-pink-500`}
            />
        </div>

        {/* PAGINATION DOTS */}
        <div className="absolute bottom-8 left-4 md:left-10 z-30 flex gap-3">
            {SLIDES.map((_, i) => (
                <button
                    key={i}
                    onClick={() => { setPage([i, i > index ? 1 : -1]); setIsAutoPlaying(false); }}
                    className={`h-1.5 transition-all duration-300 rounded-full shadow-lg ${i === index ? 'w-10 bg-white' : 'w-2 bg-white/40 hover:bg-white'}`}
                />
            ))}
        </div>

      </div>
    </section>
  );
};

export default AboutMe;