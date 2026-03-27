import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Trophy, Gamepad2, Music as MusicIcon, Zap } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const handleScoreChange = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-pink/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-cyan/10 blur-[120px] rounded-full" />
      
      <header className="mb-8 text-center z-10">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center justify-center gap-3 mb-2"
        >
          <Zap className="text-neon-lime animate-pulse" size={32} />
          <h1 className="text-5xl md:text-6xl font-black italic tracking-tighter uppercase neon-text-cyan">
            Neon <span className="text-neon-pink">Snake</span>
          </h1>
        </motion.div>
        <p className="text-gray-500 font-mono text-sm tracking-widest uppercase">Arcade Protocol v2.0</p>
      </header>

      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start z-10">
        {/* Left Sidebar: Stats */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-800"
          >
            <div className="flex items-center gap-2 text-gray-400 mb-4 text-xs font-bold uppercase tracking-widest">
              <Gamepad2 size={16} />
              <span>Session Stats</span>
            </div>
            
            <div className="space-y-6">
              <div>
                <p className="text-gray-500 text-[10px] uppercase mb-1">Current Score</p>
                <div className="text-4xl font-mono font-bold neon-text-lime">
                  {score.toString().padStart(4, '0')}
                </div>
              </div>
              
              <div className="h-px bg-gray-800" />
              
              <div>
                <p className="text-gray-500 text-[10px] uppercase mb-1 flex items-center gap-1">
                  <Trophy size={10} /> High Score
                </p>
                <div className="text-2xl font-mono font-bold text-gray-300">
                  {highScore.toString().padStart(4, '0')}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-800 hidden lg:block"
          >
            <h4 className="text-xs font-bold text-gray-500 uppercase mb-4 tracking-widest">Instructions</h4>
            <ul className="text-xs text-gray-400 space-y-3 font-mono">
              <li className="flex gap-2">
                <span className="text-neon-cyan">01.</span>
                <span>Use ARROWS or WASD to navigate the snake.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-neon-cyan">02.</span>
                <span>Eat the pink nodes to grow and gain points.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-neon-cyan">03.</span>
                <span>Avoid crashing into yourself.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-neon-cyan">04.</span>
                <span>Vibe to the music while you play.</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Center: Game */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", damping: 20 }}
          >
            <SnakeGame onScoreChange={handleScoreChange} />
          </motion.div>
        </div>

        {/* Right Sidebar: Music */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <div className="flex items-center gap-2 text-gray-400 mb-4 text-xs font-bold uppercase tracking-widest px-2">
              <MusicIcon size={16} />
              <span>Audio Module</span>
            </div>
            <MusicPlayer />
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-neon-cyan/5 p-4 rounded-2xl border border-neon-cyan/20 hidden lg:block"
          >
            <p className="text-[10px] text-neon-cyan uppercase font-bold text-center">
              System Status: Operational
            </p>
          </motion.div>
        </div>
      </main>

      <footer className="mt-12 text-gray-600 text-[10px] uppercase tracking-[0.3em] font-mono z-10">
        &copy; 2026 Neon Protocol • Experimental Build
      </footer>
    </div>
  );
}
