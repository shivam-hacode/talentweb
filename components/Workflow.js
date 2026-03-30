"use client";

import { useState, useEffect } from "react";
import { Brain, FileDigit, Mic, ShieldCheck, Users, ArrowRight, Activity, Database, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const PIPELINE_STEPS = [
  {
    id: "ingestion",
    title: "Data Ingestion",
    short: "Ingest",
    icon: FileDigit,
    details: "Universal parsing engine automatically ingests resumes, portfolios, and inbound emails in seconds. It structures messy data into unified candidate profiles.",
    metrics: [{ label: "Formats Supported", value: "95+" }, { label: "Parse Speed", value: "<150ms" }]
  },
  {
    id: "memory",
    title: "Graph Memory",
    short: "Memory",
    icon: Database,
    details: "Talanta.AI maps candidate skills against millions of data points to instantly establish deep semantic relevance well beyond keyword matching.",
    metrics: [{ label: "Context Nodes", value: "2M+" }, { label: "Accuracy", value: "99.2%" }]
  },
  {
    id: "voice",
    title: "Autonomous Voice",
    short: "Voice",
    icon: Mic,
    details: "Our conversational voicebot calls the candidate, conducts a 10-minute technical and behavioral screen, and transcribes the entire interaction perfectly.",
    metrics: [{ label: "Languages", value: "35+" }, { label: "Latency", value: "<800ms" }]
  },
  {
    id: "scoring",
    title: "Neural Scoring",
    short: "Score",
    icon: Brain,
    details: "The system grades the interview and CV against the job description using LLMs to assign an objective, bias-free ATS score.",
    metrics: [{ label: "Bias Guard", value: "Active" }, { label: "Data Points Rated", value: "40+" }]
  },
  {
    id: "shortlist",
    title: "Final Shortlist",
    short: "Hired",
    icon: Users,
    details: "Only the absolute best talent reaches your human recruiters. Seamlessly export or sync these top candidates directly to your existing ATS.",
    metrics: [{ label: "Time Saved", value: "85%" }, { label: "Time-to-Hire", value: "3 Days" }]
  }
];

export default function Workflow() {
  const [activeIdx, setActiveIdx] = useState(0);

  // Auto-cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx(curr => (curr + 1) % PIPELINE_STEPS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const activeStep = PIPELINE_STEPS[activeIdx];
  const Icon = activeStep.icon;

  return (
    <section id="workflow" className="relative py-32 px-4 md:px-8 z-10 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6 backdrop-blur-md">
            <Activity size={14} className="text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-widest">Live Execution Loop</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white tracking-tight leading-tight">
            The Autonomous <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-primary">Hiring Pipeline</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto">
            A continuous loop from raw inbound applicant data to screened, scored, and hired talent. Completely hands-free.
          </p>
        </motion.div>

        {/* Workflow UI Container */}
        <div className="relative rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] p-4 md:p-8 overflow-hidden backdrop-blur-3xl bg-[#080808]/80">
          
          {/* Top Nodes */}
          <div className="relative flex justify-between items-center py-8 z-10">
             
             {/* Dotted Background Line */}
             <div className="absolute top-[38px] md:top-[50px] left-[10%] right-[10%] h-[2px] -z-10 hidden md:block border-t-[3px] border-dotted border-white/10 pointer-events-none" />
             
             {/* Animated Green Line tracking Active Progress */}
             <div className="absolute top-[38px] md:top-[50px] left-[10%] right-[10%] h-[2px] -z-10 hidden md:block pointer-events-none">
               <motion.div 
                 className="h-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                 animate={{ width: `${(activeIdx / (PIPELINE_STEPS.length - 1)) * 100}%` }}
                 transition={{ duration: 0.8, ease: "easeInOut" }}
               />
             </div>
             
             {PIPELINE_STEPS.map((step, idx) => {
               const isActive = activeIdx === idx;
               const isPast = activeIdx > idx;
               const StepIcon = step.icon;

               return (
                 <button
                   key={step.id}
                   onClick={() => setActiveIdx(idx)}
                   className="relative flex-1 flex flex-col items-center group outline-none z-50"
                 >
                   {/* Node Circle with Solid Background */}
                   <motion.div 
                     className={`w-14 h-14 md:w-20 md:h-20 bg-[#080808] rounded-full flex items-center justify-center relative z-50 transition-colors duration-500 border-2 shadow-[0_0_0_8px_rgba(8,8,8,1)] ${
                       isActive 
                         ? 'border-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.4)]' 
                         : isPast
                           ? 'border-emerald-500/50 bg-emerald-500/5'
                           : 'border-white/10 hover:border-white/30 hover:bg-white/5'
                     }`}
                     animate={isActive ? { scale: 1.15 } : { scale: 1 }}
                   >
                     {isPast && !isActive ? (
                       <Check size={24} className="text-emerald-500" />
                     ) : (
                       <StepIcon size={28} className={`transition-colors duration-500 ${isActive ? 'text-emerald-400' : 'text-gray-500 group-hover:text-gray-300'}`} />
                     )}
                     
                     {/* Pulse Ring */}
                     {isActive && (
                       <div className="absolute inset-[-8px] rounded-full border border-emerald-500/50 animate-ping opacity-20" style={{ animationDuration: '2s' }} />
                     )}
                   </motion.div>

                   {/* Node Label */}
                   <div className="mt-6 text-center">
                     <span className={`block font-bold tracking-tight text-xs md:text-sm transition-colors duration-500 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'}`}>
                       {step.short}
                     </span>
                   </div>
                 </button>
               );
             })}
          </div>

          {/* Detailed Content Panel */}
          <div className="mt-8 bg-[#040404] border border-white/5 rounded-3xl p-6 md:p-12 relative overflow-hidden min-h-[400px] flex items-center">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/10 blur-[150px] rounded-full pointer-events-none translate-x-1/3 -translate-y-1/3 transition-colors duration-1000" />
            
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeStep.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="grid md:grid-cols-2 gap-12 w-full relative z-10"
              >
                
                {/* Left: Text & Info */}
                <div className="flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 mb-6 w-fit text-emerald-400">
                    <Icon size={16} />
                    <span className="text-xs font-bold uppercase tracking-widest">Phase {activeIdx + 1}: {activeStep.title}</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-black text-white mb-6 tracking-tight leading-tight">
                    {activeStep.details.split('.')[0]}.
                  </h3>
                  <p className="text-gray-400 leading-relaxed text-lg mb-8 font-medium">
                    {activeStep.details.split('.').slice(1).join('.').trim()}
                  </p>
                  <div className="flex gap-4">
                    <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black px-6 py-3 rounded-full font-bold text-sm transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                      Explore Engine <ArrowRight size={16} />
                    </button>
                  </div>
                </div>

                {/* Right: Technical Visuals / Metrics */}
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    {activeStep.metrics.map((m, i) => (
                      <div key={i} className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 hover:bg-white/[0.04] hover:border-white/10 transition-colors">
                        <div className="text-gray-500 font-bold text-xs uppercase tracking-widest mb-2">{m.label}</div>
                        <div className="text-3xl font-black text-white tracking-tight">{m.value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Mock Engine Interface */}
                  <div className="flex-1 mt-2 bg-black border border-white/10 rounded-2xl p-6 relative overflow-hidden font-mono shadow-inner group">
                     <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
                     <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
                       <div className="w-3 h-3 rounded-full bg-red-500/80" />
                       <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                       <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                       <span className="ml-2 text-xs text-gray-600 font-semibold tracking-widest uppercase">system / node_trace</span>
                     </div>
                     
                     <div className="text-xs text-gray-500 space-y-3">
                       <div className="flex items-center gap-3">
                         <span className="text-emerald-500">&gt;</span> Initialize <span className="text-white">{activeStep.id}_module</span>
                       </div>
                       <motion.div 
                         initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                         className="flex items-center gap-3"
                       >
                         <span className="text-emerald-500">&gt;</span> Authenticating network vectors... <span className="text-emerald-400 font-bold">[OK]</span>
                       </motion.div>
                       <motion.div 
                         initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                         className="flex items-center gap-3"
                       >
                         <span className="text-emerald-500">&gt;</span> <span className="text-gray-400 overflow-hidden whitespace-nowrap border-r-2 border-emerald-500 animate-pulse w-fit pr-1">Deploying autonomous routines...</span>
                       </motion.div>
                     </div>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
