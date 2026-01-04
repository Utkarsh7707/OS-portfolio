"use client";

import React, { useState, useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { FaPaperPlane, FaCheck } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const FooterContactForm = () => {
  const [state, handleSubmit] = useForm("xvzonjlk"); // Your ID
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isReset, setIsReset] = useState(false);

  // Sync inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Auto-reset form after success
  useEffect(() => {
    if (state.succeeded) {
      setIsReset(true);
      const timer = setTimeout(() => {
        setFormData({ name: "", email: "", message: "" });
        setIsReset(false);
        // We can't programmatically reset Formspree's internal state easily without page reload, 
        // but visually resetting the form fields is good UX.
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [state.succeeded]);

  if (state.succeeded && isReset) {
    return (
      <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center p-8 border border-white/5 rounded-2xl bg-white/5 backdrop-blur-sm">
        <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 mb-4">
          <FaCheck />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Message Received</h3>
        <p className="text-gray-400 text-sm">I'll get back to you shortly.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto w-full p-4">
      <div className="text-center mb-10">
        <h3 className="text-2xl font-bold text-white mb-2">Get in Touch</h3>
        <p className="text-gray-500 text-sm">Have a project in mind or just want to say hi?</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Name Input */}
          <div className="relative group">
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:bg-[#161616] transition-all"
              required
            />
            <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-500 text-xs mt-1" />
          </div>

          {/* Email Input */}
          <div className="relative group">
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:bg-[#161616] transition-all"
              required
            />
            <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-xs mt-1" />
          </div>
        </div>

        {/* Message Input */}
        <div className="relative group">
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            placeholder="Your message..."
            className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:bg-[#161616] transition-all resize-none"
            required
          />
          <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-500 text-xs mt-1" />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={state.submitting}
          className="group relative w-full md:w-auto md:self-end px-8 py-3 bg-white text-black font-bold text-sm rounded-lg hover:bg-purple-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden"
        >
          {state.submitting ? (
            <span className="opacity-70">Sending...</span>
          ) : (
            <>
              <span>Send Message</span>
              <FaPaperPlane className="text-xs group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </>
          )}
        </button>

      </form>
    </div>
  );
};

export default FooterContactForm;