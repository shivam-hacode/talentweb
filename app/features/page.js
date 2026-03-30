"use client";

import GridBackground from "@/components/GridBackground";
import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Database, Zap, ArrowRight, BrainCircuit, Globe, LineChart } from "lucide-react";

export default function Features() {
  const CORE_FEATURES = [
    {
      title: "Context-Aware Parsing",
      icon: Database,
      desc: "Our engine doesn’t just read resumes, it maps them. By cross-referencing past positions, educational pedigree, and keyword density against an evolving graph database, we generate true skill assessments.",
      metrics: "99% Extraction Accuracy",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/30"
    },
    {
      title: "Autonomous Voicebot",
      icon: Cpu,
      desc: "Talanta.AI conducts incredibly natural, low-latency conversational interviews over the phone. It dynamically adjusts questions based on candidate responses to dive deep into technical abilities.",
      metrics: "Sub-800ms Latency",
      color: "text-primary",
      bg: "bg-primary/10",
      border: "border-primary/30" // Gold
    },
    {
      title: "Neural ATS Scoring",
      icon: BrainCircuit,
      desc: "Bias is eliminated. Our neural models score candidate interviews based strictly on 40 objective parameters derived exclusively from the core job requirements and technical performance.",
      metrics: "Zero Bias Configuration",
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      border: "border-purple-500/30"
    },
    {
      title: "Global Compliance",
      icon: ShieldCheck,
      desc: "SOC2 Type II certified infrastructure. All data parsing, LLM generation, and memory-graphing is isolated inside your tenant to ensure candidate data is never exposed or used for public training.",
      metrics: "GDPR & CCPA Compliant",
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30"
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden pt-40 pb-20">
      <div className="absolute inset-0 z-0">
        <GridBackground />
      </div>
      
      <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-purple-500/5 blur-[150px] rounded-full pointer-events-none -z-10" />

      <main className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/10 mb-8 backdrop-blur-md">
            <Zap size={16} className="text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-widest">Core Capabilities</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight text-white drop-shadow-2xl">
            Engineered to replace <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-200">manual screening.</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed font-medium tracking-tight">
            Dive into the deep technical capabilities that allow Talanta.AI to continuously process, interview, and score thousands of applicants simultaneously.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-32">
          {CORE_FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                key={feat.title}
                className="group glass-panel border border-white/5 rounded-3xl p-8 md:p-12 hover:border-white/20 transition-all duration-500 relative overflow-hidden bg-[#0A0A0A]/50"
              >
                {/* Hover Glow */}
                <div className={`absolute -inset-px opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${feat.bg} blur-xl`} />
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-8">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${feat.border} ${feat.bg} shadow-inner`}>
                      <Icon size={28} className={feat.color} />
                    </div>
                    <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-white tracking-widest uppercase">
                      {feat.metrics}
                    </div>
                  </div>
                  <h3 className="text-2xl font-black text-white mb-4 tracking-tight">{feat.title}</h3>
                  <p className="text-gray-400 leading-relaxed font-medium text-lg mb-8">
                    {feat.desc}
                  </p>
                  
                  <div className={`inline-flex items-center gap-2 font-bold text-sm ${feat.color} hover:text-white transition-colors cursor-pointer`}>
                    View API Docs <ArrowRight size={16} />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
        
        {/* Massive Stat Banner */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full glass-panel border border-white/10 rounded-3xl p-12 md:p-20 relative overflow-hidden text-center shadow-[0_0_50px_rgba(255,176,0,0.1)]"
        >
           <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />
           <LineChart size={40} className="text-primary mx-auto mb-6" />
           <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Limitless Throughput</h2>
           <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
             Because our AI is built on auto-scaling horizontal infrastructure, there is zero degradation in latency whether you are screening 10 candidates or 10,000 simultaneously.
           </p>
           
           <div className="grid md:grid-cols-3 gap-8 border-t border-white/10 pt-12">
             <div>
               <div className="text-5xl font-black text-white mb-2 tracking-tight">10x</div>
               <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">Faster Screening</div>
             </div>
             <div>
               <div className="text-5xl font-black text-primary mb-2 tracking-tight">24/7</div>
               <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">Autonomous Operations</div>
             </div>
             <div>
               <div className="text-5xl font-black text-emerald-500 mb-2 tracking-tight">$0</div>
               <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">Integration Cost</div>
             </div>
           </div>
        </motion.div>

      </main>
    </div>
  );
}
