"use client";

import GridBackground from "@/components/GridBackground";
import { motion } from "framer-motion";
import { Briefcase, ArrowRight, UserPlus, Code2, Cpu, LineChart, Globe } from "lucide-react";

export default function Careers() {
  const ROLES = [
    {
      id: 1,
      title: "Senior AI Voice Engineer",
      dept: "Engineering",
      location: "San Francisco, CA or Remote",
      type: "Full-time",
      icon: Cpu,
      color: "text-amber-500",
      bg: "bg-amber-500/10"
    },
    {
      id: 2,
      title: "LLM Operations Manager",
      dept: "Machine Learning",
      location: "New York, NY or Remote",
      type: "Full-time",
      icon: Code2,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10"
    },
    {
      id: 3,
      title: "Enterprise Account Executive",
      dept: "Sales",
      location: "London, UK",
      type: "Full-time",
      icon: LineChart,
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    },
    {
      id: 4,
      title: "Customer Success Architect",
      dept: "Support",
      location: "Remote",
      type: "Full-time",
      icon: Globe,
      color: "text-purple-500",
      bg: "bg-purple-500/10"
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden pt-40 pb-20">
      <div className="absolute inset-0 z-0 opacity-50">
        <GridBackground />
      </div>

      <div className="absolute top-[30%] left-[-10%] w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <main className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/10 mb-8 backdrop-blur-md">
            <UserPlus size={16} className="text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-widest">Open Positions</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight text-white drop-shadow-2xl">
            Build the future of <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-200">autonomous talent.</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed font-medium tracking-tight max-w-2xl mx-auto">
            We are solving the hardest problems in applied gen-AI, semantic graphing, and low-latency voice synthesis. Help us automate the hiring process globally.
          </p>
        </motion.div>

        {/* Benefits Quick View */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
           {['Fully Remote', 'Top-Tier Healthcare', 'Unlimited PTO', 'Annual Retreats'].map((ben, i) => (
             <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: i * 0.1 }}
               key={ben}
               className="glass-panel text-center py-6 px-4 rounded-3xl border border-white/5 bg-[#0a0a0a]"
             >
               <span className="font-bold text-sm text-gray-400 tracking-tight">{ben}</span>
             </motion.div>
           ))}
        </div>

        {/* Job Listings Log */}
        <div className="space-y-4">
          <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6 px-4">Current Openings — {ROLES.length} Roles</div>
          
          {ROLES.map((role, idx) => {
            const Icon = role.icon;
            return (
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.15 }}
                key={role.id}
                className="group glass-panel border border-white/10 rounded-2xl p-6 md:p-8 hover:border-primary/40 transition-all duration-300 relative overflow-hidden bg-black/60 cursor-pointer shadow-[0_5px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(255,176,0,0.1)]"
              >
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-6 relative z-10">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center border border-white/10 shadow-inner ${role.bg}`}>
                      <Icon size={20} className={role.color} />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-black text-white mb-2 tracking-tight group-hover:text-primary transition-colors">{role.title}</h3>
                      <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-gray-500">
                        <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-xs">{role.dept}</span>
                        <span>{role.location}</span>
                        <span>•</span>
                        <span>{role.type}</span>
                      </div>
                    </div>
                  </div>
                  
                  <button className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white text-white hover:text-black px-6 py-3 rounded-full font-bold text-sm transition-all whitespace-nowrap md:opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0">
                    Apply Now <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>
        
      </main>
    </div>
  );
}
