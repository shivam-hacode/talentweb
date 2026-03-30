import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 glass-panel border-b border-white/5 py-4 px-8 flex justify-between items-center transition-all bg-background/80">
      <div className="flex items-center gap-12">
        <Link href="/" className="flex items-center gap-2">
          {/* Mock Logo */}
          <div className="w-6 h-6 bg-primary rounded shadow-[0_0_10px_rgba(255,176,0,0.5)]"></div>
          <span className="font-bold text-xl tracking-tight text-white">TalentAI</span>
        </Link>
        <div className="hidden md:flex gap-6 text-sm font-medium text-gray-400">
          <Link href="/product" className="hover:text-white transition-colors">Product</Link>
          <Link href="/features" className="hover:text-white transition-colors">Features</Link>
          <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
          <Link href="/about" className="hover:text-white transition-colors">About</Link>
        </div>
      </div>
      <div className="flex items-center gap-4 text-sm font-medium">
        <a href="http://localhost:5173" className="text-gray-300 hover:text-white transition-colors">Log In</a>
        <a 
          href="http://localhost:5173" 
          className="flex items-center gap-1 bg-primary hover:bg-primaryHover text-black px-5 py-2 rounded-full font-bold transition-all shadow-[0_0_15px_rgba(255,176,0,0.3)]"
        >
          Get started <ArrowRight size={16} strokeWidth={3} />
        </a>
      </div>
    </nav>
  );
}
