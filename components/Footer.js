import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-background pt-20 pb-10">
      <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row justify-between mb-20 gap-12">
        <div className="flex flex-col gap-4 max-w-sm">
           <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-primary rounded shadow-[0_0_10px_rgba(255,176,0,0.5)]"></div>
              <span className="font-bold text-lg tracking-tight text-white">TalentAI</span>
           </div>
           <p className="text-gray-500 text-sm font-medium leading-relaxed mt-2">
             The intelligent context layer that unifies and structures all talent interactions for the generative AI era.
           </p>
           <div className="flex gap-4 mt-4">
              <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:text-white hover:border-white transition-colors cursor-pointer text-xs">X</div>
              <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:text-white hover:border-white transition-colors cursor-pointer text-xs">in</div>
              <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:text-white hover:border-white transition-colors cursor-pointer text-xs">gh</div>
           </div>
        </div>

        <div className="flex flex-wrap gap-12 md:gap-24 text-sm">
          <div className="flex flex-col gap-4">
            <h4 className="font-bold uppercase tracking-widest text-[10px] text-gray-500 mb-2">Product</h4>
            <Link href="/features" className="text-gray-400 hover:text-white transition-colors font-medium">Features</Link>
            <Link href="/integrations" className="text-gray-400 hover:text-white transition-colors font-medium">Integrations</Link>
            <Link href="/pricing" className="text-gray-400 hover:text-white transition-colors font-medium">Pricing</Link>
            <Link href="/changelog" className="text-gray-400 hover:text-white transition-colors font-medium">Changelog</Link>
            <Link href="/docs" className="text-gray-400 hover:text-white transition-colors font-medium">Docs</Link>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-bold uppercase tracking-widest text-[10px] text-gray-500 mb-2">Company</h4>
            <Link href="/about" className="text-gray-400 hover:text-white transition-colors font-medium">About Us</Link>
            <Link href="/careers" className="text-gray-400 hover:text-white transition-colors font-medium">Careers</Link>
            <Link href="/blog" className="text-gray-400 hover:text-white transition-colors font-medium">Blog</Link>
            <Link href="/contact" className="text-gray-400 hover:text-white transition-colors font-medium">Contact</Link>
            <Link href="/partners" className="text-gray-400 hover:text-white transition-colors font-medium">Partners</Link>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-bold uppercase tracking-widest text-[10px] text-gray-500 mb-2">Legal</h4>
            <Link href="/privacy-policy" className="text-gray-400 hover:text-white transition-colors font-medium">Privacy Policy</Link>
            <Link href="/terms-of-service" className="text-gray-400 hover:text-white transition-colors font-medium">Terms of Service</Link>
            <Link href="/data-processing" className="text-gray-400 hover:text-white transition-colors font-medium">Data Processing</Link>
            <Link href="/cookie-policy" className="text-gray-400 hover:text-white transition-colors font-medium">Cookie Policy</Link>
          </div>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-8 border-t border-white/5 pt-8 flex justify-between items-center text-xs font-semibold text-gray-600">
        <span>© 2026 TalentAI Inc. All rights reserved.</span>
        <div className="flex gap-4">
           <span>Status: All systems operational</span>
           <span className="w-2 h-2 rounded-full bg-emerald-500 self-center animate-pulse" />
        </div>
      </div>
    </footer>
  );
}
