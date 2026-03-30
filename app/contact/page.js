"use client";

import GridBackground from "@/components/GridBackground";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, MessageSquare, ArrowRight, Building2, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen relative overflow-hidden pt-40 pb-20">
      <div className="absolute inset-0 z-0">
        <GridBackground />
      </div>

      <div className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <main className="max-w-6xl mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row gap-16 md:gap-32">
        
        {/* Left: Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/10 mb-8 backdrop-blur-md">
            <MessageSquare size={16} className="text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-widest">Get in Touch</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight text-white drop-shadow-2xl">
            Let's talk <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-200">Scale.</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed font-medium tracking-tight mb-12">
            Whether you need to scale your engineering team by 100 or automate global technical screening, our executive architecture team is ready to assist.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4 p-6 glass-panel border border-white/5 bg-[#0a0a0a]/50 rounded-3xl group hover:border-white/20 transition-all cursor-pointer">
              <div className="w-12 h-12 bg-primary/10 border border-primary/30 rounded-2xl flex items-center justify-center">
                <Mail size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg tracking-tight mb-1 group-hover:text-primary transition-colors">Enterprise Sales</h3>
                <span className="font-medium text-gray-500 text-sm">sales@talanta.ai</span>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 glass-panel border border-white/5 bg-[#0a0a0a]/50 rounded-3xl group hover:border-white/20 transition-all cursor-pointer">
              <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center justify-center">
                <MapPin size={20} className="text-emerald-500" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg tracking-tight mb-1 group-hover:text-emerald-400 transition-colors">Global Headquarters</h3>
                <span className="font-medium text-gray-500 text-sm block">120 AI Nexus Way</span>
                <span className="font-medium text-gray-500 text-sm">San Francisco, CA 94105</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Premium Form */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex-1 w-full"
        >
          <div className="w-full glass-panel border border-white/10 p-8 md:p-12 rounded-3xl bg-[#030303]/90 backdrop-blur-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-3 mb-8 pb-8 border-b border-white/5">
               <Building2 size={24} className="text-white" />
               <h2 className="text-2xl font-black text-white tracking-tight">Request an Audit</h2>
            </div>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
               <div className="grid md:grid-cols-2 gap-6">
                 <div className="flex flex-col gap-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-gray-400">First Name</label>
                   <input required type="text" placeholder="Jane" className="bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-sm font-medium text-white focus:outline-none focus:border-primary/50 focus:bg-white/5 transition-all w-full shadow-inner" />
                 </div>
                 <div className="flex flex-col gap-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Last Name</label>
                   <input required type="text" placeholder="Doe" className="bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-sm font-medium text-white focus:outline-none focus:border-primary/50 focus:bg-white/5 transition-all w-full shadow-inner" />
                 </div>
               </div>

               <div className="flex flex-col gap-2">
                 <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Work Email</label>
                 <input required type="email" placeholder="jane@company.com" className="bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-sm font-medium text-white focus:outline-none focus:border-primary/50 focus:bg-white/5 transition-all w-full shadow-inner" />
               </div>

               <div className="flex flex-col gap-2">
                 <label className="text-xs font-bold uppercase tracking-widest text-gray-400">How can we help?</label>
                 <textarea required rows={4} placeholder="I want to integrate autonomous voice screening into Workday..." className="bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-sm font-medium text-white resize-none focus:outline-none focus:border-primary/50 focus:bg-white/5 transition-all w-full shadow-inner"></textarea>
               </div>

               <button type="submit" className="mt-4 flex items-center justify-center gap-2 bg-primary hover:bg-primaryHover text-black px-6 py-4 rounded-xl font-black text-sm transition-all shadow-[0_0_20px_rgba(255,176,0,0.3)] w-full relative overflow-hidden group">
                 <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                 <span className="relative z-10 flex items-center gap-2">
                   {submitted ? "Message Received ✓" : <><Send size={16} /> Send to Executive Team</>}
                 </span>
               </button>
               <p className="text-[10px] text-gray-500 font-medium text-center uppercase tracking-widest mt-2">SSL Encrypted Pipeline</p>
            </form>
          </div>
        </motion.div>
        
      </main>
    </div>
  );
}
