import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center pt-24 pb-12 w-full max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass-pill mb-8"
      >
        <Sparkles size={16} className="text-orange-500" />
        <span>V2.0 Now Live - Dynamic Team Building</span>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="title-massive"
      >
        PROJECT TEAM<br />
        FINDING APP
      </motion.h1>

      <motion.h2 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-gradient text-[4rem] md:text-[6rem] font-black mb-12 tracking-tighter"
      >
        TeamLink
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="max-w-2xl text-xl text-gray-400 mb-12 leading-relaxed"
      >
        Find your next big project idea, assemble an elite team, and manage your entire backend flow in one cinematic, ultra-modern UI.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <button className="btn-primary group">
          Explore Live Demo
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;
