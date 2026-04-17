/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SnakeGame from "./components/SnakeGame";
import MusicPlayer from "./components/MusicPlayer";
import { motion } from "motion/react";
import { Cpu, Zap, Activity } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen selection:bg-pink-500/30">
      {/* Background Grid/Effect */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <header className="fixed top-0 left-0 right-0 h-20 glass border-b border-white/5 z-50 px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-cyan-500 rounded-lg flex items-center justify-center rotate-12 neon-border-pink">
            <Zap className="text-white w-6 h-6 fill-current" />
          </div>
          <div>
            <h1 className="text-2xl font-display uppercase tracking-widest text-white neon-text-cyan leading-none">
              NEON ARCADE
            </h1>
            <p className="text-[10px] font-mono text-white/40 uppercase tracking-tighter mt-1">
              Neural Network Terminal v.4.0.0
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-pink-500" />
            <span className="text-[10px] font-mono text-white/60 uppercase">CPU: 42%</span>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span className="text-[10px] font-mono text-white/60 uppercase">MEM: 1.2GB</span>
          </div>
          <div className="h-8 w-[1px] bg-white/10" />
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-white/40">GUEST-SESSION</span>
            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 animate-pulse" />
          </div>
        </div>
      </header>

      <main className="pt-32 pb-12 px-6 lg:px-12 flex flex-col xl:flex-row items-center justify-center gap-12 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-shrink-0"
        >
          <MusicPlayer />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-grow flex justify-center"
        >
          <SnakeGame />
        </motion.div>

        {/* Info Column (Only on very wide screens) */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden xl:flex flex-col gap-6 w-64"
        >
          <div className="glass p-6 rounded-2xl border-l-4 border-l-pink-500">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-pink-400 mb-2">Controls</h4>
            <ul className="text-xs space-y-2 text-white/60 font-mono">
              <li>• ARROW KEYS: MOVE</li>
              <li>• SPACE: PAUSE</li>
              <li>• CTRL+R: REBOOT</li>
            </ul>
          </div>
          
          <div className="glass p-6 rounded-2xl border-l-4 border-l-cyan-400">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 mb-2">System Logs</h4>
            <div className="text-[9px] space-y-1 text-white/40 font-mono leading-tight">
              <p>[00:04:12] INITIALIZING...</p>
              <p>[00:04:13] LOADING MUSICAL ASSETS</p>
              <p>[00:04:14] CALIBRATING SNAKE HELIX</p>
              <p className="text-cyan-400/60">[SYSTEM OK]</p>
            </div>
          </div>

          <div className="p-4 bg-gradient-to-r from-pink-500/20 to-cyan-500/20 rounded-2xl border border-white/5">
            <p className="text-[10px] text-center text-white/50 font-mono italic">
              "Experience the convergence of algorithm and rhythm."
            </p>
          </div>
        </motion.div>
      </main>

      {/* Mobile controls hint */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 glass px-6 py-2 rounded-full border border-pink-500/30 text-[10px] font-mono tracking-widest text-pink-400 animate-bounce">
        DESKTOP OPTIMIZED EXPERIENCE
      </div>

      <footer className="mt-12 mb-8 text-center text-white/20 font-mono text-[10px] uppercase tracking-widest">
        &copy; 2026 NEON VIRTUAL ARCADE // ALL RIGHTS RESERVED
      </footer>
    </div>
  );
}

