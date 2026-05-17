import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 backdrop-blur-md bg-[#050A18]/50 border-b border-white/5"
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-yellow-500 glow-orange flex items-center justify-center">
            <span className="text-black font-black text-xs">TL</span>
        </div>
        <span className="font-bold text-xl tracking-tight text-white">TeamLink</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
        <a href="#" className="hover:text-white transition-colors">Features</a>
        <a href="#" className="hover:text-white transition-colors">Showcase</a>
        <a href="#" className="hover:text-white transition-colors">Developers</a>
      </div>

      <button className="bg-white/10 hover:bg-white/20 text-white font-medium py-2 px-6 rounded-full border border-white/10 transition-colors">
        Get Early Access
      </button>
    </motion.nav>
  );
};

export default Navbar;
