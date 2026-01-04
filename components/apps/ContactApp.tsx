"use client";

import React, { useState, useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPaperPlane, FaCheck, FaArrowRight } from "react-icons/fa";

const ContactApp = () => {
  const [state, handleSubmit] = useForm("xvzonjlk"); // Your Formspree ID
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (state.succeeded) {
      const timer = setTimeout(() => {
        setFormData({ name: "", email: "", message: "" });
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [state.succeeded]);

  return (
    <div className="h-full w-full bg-[#050505] text-white font-sans flex flex-col relative overflow-hidden">
      
      {/* 1. Subtle Background Gradient (Clean) */}
      <div className="absolute top-[-20%] right-[-20%] w-[300px] h-[300px] bg-purple-900/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-20%] w-[300px] h-[300px] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none" />

      {/* 2. Header */}
      <div className="px-8 pt-8 pb-4 shrink-0 z-10">
        <h2 className="text-2xl font-bold tracking-tight text-white">Get in touch</h2>
        <p className="text-gray-400 text-sm mt-1">
          Have a project in mind or just want to say hi?
        </p>
      </div>

      {/* 3. Main Form Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-8 pb-8 flex flex-col justify-center relative z-10">
        
        <div className="w-full relative">
          
          {/* Success Overlay - Minimalist */}
          <AnimatePresence>
            {state.succeeded && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute inset-0 z-20 bg-[#050505]/95 backdrop-blur-sm flex flex-col items-center justify-center text-center rounded-xl"
              >
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-black mb-4 shadow-lg shadow-green-500/20">
                  <FaCheck size={18} />
                </div>
                <h3 className="text-lg font-semibold text-white">Message Sent</h3>
                <p className="text-gray-400 text-sm mt-1 max-w-[200px]">
                  Thanks for reaching out. I'll get back to you shortly.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            
            {/* Name */}
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-xs font-medium text-gray-400 ml-1">
                Name
              </label>
              <input 
                id="name"
                name="name" 
                value={formData.name}
                onChange={handleChange}
                type="text" 
                placeholder="John Doe"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all duration-300"
                required
              />
              <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-400 text-xs pl-1" />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-medium text-gray-400 ml-1">
                Email
              </label>
              <input 
                id="email"
                name="email" 
                value={formData.email}
                onChange={handleChange}
                type="email" 
                placeholder="john@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all duration-300"
                required
              />
              <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-400 text-xs pl-1" />
            </div>

            {/* Message */}
            <div className="space-y-1.5">
              <label htmlFor="message" className="text-xs font-medium text-gray-400 ml-1">
                Message
              </label>
              <textarea 
                id="message"
                name="message" 
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="Tell me about your project..."
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all duration-300 resize-none"
                required
              />
              <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-400 text-xs pl-1" />
            </div>

            {/* Action Button */}
            <button 
              type="submit"
              disabled={state.submitting || state.succeeded}
              className={`
                group w-full py-3.5 rounded-lg font-semibold text-sm transition-all duration-300 mt-2 flex items-center justify-center gap-2
                ${state.submitting 
                  ? "bg-white/10 text-gray-400 cursor-wait" 
                  : "bg-white text-black hover:bg-gray-200"
                }
              `}
            >
              {state.submitting ? (
                <span>Sending...</span>
              ) : (
                <>
                  <span>Send Message</span>
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300 text-xs" />
                </>
              )}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactApp;