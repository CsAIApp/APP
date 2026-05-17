import { Globe, Mail, Share2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full border-t border-white/10 py-12 mt-32 z-40 relative backdrop-blur-md bg-[#050A18]/50">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center">
              <span className="text-black font-black text-[10px]">TL</span>
          </div>
          <span className="font-bold text-lg tracking-tight text-white">TeamLink</span>
        </div>
        <p className="text-gray-500 text-sm">© 2026 TeamLink. Designed with Ultra-Modern UI standards.</p>
        <div className="flex items-center gap-4 text-gray-400">
          <a href="#" className="hover:text-white transition-colors"><Globe size={20} /></a>
          <a href="#" className="hover:text-white transition-colors"><Mail size={20} /></a>
          <a href="#" className="hover:text-white transition-colors"><Share2 size={20} /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
