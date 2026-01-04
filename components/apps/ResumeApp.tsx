"use client";

import { FaDownload, FaFilePdf, FaPrint, FaExternalLinkAlt, FaShieldAlt, FaInfoCircle } from "react-icons/fa";

const ResumeApp = () => {
  const resumePdfPath = "/resume.pdf"; // Make sure this file exists in your /public folder

  return (
    <div className="h-full w-full flex flex-col bg-[#1a1a1a] text-gray-200 font-sans selection:bg-blue-500/30">
      
      {/* --- TOP TOOLBAR --- */}
      <div className="h-14 bg-[#111] border-b border-white/10 flex items-center justify-between px-6 shrink-0 z-10">
        
        {/* Left: File Info */}
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500">
            <FaFilePdf size={14} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-wide">RESUME_FINAL_V2.PDF</h2>
            <div className="flex items-center gap-2 text-[10px] text-gray-500 font-mono uppercase">
              <span>245 KB</span>
              <span className="w-1 h-1 rounded-full bg-gray-600"></span>
              <span>READ ONLY</span>
              <span className="w-1 h-1 rounded-full bg-gray-600"></span>
              <span className="text-green-500 flex items-center gap-1">
                <FaShieldAlt size={8} /> VERIFIED
              </span>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
           <a
            href={resumePdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded transition-colors"
            title="Open in New Tab"
          >
            <FaExternalLinkAlt size={12} />
          </a>

          <div className="h-4 w-[1px] bg-white/10 mx-1"></div>

          <a
            href={resumePdfPath}
            download
            className="flex items-center gap-2 bg-white text-black hover:bg-blue-500 hover:text-white text-xs font-bold py-2 px-4 rounded transition-all shadow-lg hover:shadow-blue-500/25"
          >
            <FaDownload size={10} />
            <span>EXPORT PDF</span>
          </a>
        </div>
      </div>

      {/* --- METADATA STRIP --- */}
      <div className="h-8 bg-[#161616] border-b border-white/5 flex items-center px-6 gap-6 text-[10px] font-mono text-gray-500 uppercase tracking-widest shrink-0">
        <span className="flex items-center gap-2">
           <FaInfoCircle /> Author: Utkarsh
        </span>
        <span className="hidden sm:inline">Last Modified: {new Date().toLocaleDateString()}</span>
        <span className="hidden sm:inline">Permission: Public</span>
        <span className="ml-auto text-blue-400">Viewer_Mode: ACTIVE</span>
      </div>

      {/* --- PDF PREVIEW AREA --- */}
      <div className="flex-1 w-full bg-[#202020] relative overflow-hidden flex items-center justify-center p-4 md:p-8">
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
        </div>

        {/* The Document Container */}
        <div className="w-full h-full max-w-4xl bg-[#525659] shadow-2xl border border-white/10 rounded-sm overflow-hidden relative group">
          
          {/* Loading / Fallback Indicator (Behind iframe) */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 z-0">
            <p className="text-xs font-mono mb-2">LOADING DOCUMENT RENDERER...</p>
            <div className="w-24 h-1 bg-gray-700 rounded overflow-hidden">
               <div className="h-full bg-blue-500 animate-progress"></div>
            </div>
          </div>

          <iframe
            src={`${resumePdfPath}#toolbar=0&navpanes=0&scrollbar=0`}
            className="w-full h-full relative z-10"
            title="Resume PDF Preview"
          />
          
        </div>
      </div>
    </div>
  );
};

export default ResumeApp;