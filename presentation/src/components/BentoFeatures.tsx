import { motion } from 'framer-motion';
import { Layers, Database, Navigation, Users } from 'lucide-react';

const features = [
  {
    icon: <Database className="text-orange-500" size={32} />,
    title: "Cinematic Data Flow UI",
    description: "Experience your backend metrics visualized beautifully with glowing bar charts and real-time updates."
  },
  {
    icon: <Users className="text-orange-500" size={32} />,
    title: "Dynamic Team Building Interface",
    description: "Search, filter, and connect with top talent matching your project's technology stack perfectly."
  },
  {
    icon: <Layers className="text-yellow-500" size={32} />,
    title: "Premium Backend Visualization",
    description: "Advanced glassmorphism layers and 3D perspective components bring your raw data to life."
  },
  {
    icon: <Navigation className="text-yellow-500" size={32} />,
    title: "Ultra-Fast Navigation",
    description: "Optimized performance ensuring seamless, fluid transitions between user profiles and project feeds."
  }
];

const BentoFeatures = () => {
  return (
    <section className="w-full max-w-6xl mx-auto py-12">
      <div className="text-center mb-16">
        <h3 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Core Features</h3>
        <p className="text-gray-400 text-lg">Everything you need, wrapped in an ultra-modern package.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="glass-panel p-10 flex flex-col gap-6 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500"
          >
            {/* Glow effect behind icon */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl group-hover:bg-orange-500/20 transition-colors"></div>
            
            <div className="w-16 h-16 rounded-2xl bg-[#050A18] flex items-center justify-center border border-white/10 glow-orange">
              {feature.icon}
            </div>
            
            <h4 className="text-2xl font-bold text-white tracking-wide">{feature.title}</h4>
            <p className="text-gray-400 text-lg leading-relaxed">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BentoFeatures;
