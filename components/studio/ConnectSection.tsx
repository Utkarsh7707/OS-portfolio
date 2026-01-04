"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, ValidationError } from "@formspree/react"; // 1. Import Formspree
import { 
  FaGithub, FaLinkedin, FaEnvelope, FaCode, FaPaperPlane, 
  FaUser, FaRegEnvelope, FaCommentAlt, FaTimes, FaCheck, FaSpinner 
} from "react-icons/fa";

// --- 1. REUSABLE COMPONENTS ---

const DinoShape = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg
    viewBox="0 0 285 306"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
    preserveAspectRatio="xMidYMid meet"
  >
    <g fillRule="evenodd">
      <path
        d="M269.35,91.66 L226.92,91.66 L226.92,80.04 L297.49,80.04 L297.49,14.31 L283.20,14.31 L283.20,0 L168.40,0 L168.40,14.31 L154.55,14.31 L154.55,105.97 L140.26,105.97 L140.26,119.83 L119.27,119.83 L119.27,134.14 L98.27,134.14 L98.27,148.45 L83.98,148.45 L83.98,162.31 L58.07,162.31 L58.07,148.00 L44.22,148.00 L44.22,134.14 L29.93,134.14 L29.93,105.97 L13.85,105.97 L13.85,192.72 L27.69,192.72 L27.69,207.03 L41.99,207.03 L41.99,220.89 L55.84,220.89 L55.84,235.20 L70.13,235.20 L70.13,249.06 L83.98,249.06 L83.98,305.40 L114.35,305.40 L114.35,289.30 L100.50,289.30 L100.50,277.23 L114.35,277.23 L114.35,263.37 L128.65,263.37 L128.65,249.06 L140.26,249.06 L140.26,263.37 L154.55,263.37 L154.55,305.40 L184.93,305.40 L184.93,289.30 L170.63,289.30 L170.63,235.20 L184.93,235.20 L184.93,220.89 L198.78,220.89 L198.78,199.87 L213.07,199.87 L213.07,150.69 L224.68,150.69 L224.68,164.55 L241.21,164.55 L241.21,134.14 L213.07,134.14 L213.07,108.21 L269.35,108.21 Z"
        fill="currentColor"
        className="dino-path" 
      />
      <rect fill="black" x="182.25" y="20.57" width="16.97" height="16.99" />
    </g>
  </svg>
);

const SOCIALS = [
  {
    name: "GitHub",
    handle: "@Utkarsh7707",
    url: "https://github.com/Utkarsh7707",
    icon: FaGithub,
    color: "text-white",
  },
  {
    name: "LinkedIn",
    handle: "Let's Connect",
    url: "https://www.linkedin.com/in/utkarsh-utkarsh-87983b2a7/",
    icon: FaLinkedin,
    color: "text-blue-400",
  },
  {
    name: "LeetCode",
    handle: "500+ Solved",
    url: "https://leetcode.com/u/utkarsh_7707/",
    icon: FaCode,
    color: "text-yellow-500",
  },
  {
    name: "Email",
    handle: "Sugam7212@gmail.com",
    url: "mailto:Sugam7212@gmail.com",
    icon: FaEnvelope,
    color: "text-red-400",
  }
];

// --- 2. CONTACT FORM COMPONENT ---
const ContactForm = ({ onClose }: { onClose: () => void }) => {
  const [focus, setFocus] = useState<string | null>(null);
  
  // 2. Initialize Formspree Hook with your ID
  const [state, handleSubmit] = useForm("xvzonjlk");

  // 3. Watch for success state to close form automatically
  useEffect(() => {
    if (state.succeeded) {
      const timer = setTimeout(() => {
        onClose();
      }, 2000); // Wait 2 seconds to show success message, then close
      return () => clearTimeout(timer);
    }
  }, [state.succeeded, onClose]);

  // Changed div to form and added onSubmit
  return (
    <form 
      onSubmit={handleSubmit}
      className="w-full max-w-md flex flex-col gap-4 p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl relative overflow-hidden"
    >
      {/* Close Button */}
      <button
        type="button" // Important to prevent submitting form on close
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-20"
      >
        <FaTimes size={18} />
      </button>

      {/* Decorative Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 opacity-50" />
      
      <div className="flex flex-col gap-1">
        <h3 className="text-xl font-bold text-white">Send a Message</h3>
        <p className="text-xs text-gray-500 font-mono">I usually respond within 24 hours.</p>
      </div>

      {/* Name Input */}
      <div className={`relative flex items-center bg-black/20 border rounded-lg transition-all duration-300 ${focus === 'name' ? 'border-purple-500 shadow-lg shadow-purple-500/20' : 'border-white/10'}`}>
        <div className="pl-4 text-gray-400"><FaUser size={14}/></div>
        <input 
          id="name"
          name="name" // Added name attribute for Formspree
          type="text" 
          required
          placeholder="Your Name" 
          onFocus={() => setFocus('name')}
          onBlur={() => setFocus(null)}
          className="w-full bg-transparent p-3 text-sm text-white placeholder-gray-600 focus:outline-none font-mono"
        />
      </div>
      <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-400 text-xs" />

      {/* Email Input */}
      <div className={`relative flex items-center bg-black/20 border rounded-lg transition-all duration-300 ${focus === 'email' ? 'border-purple-500 shadow-lg shadow-purple-500/20' : 'border-white/10'}`}>
        <div className="pl-4 text-gray-400"><FaRegEnvelope size={14}/></div>
        <input 
          id="email"
          name="email" // Added name attribute for Formspree
          type="email" 
          required
          placeholder="your@email.com" 
          onFocus={() => setFocus('email')}
          onBlur={() => setFocus(null)}
          className="w-full bg-transparent p-3 text-sm text-white placeholder-gray-600 focus:outline-none font-mono"
        />
      </div>
      <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-400 text-xs" />

      {/* Message Input */}
      <div className={`relative flex items-start bg-black/20 border rounded-lg transition-all duration-300 ${focus === 'message' ? 'border-purple-500 shadow-lg shadow-purple-500/20' : 'border-white/10'}`}>
        <div className="pl-4 pt-4 text-gray-400"><FaCommentAlt size={14}/></div>
        <textarea 
          id="message"
          name="message" // Added name attribute for Formspree
          rows={3}
          required
          placeholder="Your Message..." 
          onFocus={() => setFocus('message')}
          onBlur={() => setFocus(null)}
          className="w-full bg-transparent p-3 text-sm text-white placeholder-gray-600 focus:outline-none font-mono resize-none"
        />
      </div>
      <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-400 text-xs" />

      {/* Submit Button */}
      <button 
        type="submit"
        disabled={state.submitting || state.succeeded} 
        className={`
          mt-2 flex items-center justify-center gap-2 w-full py-3 rounded-lg font-bold transition-all duration-300
          ${state.succeeded ? 'bg-green-500 text-white' : 'bg-white text-black hover:bg-purple-400 hover:shadow-lg hover:shadow-purple-500/50'}
          ${state.submitting ? 'opacity-80 cursor-wait' : ''}
          disabled:opacity-50 disabled:cursor-not-allowed
        `}
      >
        {!state.submitting && !state.succeeded && (
          <>
            <FaPaperPlane size={14} />
            <span>Send Transmission</span>
          </>
        )}
        
        {state.submitting && (
          <>
            <FaSpinner size={14} className="animate-spin" />
            <span>Transmitting...</span>
          </>
        )}

        {state.succeeded && (
          <>
            <FaCheck size={14} />
            <span>Transmission Sent</span>
          </>
        )}
      </button>
    </form>
  );
};

// --- 3. MAIN CONNECT SECTION ---

const ConnectSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [showForm, setShowForm] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const toggleForm = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setShowForm(prev => !prev);
    
    setTimeout(() => {
      setIsAnimating(false);
    }, 700);
  };

  return (
    <section 
      ref={containerRef} 
      className="relative py-24 px-4 md:px-8 bg-[#030303] min-h-screen flex items-center overflow-hidden"
    >
      {/* --- BACKGROUND ELEMENTS --- */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      {/* Animated Dino Background */}
      <div className="absolute -left-[5%] bottom-0 w-[80vw] max-w-[900px] text-purple-900/10 pointer-events-none z-0 transform transition-transform duration-1000 ease-out hover:scale-105">
        <DinoShape className="w-full h-full fill-current" />
      </div>

      <div className="absolute -left-[4%] bottom-[5%] w-[81vw] max-w-[910px] pointer-events-none z-0 mix-blend-screen">
        <DinoShape 
          className="w-full h-full text-purple-500 drop-shadow-[0_0_8px_rgba(168,85,247,0.6)] animate-pulse" 
          style={{ fill: "none", stroke: "currentColor", strokeWidth: "1.5" }} 
        />
      </div>

      {/* --- CONTENT GRID --- */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* LEFT: Text & Social Grid */}
        <div className="flex flex-col order-2 lg:order-1 animate-fade-in">
          <div className="mb-12 relative pl-6 border-l-2 border-purple-500/30">
            <h2 className="text-4xl md:text-7xl font-black text-white mb-2 tracking-tighter">
              LET'S <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 animate-gradient">CONNECT</span>
            </h2>
            <p className="text-gray-400 font-mono text-sm tracking-[0.2em] uppercase">
              System Ready // Open for opportunities
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
            {SOCIALS.map((social, idx) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ animationDelay: `${idx * 100}ms` }}
                className="animate-slide-up group relative p-6 rounded-lg border border-white/5 bg-white/5 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] hover:-translate-y-1"
              >
                <div className="flex items-center gap-4 relative z-10">
                  <div className={`p-3 rounded bg-black/40 ${social.color} transition-all duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                    <social.icon size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-200 group-hover:text-white transition-colors duration-300">{social.name}</h3>
                    <p className="text-xs text-gray-500 font-mono mt-0.5 opacity-70 group-hover:opacity-100 transition-opacity duration-300">{social.handle}</p>
                  </div>
                </div>
                <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 group-hover:left-full transition-all duration-700" />
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT: Profile Image & FORM */}
        <div className="flex flex-col items-center lg:items-end gap-8 order-1 lg:order-2">
          
          {/* Container for Profile + Form */}
          <div className="relative w-full max-w-md flex flex-col items-center">
            
            {/* Profile Picture Wrapper with Smooth Transition */}
            <div 
              className={`
                transition-all duration-700 ease-in-out
                ${showForm 
                  ? 'w-20 h-20 absolute top-0 right-0 z-30' 
                  : 'w-64 h-64 md:w-80 md:h-80 relative z-10 mb-8'
                }
              `}
            >
              <div className="w-full h-full group relative">
                {/* Animated Rings - Fade out smoothly when form shows */}
                <div className={`absolute -inset-4 border border-dashed border-purple-500/20 rounded-full transition-opacity duration-500 ${showForm ? 'opacity-0' : 'opacity-100 animate-spin-slow'}`} />
                <div className={`absolute -inset-8 border border-purple-500/10 rounded-full transition-opacity duration-500 ${showForm ? 'opacity-0' : 'opacity-100 animate-spin-slower-reverse'}`} />
                
                {/* The Image */}
                <div className={`w-full h-full rounded-full overflow-hidden border-2 shadow-2xl bg-black relative z-10 transition-all duration-700 ${showForm ? 'border-purple-500/50 shadow-purple-500/30' : 'border-white/10'}`}>
                  <img 
                    src="/Myphoto.jpeg" 
                    alt="Utkarsh" 
                    className="w-full h-full object-cover object-top opacity-90 transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                </div>
              </div>
            </div>

            {/* Connect Button - Smooth fade and scale */}
            <div 
              className={`
                transition-all duration-700 ease-in-out
                ${showForm 
                  ? 'opacity-0 scale-95 pointer-events-none absolute' 
                  : 'opacity-100 scale-100 pointer-events-auto relative'
                }
              `}
            >
              <button
                onClick={toggleForm}
                disabled={isAnimating}
                className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full hover:from-purple-500 hover:to-pink-500 transition-all duration-300 shadow-lg hover:shadow-purple-500/50 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FaEnvelope size={18} />
                <span>Connect With Me</span>
              </button>
            </div>

            {/* Contact Form - Smooth fade and slide */}
            <div 
              className={`
                w-full transition-all duration-700 ease-in-out
                ${showForm 
                  ? 'opacity-100 translate-y-0 pointer-events-auto mt-24' 
                  : 'opacity-0 -translate-y-4 pointer-events-none absolute'
                }
              `}
            >
              <ContactForm onClose={toggleForm} />
            </div>
          </div>

        </div>

      </div>

      {/* Custom Styles */}
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes spin-slower-reverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out backwards;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-spin-slower-reverse {
          animation: spin-slower-reverse 15s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default ConnectSection;