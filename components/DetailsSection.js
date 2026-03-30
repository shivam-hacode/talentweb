import { CheckCircle2, Mic, Bot, Zap, LineChart, Layers, Users } from 'lucide-react';
import YellowGradient from './YellowGradient';

export default function DetailsSection() {
  const detailBlocks = [
    {
      title: "Intelligent Candidate Memory",
      description: "Our agent remembers every interaction with a candidate across emails, phone calls, and technical interviews. When you need to drill down into a candidate's background, just ask your agent.",
      icon: Users,
      features: ["Vector-based semantic search", "Cross-platform data unification", "Timeline of candidate interactions"],
      reverse: false
    },
    {
      title: "Autonomous Voicebot Screening",
      description: "Stop spending hours on initial qualification calls. Our voicebot conducts conversational, human-like interviews to assess cultural fit, basic technical knowledge, and availability.",
      icon: Mic,
      features: ["Low-latency voice interactions", "Dynamic follow-up questions", "Auto-summarized call transcripts"],
      reverse: true
    }
  ];

  return (
    <section className="py-32 px-8 relative z-10 w-full overflow-hidden">
      <YellowGradient />
      
      <div className="max-w-6xl mx-auto flex flex-col items-center">
         
         <div className="text-center mb-24 max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">
               Deep technical parsing, <br/>
               <span className="text-primary text-opacity-90">simplified for human recruiters.</span>
            </h2>
            <p className="text-gray-400 text-lg">
               We abstract away the complexity of LLMs, vector databases, and integrations. 
               You just get a beautifully organized dashboard of the world's best talent.
            </p>
         </div>

         <div className="flex flex-col gap-32 w-full">
            {detailBlocks.map((block, idx) => {
              const Icon = block.icon;
              return (
              <div key={idx} className={`flex flex-col md:flex-row items-center justify-between gap-16 ${block.reverse ? 'md:flex-row-reverse' : ''}`}>
                 
                 {/* Text Content */}
                 <div className="w-full md:w-1/2 flex flex-col gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shadow-inner">
                       <Icon size={28} />
                    </div>
                    <h3 className="text-3xl font-bold text-white tracking-tight">{block.title}</h3>
                    <p className="text-gray-400 leading-relaxed text-lg">
                       {block.description}
                    </p>
                    <div className="flex flex-col gap-3 mt-4">
                       {block.features.map((feature, fIdx) => (
                         <div key={fIdx} className="flex items-center gap-3">
                            <CheckCircle2 size={18} className="text-primary drop-shadow-[0_0_8px_rgba(255,176,0,0.6)]" />
                            <span className="text-gray-300 font-medium">{feature}</span>
                         </div>
                       ))}
                    </div>
                 </div>

                 {/* Visual Mockup/Illustration */}
                 <div className="w-full md:w-1/2 relative">
                    <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full pointer-events-none -z-10" />
                    <div className="glass-panel border-white/10 rounded-[2rem] p-2 hover-glow transition-all">
                       <div className="bg-[#0A0A0A] rounded-[1.8rem] border border-white/5 overflow-hidden shadow-2xl relative">
                          {/* Mac window dots */}
                          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                             <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                             <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                             <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                          </div>
                          {/* Inner Content Mockup */}
                          <div className="p-6 h-64 flex flex-col gap-4">
                             <div className="w-3/4 h-6 rounded-md bg-white/5 animate-pulse" />
                             <div className="w-1/2 h-4 rounded-md bg-white/5 animate-pulse" />
                             <div className="mt-auto flex gap-3">
                                <div className="flex-1 h-32 rounded-xl bg-gradient-to-t from-primary/20 to-transparent border border-primary/20" />
                                <div className="flex-[2] h-32 rounded-xl bg-white/5 border border-white/5" />
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>

              </div>
              );
            })}
         </div>

      </div>
    </section>
  );
}
