"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X, Settings2, ShieldCheck, Check } from "lucide-react";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true, // Always true
    analytics: true,
    marketing: false
  });

  useEffect(() => {
    // Show banner after a slight delay for better UX
    const timer = setTimeout(() => {
      const consent = localStorage.getItem("talanta-cookie-consent");
      if (!consent) {
        setIsVisible(true);
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const acceptAll = () => {
    const allPrefs = { necessary: true, analytics: true, marketing: true };
    setPreferences(allPrefs);
    localStorage.setItem("talanta-cookie-consent", JSON.stringify(allPrefs));
    setIsVisible(false);
  };

  const saveConsent = () => {
    localStorage.setItem("talanta-cookie-consent", JSON.stringify(preferences));
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[100] w-[calc(100vw-3rem)] md:w-auto max-w-sm"
        >
          {showPreferences ? (
            // Preferences View
            <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden bg-[#0A0A0A]/95 backdrop-blur-2xl">
              <div className="absolute top-0 right-0 p-6 pointer-events-none opacity-5">
                <Settings2 size={100} />
              </div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-white text-lg flex items-center gap-2">
                  <Settings2 size={18} className="text-primary" /> Preferences
                </h3>
                <button onClick={() => setShowPreferences(false)} className="text-gray-500 hover:text-white transition-colors">
                  <X size={20} />
                </button>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                  <div>
                    <div className="text-sm font-bold text-white mb-0.5">Strictly Necessary</div>
                    <div className="text-xs text-gray-500">Core system functionality.</div>
                  </div>
                  <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center">
                    <Check size={10} className="text-black" />
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors"
                     onClick={() => setPreferences(p => ({ ...p, analytics: !p.analytics }))}>
                  <div>
                     <div className="text-sm font-bold text-white mb-0.5">Analytics</div>
                     <div className="text-xs text-gray-500">Help us improve the engine.</div>
                  </div>
                  <div className={`w-10 h-6 rounded-full transition-all flex items-center p-1 ${preferences.analytics ? 'bg-primary' : 'bg-gray-700'}`}>
                     <div className={`w-4 h-4 rounded-full bg-white transition-all ${preferences.analytics ? 'translate-x-4' : 'translate-x-0'}`} />
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors"
                     onClick={() => setPreferences(p => ({ ...p, marketing: !p.marketing }))}>
                  <div>
                     <div className="text-sm font-bold text-white mb-0.5">Targeting</div>
                     <div className="text-xs text-gray-500">Tailored AI-recruitment ads.</div>
                  </div>
                  <div className={`w-10 h-6 rounded-full transition-all flex items-center p-1 ${preferences.marketing ? 'bg-primary' : 'bg-gray-700'}`}>
                     <div className={`w-4 h-4 rounded-full bg-white transition-all ${preferences.marketing ? 'translate-x-4' : 'translate-x-0'}`} />
                  </div>
                </div>
              </div>

              <button 
                onClick={saveConsent}
                className="w-full py-3 bg-white hover:bg-gray-200 text-black rounded-xl font-bold text-sm transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)]"
              >
                Save My Preferences
              </button>
            </div>
          ) : (
            // Default View
            <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] relative overflow-hidden bg-[#0A0A0A]/90 backdrop-blur-2xl group">
              
              {/* Animated Glow behind banner */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/20 blur-[80px] rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              
              <div className="relative z-10 flex gap-4 items-start">
                <div className="min-w-[40px] h-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shadow-[0_0_15px_rgba(255,176,0,0.2)]">
                  <Cookie size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1.5 text-base tracking-tight flex items-center gap-2">
                    Data Consent <ShieldCheck size={14} className="text-emerald-500" />
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed mb-6 font-medium">
                    We use strictly necessary cookies to run our autonomous engines, and analytics cookies to optimize performance. 
                  </p>
                  
                  <div className="flex flex-col gap-3">
                    <button 
                      onClick={acceptAll}
                      className="w-full py-2.5 bg-primary hover:bg-primaryHover text-black rounded-xl font-bold text-sm transition-all shadow-[0_0_20px_rgba(255,176,0,0.3)] relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-white/20 translate-y-full hover:translate-y-0 transition-transform duration-300" />
                      <span className="relative z-10">Accept All Intelligence</span>
                    </button>
                    <div className="flex items-center gap-4 justify-between">
                      <button 
                         onClick={() => setShowPreferences(true)}
                         className="text-xs font-bold text-gray-500 hover:text-white transition-colors uppercase tracking-widest"
                      >
                         Preferences
                      </button>
                      <button 
                         onClick={saveConsent} // Uses default (only necessary)
                         className="text-xs font-bold text-gray-500 hover:text-white transition-colors"
                      >
                         Reject Optional
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
