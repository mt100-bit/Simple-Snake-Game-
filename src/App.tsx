/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Terminal, Database, ShieldAlert, Cpu } from 'lucide-react';

export default function App() {
  return (
    <main className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-void-black text-white selection:bg-neon-magenta selection:text-white crt-flicker">
      {/* Visual Disruptions */}
      <div className="noise-overlay" />
      <div className="scanline" />
      
      {/* Background Grid Structure */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="h-full w-full" style={{ 
          backgroundImage: `linear-gradient(to right, #444 1px, transparent 1px), linear-gradient(to bottom, #444 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Navigation / System Status (Left) */}
        <aside className="lg:col-span-3 flex flex-col gap-6 order-2 lg:order-1">
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="border-l-4 border-neon-cyan p-4 bg-white/5 backdrop-blur-md"
          >
            <div className="flex items-center gap-2 text-neon-cyan mb-4">
              <Terminal className="w-4 h-4" />
              <span className="text-[10px] font-pixel tracking-tighter">SYS.ROOT.ACCESS</span>
            </div>
            <h1 className="text-4xl font-black italic uppercase tracking-tighter leading-[0.8] mb-4">
              <span className="glitch-text" data-text="NEURAL">NEURAL</span><br />
              <span className="text-neon-magenta">SNAKE</span>
            </h1>
            <p className="text-[11px] font-mono leading-relaxed text-white/50 border-t border-white/10 pt-4">
              // FRAGMENTED_LOG_012:<br />
              Neural interface synchronized. Data ingestion active. Avoid perimeter corruption at all costs.
            </p>
          </motion.div>

          {/* System Stats Block */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: Database, label: "BUFFER", val: "0.82ms" },
              { icon: Cpu, label: "CPU_LOAD", val: "94%" },
              { icon: ShieldAlert, label: "INTEGRITY", val: "STABLE" },
              { icon: Terminal, label: "KERNEL", val: "v4.2.0" }
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className="p-3 bg-white/5 border border-white/10 flex flex-col gap-1 group hover:border-neon-cyan transition-colors"
              >
                <stat.icon className="w-3 h-3 text-white/30 group-hover:text-neon-cyan" />
                <span className="text-[8px] font-pixel text-white/20">{stat.label}</span>
                <span className="text-[10px] font-mono font-bold text-white/80">{stat.val}</span>
              </motion.div>
            ))}
          </div>
        </aside>

        {/* Primary Simulation Stage (Center) */}
        <div className="lg:col-span-6 flex flex-col items-center gap-8 order-1 lg:order-2">
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative p-1 bg-gradient-to-br from-neon-cyan via-void-black to-neon-magenta shadow-[0_0_80px_rgba(0,242,255,0.15)] rounded-sm"
          >
            <div className="absolute -top-6 left-0 text-[10px] font-pixel text-neon-cyan animate-pulse">
              [ LIVE_FEED.DAT ]
            </div>
            <SnakeGame />
            <div className="absolute -bottom-6 right-0 text-[10px] font-pixel text-neon-magenta">
               0x44_CORRUPTION_DETECTED
            </div>
          </motion.div>
        </div>

        {/* Audio Decryption Unit (Right) */}
        <aside className="lg:col-span-3 flex flex-col gap-6 order-3 items-end lg:items-start w-full">
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="w-full"
          >
            <div className="mb-2 pl-4 border-l-2 border-neon-magenta flex justify-between items-center">
               <span className="text-[10px] font-pixel text-neon-magenta">AUDIO.CORE</span>
               <div className="flex gap-1">
                 {[1,2,3,4].map(i => <div key={i} className="w-1 h-3 bg-white/20" />)}
               </div>
            </div>
            <MusicPlayer />
          </motion.div>

          <div className="hidden lg:flex flex-col gap-4 w-full p-6 border border-dashed border-white/10 bg-white/[0.02]">
            <p className="text-[9px] font-mono text-white/30 leading-tight">
              ERROR: Visual buffer overflow in quadrant 7. Recalibrating reality matrix...
            </p>
            <div className="h-1 w-full bg-white/5 overflow-hidden">
               <motion.div 
                 animate={{ x: ['-100%', '100%'] }}
                 transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                 className="h-full w-20 bg-neon-cyan shadow-[0_0_10px_#00f2ff]" 
               />
            </div>
          </div>
        </aside>
      </div>

      {/* Extreme Decorative Elements */}
      <div className="fixed top-4 right-4 text-[8px] font-pixel text-white/10 rotate-90 origin-right pointer-events-none">
        01001110 01000101 01010101 01010010 01000001 01001100
      </div>
      <div className="fixed bottom-4 left-4 text-[8px] font-pixel text-white/10 pointer-events-none">
        CONSTRUCT_SYNTHESIS_INIT_DONE
      </div>
    </main>
  );
}

