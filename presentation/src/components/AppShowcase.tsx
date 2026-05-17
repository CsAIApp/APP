import { motion } from 'framer-motion';
import { Battery, Wifi, Signal, ChevronLeft, Heart, MessageCircle, Zap } from 'lucide-react';

const StatusBar = () => (
  <div className="flex justify-between items-center px-1 py-1 mb-4 text-[10px] text-white/50">
    <span className="font-semibold">9:41</span>
    <div className="flex items-center gap-1.5">
      <Signal size={12} />
      <Wifi size={12} />
      <Battery size={14} />
    </div>
  </div>
);

const AppShowcase = () => {
  return (
    <section className="relative w-full min-h-[120vh] flex flex-col items-center justify-center overflow-hidden py-32">
      <div className="text-center mb-32 z-40">
        <h2 className="text-5xl font-black mb-4">The TeamLink Experience</h2>
        <p className="text-gray-400 text-xl max-w-lg mx-auto">Built with premium mobile UI standards, ready to revolutionize project collaboration.</p>
      </div>

      <div className="relative w-full max-w-6xl h-[600px] flex justify-center items-center perspective-1000">
        
        {/* Phone 1: Intro */}
        <motion.div 
          initial={{ opacity: 0, x: -300, rotateY: 30, rotateZ: -10 }}
          whileInView={{ opacity: 1, x: -400, rotateY: 20, rotateZ: -8 }}
          viewport={{ once: true, margin: "-200px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute w-[300px] h-[620px] rounded-[48px] bg-[#111] p-[10px] shadow-2xl z-10"
          style={{ boxShadow: "-30px 30px 80px rgba(0,0,0,0.8), inset 0 0 0 2px rgba(255,255,255,0.1)", transformStyle: "preserve-3d" }}
        >
          <div className="w-full h-full bg-[#050A18] rounded-[38px] overflow-hidden relative border border-white/5">
            <StatusBar />
            <div className="p-6 flex flex-col justify-between h-[85%]">
              <p className="text-white text-lg font-light mt-12">Once upon a time...</p>
              <div className="space-y-4">
                  <div className="border border-orange-500/50 text-orange-500 p-4 rounded-2xl glow-orange text-center backdrop-blur-sm bg-orange-500/5">find a project idea</div>
                  <div className="border border-orange-500/50 text-orange-500 p-4 rounded-2xl glow-orange text-center backdrop-blur-sm bg-orange-500/5">find a project team</div>
              </div>
              <h2 className="text-gradient text-[2.5rem] font-black text-center mb-8 glow-text tracking-tighter">TeamLink</h2>
            </div>
          </div>
        </motion.div>

        {/* Phone 2: Feed */}
        <motion.div 
          initial={{ opacity: 0, x: -150, z: 50, rotateY: 15, rotateZ: -4 }}
          whileInView={{ opacity: 1, x: -200, z: 100, rotateY: 10, rotateZ: -4 }}
          viewport={{ once: true, margin: "-200px" }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="absolute w-[300px] h-[620px] rounded-[48px] bg-[#111] p-[10px] shadow-2xl z-20 mt-12"
          style={{ boxShadow: "-20px 20px 60px rgba(0,0,0,0.6), inset 0 0 0 2px rgba(255,255,255,0.1)", transformStyle: "preserve-3d" }}
        >
          <div className="w-full h-full bg-[#070b1a] rounded-[38px] overflow-hidden relative border border-white/5 p-4 flex flex-col">
            <StatusBar />
            <div className="flex justify-between items-center mb-6">
                <ChevronLeft size={24} className="text-white/60" />
                <h3 className="font-bold">Projects</h3>
                <div className="w-6"></div>
            </div>
            
            <div className="flex-1 space-y-4 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-b from-[#070b1a]/0 via-[#070b1a]/0 to-[#070b1a] z-10 pointer-events-none"></div>
              {[1,2,3].map((i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-5 rounded-2xl relative overflow-hidden backdrop-blur-md">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/20 blur-2xl rounded-full"></div>
                  <h4 className="font-bold text-lg mb-1">Project Neo {i}</h4>
                  <p className="text-xs text-gray-400 mb-4">AI & Machine Learning</p>
                  <div className="bg-red-500/10 text-red-500 text-[10px] px-3 py-1.5 rounded-full border border-red-500/30 inline-block glow-orange tracking-wide font-medium">TEAM MEMBER NEEDED</div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 bg-gradient-to-r from-orange-500 to-yellow-500 text-black font-bold py-4 rounded-2xl shadow-[0_4px_20px_rgba(249,115,22,0.4)] z-20 transition-transform active:scale-95">
              Explore Match
            </button>
          </div>
        </motion.div>

        {/* Phone 3: Profile (Center) */}
        <motion.div 
          initial={{ opacity: 0, y: 100, z: 150 }}
          whileInView={{ opacity: 1, y: 0, z: 200, rotateY: 0, rotateZ: 0 }}
          viewport={{ once: true, margin: "-200px" }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="absolute w-[320px] h-[640px] rounded-[48px] bg-[#222] p-[10px] shadow-2xl z-40 transform-gpu"
          style={{ boxShadow: "0 30px 80px rgba(0,0,0,0.8), inset 0 0 0 2px rgba(255,255,255,0.2)" }}
        >
          <div className="w-full h-full bg-[#050A18] rounded-[38px] overflow-hidden relative border border-white/10 p-4">
            <StatusBar />
            <div className="flex justify-between items-center mb-8">
                <ChevronLeft size={24} className="text-white/60" />
                <h3 className="font-bold">Profile</h3>
                <div className="w-6"></div>
            </div>

            <div className="flex flex-col items-center">
              <div className="relative w-28 h-28 mb-6 mt-4">
                  <div className="absolute inset-0 rounded-full border-[3px] border-orange-500/20 border-t-orange-500 animate-[spin_3s_linear_infinite] glow-orange"></div>
                  <img src={`https://i.pravatar.cc/150?u=a042581f4e29026024d`} className="w-full h-full object-cover rounded-full p-2" alt="Ahmet Yilmaz" />
              </div>
              <h3 className="text-2xl font-bold tracking-tight">Ahmet Yılmaz</h3>
              <p className="text-gray-400 mb-8 font-medium">Senior Full-Stack</p>

              <div className="w-full grid grid-cols-2 gap-3 px-2">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                    <p className="text-2xl font-bold text-orange-500">24</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Projects</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                    <p className="text-2xl font-bold text-yellow-500">4.9</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Rating</p>
                  </div>
              </div>

              <div className="w-full mt-8 px-2">
                <h4 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">Top Skills</h4>
                <div className="flex flex-wrap gap-2">
                    {['React', 'Node.js', 'PostgreSQL', 'AWS'].map(skill => (
                        <span key={skill} className="bg-orange-500/10 border border-orange-500/30 text-orange-400 px-4 py-2 rounded-full text-sm font-medium">{skill}</span>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Phone 4: Backend / Data */}
        <motion.div 
          initial={{ opacity: 0, x: 150, z: 50, rotateY: -15, rotateZ: 5 }}
          whileInView={{ opacity: 1, x: 200, z: 100, rotateY: -10, rotateZ: 4 }}
          viewport={{ once: true, margin: "-200px" }}
          transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
          className="absolute w-[300px] h-[620px] rounded-[48px] bg-[#111] p-[10px] shadow-2xl z-20 mt-16"
          style={{ boxShadow: "20px 20px 60px rgba(0,0,0,0.6), inset 0 0 0 2px rgba(255,255,255,0.1)", transformStyle: "preserve-3d" }}
        >
          <div className="w-full h-full bg-[#080d1e] rounded-[38px] overflow-hidden relative border border-white/5 p-4 flex flex-col">
            <StatusBar />
            <h3 className="font-bold text-lg mb-8 mt-2 text-center text-gray-300">Live Analytics</h3>
            <div className="bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-md">
              <p className="text-sm text-gray-400 mb-6">Team Fit Score</p>
              <div className="flex items-end justify-between h-40 border-b border-gray-800/50 pb-2 relative">
                  {/* Grid lines */}
                  <div className="absolute w-full h-full flex flex-col justify-between pointer-events-none">
                    {[1,2,3,4].map(i => <div key={i} className="w-full h-px bg-white/5"></div>)}
                  </div>
                  {[40, 70, 45, 90, 60, 100, 50].map((h, i) => (
                      <motion.div 
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.8 + (i * 0.1) }}
                        key={i} 
                        className="w-5 bg-gradient-to-t from-orange-500 to-yellow-500 rounded-t-md glow-orange relative z-10"
                      ></motion.div>
                  ))}
              </div>
              <div className="flex justify-between mt-3 text-[10px] text-gray-500 px-1">
                <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
              </div>
            </div>
            
            <div className="mt-6 space-y-3 px-1">
              {[1,2].map(i => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center glow-orange">
                    <Zap size={16} className="text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Matching Algorithm</p>
                    <p className="text-[10px] text-gray-400">Processing 500+ skills/sec</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Phone 5: Decorative / Extra */}
        <motion.div 
          initial={{ opacity: 0, x: 300, rotateY: -30, rotateZ: 10 }}
          whileInView={{ opacity: 1, x: 400, rotateY: -20, rotateZ: 8 }}
          viewport={{ once: true, margin: "-200px" }}
          transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
          className="absolute w-[300px] h-[620px] rounded-[48px] bg-[#111] p-[10px] shadow-2xl z-10 mt-8"
          style={{ boxShadow: "30px 30px 80px rgba(0,0,0,0.8), inset 0 0 0 2px rgba(255,255,255,0.1)", transformStyle: "preserve-3d" }}
        >
          <div className="w-full h-full bg-[#050A18] rounded-[38px] overflow-hidden relative border border-white/5 p-4 flex flex-col">
            <StatusBar />
            <div className="flex-1 flex flex-col items-center justify-center relative">
              <div className="w-40 h-40 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-full blur-[60px] opacity-30 absolute"></div>
              <div className="glass-panel p-8 flex flex-col items-center text-center relative z-10 w-full mb-12">
                <Heart className="text-red-500 mb-4 fill-red-500/20" size={48} />
                <h3 className="text-2xl font-bold mb-2">It's a Match!</h3>
                <p className="text-sm text-gray-400">You and Project Alpha have 95% skill compatibility.</p>
                <div className="w-full mt-6 bg-white/10 rounded-full h-2 overflow-hidden">
                  <div className="bg-gradient-to-r from-orange-500 to-yellow-500 w-[95%] h-full rounded-full"></div>
                </div>
              </div>
              <button className="w-full bg-[#111] border border-white/10 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2">
                <MessageCircle size={20} />
                Start Chat
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default AppShowcase;
