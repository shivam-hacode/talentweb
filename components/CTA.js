import { Sparkles, Play, CheckCircle2 } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-32 px-8 flex justify-center w-full relative z-10 grid-bg-container">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 to-transparent blur-[100px] pointer-events-none" />

      <div className="w-full max-w-4xl border border-primary/20 rounded-[2.5rem] p-1 glass-panel relative shadow-[0_40px_100px_rgba(255,176,0,0.15)] overflow-hidden">
        {/* Glow beam */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-80" />
        
        <div className="bg-surface/90 backdrop-blur-3xl rounded-[2.25rem] pt-20 pb-16 px-6 sm:px-16 flex flex-col items-center text-center relative">
          
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-8 border border-primary/30 shadow-[0_0_15px_rgba(255,176,0,0.5)]">
             <Sparkles size={32} strokeWidth={2.5}/>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
             <span className="text-white">The intelligent platform</span> <br/>
             <span className="text-primary">that hires on autopilot.</span>
          </h2>
          
          <p className="text-gray-400 mb-10 max-w-xl mx-auto font-medium text-lg tracking-tight">
            Stop losing 30 hours a week screening resumes. Let Talanta do the heavy lifting from sourcing to first interviews.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <a
              href="http://localhost:5173"
              className="inline-flex justify-center items-center bg-primary hover:bg-primaryHover px-8 py-3.5 rounded-full font-bold transition-all text-black shadow-[0_0_20px_rgba(255,176,0,0.3)] hover:shadow-[0_0_30px_rgba(255,176,0,0.5)]"
            >
              Get started for free
            </a>
            <a 
              href="#demo" 
              className="inline-flex items-center justify-center gap-2 bg-black hover:bg-white/5 text-white px-8 py-3.5 rounded-full font-bold text-base border border-white/10 transition-all focus:ring-2 focus:ring-primary"
            >
              <Play size={18} fill="currentColor" /> Book a demo
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold uppercase tracking-widest text-[#4ade80]">
             <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-[#4ade80]"/> SOC 2 Type II Compliant</span>
             <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-[#4ade80]"/> Seamless Integrations</span>
             <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-[#4ade80]"/> Fully GDPR Ready</span>
          </div>

        </div>
      </div>
    </section>
  );
}
