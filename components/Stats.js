import { Zap, TrendingUp, DollarSign, Target } from 'lucide-react';

export default function Stats() {
  const stats = [
    { value: "<5min", label: "Screening Time", sub: "blazing fast cv parsing", icon: Zap, highlight: true },
    { value: "+60%", label: "Candidate Match", sub: "via semantic scoring", icon: TrendingUp },
    { value: "85%", label: "Time Savings", sub: "on manual hr tasks", icon: DollarSign },
    { value: "100%", label: "Unbiased", sub: "objective ai evaluation", icon: Target },
  ];

  return (
    <section className="py-20 px-8 relative z-10">
       <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 md:gap-8 justify-between text-center items-center divide-y md:divide-y-0 md:divide-x divide-white/10">
          {stats.map((s, i) => (
             <div key={i} className="flex-1 flex flex-col items-center pt-8 md:pt-0">
                <div className="w-10 h-10 mb-4 rounded-xl glass-panel flex items-center justify-center shadow-inner">
                   <s.icon size={18} className="text-gray-400" />
                </div>
                <h3 className={`text-4xl lg:text-5xl font-bold mb-2 tracking-tight ${s.highlight ? 'text-primary' : 'text-gray-200'}`}>
                   {s.value}
                </h3>
                <p className="text-sm font-semibold uppercase tracking-widest text-white mb-1">
                   {s.label}
                </p>
                <p className="text-xs text-gray-500 font-medium">
                   {s.sub}
                </p>
             </div>
          ))}
       </div>
    </section>
  );
}
