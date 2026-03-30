import GridBackground from "@/components/GridBackground";
import { ArrowRight, Book, Briefcase, Info, Key, Layers, Mail, Play, Shield, ShieldCheck, UserCircle, Settings, FileText } from "lucide-react";
import Link from "next/link";

export default function DynamicPage({ params }) {
  const { slug } = params;

  // Format slug to readable title
  const rawTitle = slug.replace(/-/g, " ");
  const title = rawTitle.charAt(0).toUpperCase() + rawTitle.slice(1);

  // Fallback map to generate highly tailored visual icons and subtitles based on routing slug
  const pageMeta = {
    careers: {
      sub: "Join the revolution in AI-native talent acquisition. We're hiring.",
      icon: Briefcase,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      sections: ["Open Roles", "Benefits", "Culture"]
    },
    product: {
      sub: "Explore the most advanced generative AI hiring layer ever built.",
      icon: Layers,
      color: "text-primary",
      bg: "bg-primary/10",
      sections: ["Core Intelligence", "Memory Layer", "Automation"]
    },
    features: {
      sub: "Deep dive into the autonomous capabilities powering modern recruiters.",
      icon: ShieldCheck,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      sections: ["Resume Parsing", "Voicebot Interviews", "ATS Scoring"]
    },
    pricing: {
      sub: "Transparent pricing designed for high-growth talent teams.",
      icon: Key,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      sections: ["Starter", "Professional", "Enterprise"]
    },
    about: {
      sub: "We are on a mission to completely eliminate hiring bottlenecks through autonomous agents.",
      icon: Info,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      sections: ["Our Story", "Team", "Mission"]
    },
    contact: {
      sub: "Get in touch with our team for enterprise plans and priority support.",
      icon: Mail,
      color: "text-pink-500",
      bg: "bg-pink-500/10",
      sections: ["Sales", "Support", "Press"]
    },
    "privacy-policy": {
      sub: "Your data security and compliance are built into our foundation.",
      icon: Shield,
      color: "text-gray-400",
      bg: "bg-gray-400/10",
      sections: ["Data Collection", "Usage", "Rights"]
    },
    docs: {
      sub: "Comprehensive documentation to integrate TalentAI with any ATS.",
      icon: Book,
      color: "text-cyan-500",
      bg: "bg-cyan-500/10",
      sections: ["Getting Started", "API Reference", "Webhooks"]
    }
  };

  const currentMeta = pageMeta[slug] || {
    sub: "Explore everything you need to know about the future of AI matching.",
    icon: FileText,
    color: "text-gray-300",
    bg: "bg-white/5",
    sections: ["Overview", "Details", "Support"]
  };

  const Icon = currentMeta.icon;

  return (
    <div className="min-h-screen relative grid-bg-container overflow-hidden pt-40 pb-20">
      <GridBackground />
      <div className="glow-orb-top" />
      
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] bg-primary/5 blur-[150px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-[-10%] w-[500px] h-[500px] bg-purple-500/5 blur-[150px] rounded-full pointer-events-none -z-10" />

      <main className="max-w-6xl mx-auto px-8 relative z-10 flex flex-col items-center">
        
        {/* Dynamic Header */}
        <div className="text-center max-w-3xl mb-24 animate-fade-in">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 ${currentMeta.bg} mb-8 backdrop-blur-md`}>
            <Icon size={16} className={currentMeta.color} />
            <span className={`text-xs font-bold uppercase tracking-widest ${currentMeta.color}`}>{title}</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight text-white drop-shadow-2xl">
            {title}
          </h1>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed font-medium tracking-tight">
            {currentMeta.sub}
          </p>
        </div>

        {/* Dynamic Content Columns */}
        <div className="w-full grid md:grid-cols-3 gap-6 mb-24 cursor-default">
          {currentMeta.sections.map((section, idx) => (
            <div 
              key={idx} 
              className="group glass-panel border border-white/5 p-8 rounded-3xl hover:border-primary/40 hover:bg-white/[0.04] transition-all duration-300 shadow-[0_0_0_rgba(255,176,0,0)] hover:shadow-[0_0_30px_rgba(255,176,0,0.15)] relative overflow-hidden"
              style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.15}s forwards`, opacity: 0 }}
            >
               <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                 <Icon size={100} />
               </div>
               <div className={`w-12 h-12 rounded-2xl ${currentMeta.bg} flex items-center justify-center mb-6 border border-white/10 group-hover:scale-110 transition-transform`}>
                 <Icon size={24} className={currentMeta.color} />
               </div>
               <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{section}</h3>
               <p className="text-gray-500 text-sm leading-relaxed mb-6 font-medium">
                 Discover how our autonomous systems handle {section.toLowerCase()} perfectly. Our scalable architecture allows unlimited throughput globally.
               </p>
               <div className="flex items-center gap-2 text-sm font-bold text-primary opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0">
                 Explore <ArrowRight size={14} />
               </div>
            </div>
          ))}
        </div>

        {/* Universal Call To Action inside pages */}
        <div className="w-full max-w-4xl p-10 md:p-14 rounded-3xl border border-primary/20 bg-primary/5 relative overflow-hidden text-center animate-fade-in" style={{ animationDelay: "0.5s", animationFillMode: 'both' }}>
           <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,176,0,0.15)_0%,_transparent_70%)] pointer-events-none" />
           <h2 className="text-3xl font-bold text-white mb-4 relative z-10 tracking-tight">Ready to transform your hiring?</h2>
           <p className="text-gray-400 mb-8 max-w-xl mx-auto relative z-10">Start today with unlimited candidate processing and a complimentary voice agent pilot program.</p>
           <a 
            href="http://localhost:5173" 
            className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primaryHover text-black px-8 py-3.5 rounded-full font-bold text-base transition-all shadow-[0_0_20px_rgba(255,176,0,0.4)] relative z-10"
           >
             Go to Dashboard
           </a>
        </div>

      </main>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
