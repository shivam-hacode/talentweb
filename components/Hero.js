import { Sparkles, ArrowRight, Play } from 'lucide-react';
import GridBackground from './GridBackground';

export default function Hero() {
  return (
    <section className="relative pt-40 pb-20 px-8 text-center grid-bg-container overflow-hidden">
      <GridBackground />
      <div className="glow-orb-top" />
      
      <div className="max-w-4xl mx-auto flex flex-col items-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-8 backdrop-blur-md">
          <Sparkles size={14} className="text-primary" />
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">New Update 2.0</span>
          <span className="w-1 h-1 bg-primary rounded-full mx-1"></span>
          <span className="text-xs text-gray-300">Semantic AI Parsing now live</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
          <span className="text-primary">The Intelligence Layer</span> <br />
          <span className="text-white">for Talent Acquisition</span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl leading-relaxed font-medium tracking-tight">
          The first AI-native hiring platform that gives your team powerful candidate memory, autonomous voice interviews, and unified access across all your talent pipelines.
        </p>
        
        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <a 
            href="http://localhost:5173" 
            className="flex items-center justify-center gap-2 bg-primary hover:bg-primaryHover text-black px-8 py-3.5 rounded-full font-bold text-base transition-all shadow-[0_0_20px_rgba(255,176,0,0.4)] hover:shadow-[0_0_30px_rgba(255,176,0,0.6)]"
          >
            Get started for free
          </a>
          <a 
            href="#demo" 
            className="flex items-center justify-center gap-2 bg-surface hover:bg-surfaceHover text-white px-8 py-3.5 rounded-full font-bold text-base border border-white/10 transition-all focus:ring-2 focus:ring-primary"
          >
            <Play size={18} fill="currentColor" /> Book a demo
          </a>
        </div>
        
        {/* Logos */}
        <div className="w-full pt-10 border-t border-white/5 flex flex-col items-center opacity-70">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-6">
            Trusted by innovative hiring teams across the globe
          </p>
          <div className="flex gap-10 flex-wrap justify-center items-center grayscale opacity-60">
             {/* Text-based Mock SVGs/Icons for trusted companies */}
             <div className="text-xl font-bold tracking-tighter">google</div>
             <div className="text-xl font-bold tracking-tighter">amazon</div>
             <div className="text-xl font-bold tracking-tighter">splunk</div>
             <div className="text-xl font-bold tracking-tighter">linear</div>
             <div className="text-xl font-bold tracking-tighter">vercel</div>
          </div>
        </div>
      </div>
    </section>
  );
}
