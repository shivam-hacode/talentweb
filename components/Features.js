import { Link, Mail, FileText, Globe, MessageSquare, Database, ArrowRight, UploadCloud, Search, Briefcase, Bot } from 'lucide-react';
import YellowGradient from './YellowGradient';

export default function Features() {

  const sources = [
    { icon: Globe, name: "LinkedIn", color: "text-blue-400" },
    { icon: FileText, name: "PDF Resumes", color: "text-red-400" },
    { icon: Mail, name: "Emails", color: "text-purple-400" },
    { icon: MessageSquare, name: "Chat", color: "text-green-400" }
  ];

  const outputs = [
    { icon: Database, name: "ATS Sync", color: "text-orange-400" },
    { icon: Bot, name: "Voicebot", color: "text-emerald-400" },
    { icon: Search, name: "Analytics", color: "text-blue-400" },
    { icon: Briefcase, name: "Workday", color: "text-indigo-400" }
  ];

  return (
    <section className="py-24 px-8 relative z-10 grid-bg-container">
      <YellowGradient />
      {/* Animated Pipeline Visual */}
      <div className="max-w-5xl mx-auto mb-32 relative">
          
          {/* Subtle connecting lines mesh behind nodes */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-white/5 -translate-y-1/2 -z-10" />

          <div className="flex flex-col md:flex-row items-stretch justify-between gap-4 md:gap-0 py-8 relative">
             
             {/* Left Sources Cluster */}
             <div className="w-full md:w-56 glass-panel rounded-2xl border border-white/10 p-4 relative z-10 flex flex-col gap-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 text-center mb-2">Talent Sources</span>
                <div className="grid grid-cols-2 gap-3">
                  {sources.map(s => (
                    <div key={s.name} className="flex flex-col items-center justify-center p-3 bg-white/5 rounded-xl border border-white/5 hover:border-white/20 transition-all group">
                       <s.icon size={18} className={`${s.color} mb-1.5 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all`} />
                       <span className="text-[9px] font-semibold text-gray-400 tracking-wider text-center">{s.name}</span>
                    </div>
                  ))}
                </div>
             </div>

             {/* Connection & Animation to Engine */}
             <div className="flex-1 flex items-center justify-center relative hidden md:flex overflow-hidden">
                <div className="absolute inset-y-0 w-full flex items-center justify-center opacity-30">
                   <div className="w-full h-0 border-t-2 border-dashed border-primary" />
                </div>
                {/* Moving Pulses */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] w-1/4 bg-gradient-to-r from-transparent via-primary to-transparent animate-moving-line shadow-[0_0_10px_rgba(255,176,0,0.8)]" />
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] w-1/4 bg-gradient-to-r from-transparent via-primary to-transparent animate-moving-line animation-delay-1000 shadow-[0_0_10px_rgba(255,176,0,0.8)]" />
             </div>
             
             {/* Center AI Engine Box */}
             <div className="w-full md:w-64 glass-panel border-primary/50 shadow-[0_0_50px_rgba(255,176,0,0.2)] rounded-[2rem] p-6 relative z-10 flex items-center justify-center group hover-glow transition-all my-8 md:my-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent opacity-50 rounded-[2rem]" />
                <div className="flex flex-col items-center relative z-10 gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center border border-primary/40 text-primary shadow-inner">
                    <div className="w-8 h-8 bg-primary rounded shadow-[0_0_15px_rgba(255,176,0,0.6)]"></div>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="font-bold text-white tracking-widest uppercase text-base mb-1">Talanta.AI Engine</span>
                    <span className="text-[10px] font-mono text-primary animate-pulse">Processing Context...</span>
                  </div>
                </div>
             </div>

             {/* Connection & Animation from Engine */}
             <div className="flex-1 flex items-center justify-center relative hidden md:flex overflow-hidden">
                <div className="absolute inset-y-0 w-full flex items-center justify-center opacity-30">
                   <div className="w-full h-0 border-t-2 border-dashed border-primary" />
                </div>
                {/* Moving Pulses */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] w-1/4 bg-gradient-to-r from-transparent via-primary to-transparent animate-moving-line animation-delay-500 shadow-[0_0_10px_rgba(255,176,0,0.8)]" />
             </div>

             {/* Right Destinations Cluster */}
             <div className="w-full md:w-56 glass-panel rounded-2xl border border-white/10 p-4 relative z-10 flex flex-col gap-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 text-center mb-2">Automated Actions</span>
                <div className="grid grid-cols-2 gap-3">
                  {outputs.map(o => (
                    <div key={o.name} className="flex flex-col items-center justify-center p-3 bg-white/5 rounded-xl border border-white/5 hover:border-white/20 transition-all group">
                       <o.icon size={18} className={`${o.color} mb-1.5 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all`} />
                       <span className="text-[9px] font-semibold text-gray-400 tracking-wider text-center">{o.name}</span>
                    </div>
                  ))}
                </div>
             </div>

          </div>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col items-center text-center mt-4">
        <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest mb-6">How it works</span>
        <h2 className="text-4xl md:text-5xl font-bold mb-16 tracking-tight">Give your agents context</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {/* Card 1 */}
          <div className="glass-panel rounded-3xl p-8 text-left hover-glow transition-all group flex flex-col gap-6">
            <div className="flex justify-between items-start">
               <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                 <UploadCloud size={20} strokeWidth={2.5}/>
               </div>
               <span className="text-4xl font-mono text-white/5 opacity-50 group-hover:text-primary/10 transition-colors pointer-events-none">01</span>
            </div>
            <div>
              <h3 className="font-bold text-lg text-white mb-2">Ingest Talent Data</h3>
              <p className="text-sm font-medium text-gray-400 leading-relaxed">
                Connect and sync instantly across all your data sources. Whether it's Resumes, LinkedIn profiles, or emails, securely vectorize your candidate knowledge.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="glass-panel rounded-3xl p-8 text-left hover-glow transition-all group flex flex-col gap-6">
            <div className="flex justify-between items-start">
               <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                 <Search size={20} strokeWidth={2.5}/>
               </div>
               <span className="text-4xl font-mono text-white/5 opacity-50 group-hover:text-primary/10 transition-colors pointer-events-none">02</span>
            </div>
            <div>
              <h3 className="font-bold text-lg text-white mb-2">Extract Key Skills & Snippets</h3>
              <p className="text-sm font-medium text-gray-400 leading-relaxed">
                Execute blazing fast semantic queries that pull exactly the context your LLMs need to score an applicant accurately without bias.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="glass-panel rounded-3xl p-8 text-left hover-glow transition-all group flex flex-col gap-6">
            <div className="flex justify-between items-start">
               <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                 <Briefcase size={20} strokeWidth={2.5}/>
               </div>
               <span className="text-4xl font-mono text-white/5 opacity-50 group-hover:text-primary/10 transition-colors pointer-events-none">03</span>
            </div>
            <div>
              <h3 className="font-bold text-lg text-white mb-2">Automate Pipelines</h3>
              <p className="text-sm font-medium text-gray-400 leading-relaxed">
                Plug the parsed context into our automated voicebot or push directly to your ATS using our robust Webhooks and API.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
