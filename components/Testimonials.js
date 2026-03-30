import { Search, Brain, CheckSquare, Settings2, Code2, Cpu, CheckCircle2, XCircle } from 'lucide-react';
import YellowGradient from './YellowGradient';

export default function Testimonials() {
  const gridFeatures = [
    {
      title: "Semantic Parsing",
      desc: "Instantly retrieve relevant data points across unstructured resumes, calls, and technical interviews.",
      icon: Search,
      active: true
    },
    {
      title: "ATS Sync Graph",
      desc: "Connect fragments of candidate experience seamlessly in a single platform avoiding data silos.",
      icon: Brain,
      active: false
    },
    {
      title: "Auto-Scoring Pipelines",
      desc: "Plug-and-play evaluation algorithms that just work natively for your tech recruiting use cases.",
      icon: Code2,
      active: false
    },
    {
      title: "Multi-modal Memory",
      desc: "Parse PDFs, LinkedIn profiles, Video transcripts, and Emails in one unified dashboard overview.",
      icon: Cpu,
      active: false
    },
    {
      title: "Dynamic JD Tuning",
      desc: "Adapt your screening automatically to specific company JD criteria without any ML engineering.",
      icon: Settings2,
      active: false
    },
    {
      title: "Bias-free Selection",
      desc: "Strictly hide details and compare core skills in highly efficient ways via objective AI.",
      icon: CheckSquare,
      active: false
    }
  ];

  return (
    <section className="py-24 px-8 relative z-10 w-full overflow-hidden">
      <YellowGradient />
      <div className="max-w-5xl mx-auto flex flex-col items-center">
         
         <h2 className="text-4xl md:text-5xl font-bold mb-16 tracking-tight text-center">
            <span className="text-primary">Talanta.AI</span> automates hiring entirely.
         </h2>

         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full mb-32 relative z-10">
            {gridFeatures.map((f, i) => (
              <div 
                key={i} 
                className={`p-6 rounded-3xl flex flex-col gap-4 transition-all ${
                  f.active 
                    ? 'border-2 border-primary/50 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary/15 to-transparent shadow-[0_0_30px_rgba(255,176,0,0.15)] shadow-primary/20 scale-[1.02]' 
                    : 'glass-panel hover-glow border-white/5 bg-white/[0.02]'
                }`}
              >
                 <div className="flex justify-between items-start">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center border shadow-inner ${
                      f.active ? 'bg-primary/20 border-primary/40 text-primary' : 'bg-white/5 border-white/10 text-gray-400'
                    }`}>
                       <f.icon size={18} strokeWidth={f.active ? 2.5 : 2} />
                    </div>
                    {f.active && <span className="px-2 py-1 bg-primary text-black text-[10px] font-bold tracking-widest uppercase rounded">Highlighted</span>}
                 </div>
                 <div>
                    <h3 className={`font-bold text-lg mb-2 ${f.active ? 'text-white' : 'text-gray-200'}`}>{f.title}</h3>
                    <p className="text-sm font-medium text-gray-400 leading-relaxed">
                      {f.desc}
                    </p>
                 </div>
              </div>
            ))}
         </div>

         {/* Beautiful Comparison Table rendering jaisa us image main tha */}
         <div className="w-full max-w-5xl mx-auto relative z-10">
            <div className="text-center mb-10">
                <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4 inline-block">Unfair Advantage</span>
                <h3 className="text-3xl font-bold text-white tracking-tight">Compare the experience</h3>
            </div>
            
            <div className="rounded-[2.5rem] border border-white/10 p-2 glass-panel bg-white/[0.01] shadow-2xl overflow-hidden relative">
              
              <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/20 blur-[100px] rounded-full pointer-events-none -z-10" />

              <div className="min-w-[700px] overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr>
                      <th className="p-6 text-sm font-semibold text-gray-400 uppercase tracking-widest w-2/5 border-b border-white/5">Capability Overview</th>
                      <th className="p-6 text-base font-black border-b border-primary/30 bg-primary/10 rounded-t-3xl text-primary text-center w-1/5 relative">
                        Talanta.AI
                        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
                      </th>
                      <th className="p-6 text-sm font-semibold text-gray-400 border-b border-white/5 text-center w-1/5">Generic ATS</th>
                      <th className="p-6 text-sm font-semibold text-gray-400 border-b border-white/5 text-center w-1/5">Manual Hiring</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: "Context aware Applicant tracking", t: true, r: false, v: true },
                      { name: "Instant semantic Resume parsing", t: true, r: false, v: false },
                      { name: "Automated Voicebot screening", t: true, r: false, v: false },
                      { name: "Objective zero-bias scoring", t: true, r: false, v: false },
                      { name: "Multi-modal AI pipeline indexing", t: true, r: true, v: false },
                    ].map((row, i, arr) => (
                      <tr key={i} className="group hover:bg-white/[0.02] transition-colors">
                        <td className={`p-6 text-base font-medium text-gray-300 ${i !== arr.length - 1 ? 'border-b border-white/5' : ''}`}>
                          {row.name}
                        </td>
                        <td className={`p-6 text-center bg-primary/[0.05] border-x border-primary/10 ${i !== arr.length - 1 ? 'border-b border-primary/10' : 'rounded-b-3xl'}`}>
                          {row.t ? (
                            <div className="flex justify-center">
                              <CheckCircle2 size={24} className="text-primary drop-shadow-[0_0_8px_rgba(255,176,0,0.8)]" />
                            </div>
                          ) : (
                            <div className="flex justify-center">
                              <XCircle size={20} className="text-gray-600" />
                            </div>
                          )}
                        </td>
                        <td className={`p-6 text-center ${i !== arr.length - 1 ? 'border-b border-white/5' : ''}`}>
                          {row.r ? (
                            <div className="flex justify-center"><CheckCircle2 size={20} className="text-gray-500" /></div>
                          ) : (
                            <div className="flex justify-center"><XCircle size={20} className="text-gray-600/50" /></div>
                          )}
                        </td>
                        <td className={`p-6 text-center ${i !== arr.length - 1 ? 'border-b border-white/5' : ''}`}>
                          {row.v ? (
                            <div className="flex justify-center"><CheckCircle2 size={20} className="text-gray-500" /></div>
                          ) : (
                            <div className="flex justify-center"><XCircle size={20} className="text-gray-600/50" /></div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
         </div>

      </div>
    </section>
  );
}
