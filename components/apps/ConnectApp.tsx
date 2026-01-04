"use client";

import { FaGithub, FaLinkedin, FaEnvelope, FaCode, FaPhone, FaMapMarkerAlt, FaLink, FaIdBadge } from "react-icons/fa";

const SOCIALS = [
  {
    name: "GitHub",
    label: "@Utkarsh7707",
    url: "https://github.com/Utkarsh7707",
    icon: FaGithub,
    color: "group-hover:text-white",
    border: "group-hover:border-white/50"
  },
  {
    name: "LinkedIn",
    label: "Connect",
    url: "https://www.linkedin.com/in/utkarsh-utkarsh-87983b2a7/",
    icon: FaLinkedin,
    color: "group-hover:text-blue-400",
    border: "group-hover:border-blue-500/50"
  },
  {
    name: "Email",
    label: "Send Mail",
    url: "mailto:sugam7212@gmail.com",
    icon: FaEnvelope,
    color: "group-hover:text-red-400",
    border: "group-hover:border-red-500/50"
  },
  {
    name: "LeetCode",
    label: "500+ Solved",
    url: "https://leetcode.com/u/utkarsh_7707/",
    icon: FaCode,
    color: "group-hover:text-yellow-400",
    border: "group-hover:border-yellow-500/50"
  },
  {
    name: "Phone",
    label: "Call Now",
    url: "tel:+919548551063",
    icon: FaPhone,
    color: "group-hover:text-green-400",
    border: "group-hover:border-green-500/50"
  },
  {
    name: "Location",
    label: "IIIT Guwahati",
    url: "https://maps.google.com/?q=IIIT+Guwahati",
    icon: FaMapMarkerAlt,
    color: "group-hover:text-purple-400",
    border: "group-hover:border-purple-500/50"
  }
];

const ConnectApp = () => {
  return (
    <div className="h-full w-full bg-[#050505] text-gray-200 font-sans flex flex-col relative overflow-hidden">
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      </div>

      {/* Header */}
      <div className="px-6 py-4 border-b border-white/10 bg-[#0a0a0a] flex items-center justify-between shrink-0 z-10">
        <div className="flex items-center gap-3">
          <FaIdBadge className="text-blue-500" />
          <div>
             <h2 className="text-sm font-bold text-white tracking-wide">IDENTITY_HUB</h2>
             <p className="text-[10px] text-gray-500 font-mono uppercase">Public Profile Gateway</p>
          </div>
        </div>
      </div>

      {/* Main Content: Split Layout */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-8 flex flex-col md:flex-row gap-6 relative z-10 max-w-5xl mx-auto w-full items-start">
        
        {/* LEFT: Digital ID Card */}
        <div className="w-full md:w-1/3 bg-[#111] border border-white/10 rounded-xl p-8 flex flex-col items-center text-center shadow-2xl relative overflow-hidden">
           
           {/* Simple Avatar */}
           <div className="w-24 h-24 bg-gradient-to-br from-[#1a1a1a] to-black rounded-2xl flex items-center justify-center text-4xl font-bold text-white border border-white/10 shadow-inner mb-6">
             U
           </div>

           <h1 className="text-2xl font-bold text-white mb-2">Utkarsh</h1>
           
           <div className="text-xs font-mono uppercase tracking-widest text-blue-400 mb-6 bg-blue-500/5 px-3 py-1 rounded border border-blue-500/10">
             Full Stack Developer
           </div>

           <p className="text-sm text-gray-400 leading-relaxed mb-8">
             Building scalable systems and interactive web experiences. Focusing on C++, Next.js, and System Design.
           </p>

           <div className="w-full border-t border-white/10 pt-4 mt-auto">
              <div className="flex justify-between text-[10px] font-mono text-gray-600 uppercase">
                 <span>ID: 2201219</span>
                 <span>IIITG</span>
              </div>
           </div>
        </div>

        {/* RIGHT: Network Grid */}
        <div className="w-full md:w-2/3">
           <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
             <FaLink /> Connection Protocols
           </h3>

           <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SOCIALS.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`
                    group flex items-center justify-between p-4 rounded-xl 
                    bg-[#111] border border-white/5 
                    hover:bg-[#161616] ${item.border}
                    transition-all duration-300 hover:shadow-lg hover:-translate-y-1
                  `}
                >
                  <div className="flex items-center gap-4">
                    <div className={`
                      w-10 h-10 rounded-lg bg-black/50 flex items-center justify-center 
                      text-gray-400 ${item.color} transition-colors border border-white/5
                    `}>
                      <item.icon size={18} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-gray-200 group-hover:text-white transition-colors">
                        {item.name}
                      </span>
                      <span className="text-[10px] text-gray-500 font-mono group-hover:text-gray-400">
                        {item.label}
                      </span>
                    </div>
                  </div>
                  
                  <div className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-gray-500">
                    →
                  </div>
                </a>
              ))}
           </div>
        </div>

      </div>
    </div>
  );
};

export default ConnectApp;