/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, VolumeX, Music } from 'lucide-react';
import { SONGS } from '../constants';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = SONGS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("DECRYPTION_ERROR:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % SONGS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + SONGS.length) % SONGS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current && isPlaying) {
        audioRef.current.play().catch(e => console.error("DECRYPTION_ERROR:", e));
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const val = (audio.currentTime / audio.duration) * 100;
      setProgress(isNaN(val) ? 0 : val);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', skipForward);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', skipForward);
    };
  }, []);

  return (
    <div className="w-full bg-void-black border-2 border-white/10 p-4 relative group overflow-hidden" id="music-player">
      <audio ref={audioRef} src={currentTrack.audioUrl} />
      
      <div className="flex flex-col gap-4">
        {/* Track Metadata Unit */}
        <div className="flex gap-4 items-start">
          <div className="relative shrink-0">
             <motion.div 
               key={currentTrack.id}
               className="w-16 h-16 bg-white/5 border border-white/20 p-1"
             >
               <img 
                 src={currentTrack.coverUrl} 
                 alt={currentTrack.title}
                 className="w-full h-full object-cover grayscale brightness-150 contrast-150"
                 referrerPolicy="no-referrer"
               />
             </motion.div>
             {isPlaying && (
               <div className="absolute -top-1 -left-1 w-3 h-3 bg-neon-cyan animate-ping" />
             )}
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-[7px] font-pixel text-white/30 mb-1">DECODING_TRACK</p>
            <h3 className="text-sm font-bold text-white truncate font-mono tracking-tighter uppercase mb-0.5">
              {currentTrack.title}
            </h3>
            <p className="text-[10px] text-neon-magenta font-mono uppercase tracking-[0.1em]">
              SOURCE: {currentTrack.artist}
            </p>
          </div>
        </div>

        {/* Binary Progress Field */}
        <div className="space-y-1">
          <div className="h-6 w-full bg-white/5 border border-white/10 relative overflow-hidden flex items-center">
             <motion.div 
               className="h-full bg-neon-magenta/20 border-r-2 border-neon-magenta"
               style={{ width: `${progress}%` }}
             />
             <div className="absolute inset-0 flex justify-around items-center opacity-10 pointer-events-none">
                {[...Array(10)].map((_, i) => <div key={i} className="h-full w-[1px] bg-white" />)}
             </div>
             <span className="absolute left-2 text-[8px] font-mono text-white/40">LEN_{currentTrack.duration}</span>
          </div>
        </div>

        {/* Logic Controls */}
        <div className="grid grid-cols-4 gap-2">
           <button 
             onClick={skipBack}
             className="p-3 border border-white/10 hover:bg-white/5 hover:text-neon-cyan transition-colors"
           >
              <SkipBack className="w-4 h-4 mx-auto" />
           </button>
           
           <button 
             onClick={togglePlay}
             className={`col-span-2 p-3 border-2 transition-all font-pixel text-[10px] ${
               isPlaying ? 'border-neon-magenta text-neon-magenta bg-neon-magenta/10' : 'border-neon-cyan text-neon-cyan bg-neon-cyan/10'
             }`}
           >
              <div className="flex items-center justify-center gap-2">
                {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {isPlaying ? 'PAUSE' : 'RUN'}
              </div>
           </button>

           <button 
             onClick={skipForward}
             className="p-3 border border-white/10 hover:bg-white/5 hover:text-neon-cyan transition-colors"
           >
              <SkipForward className="w-4 h-4 mx-auto" />
           </button>
        </div>

        {/* System Diagnostics Output */}
        <div className="flex justify-between items-end mt-2">
           <div className="flex flex-col gap-1">
              <div className="flex gap-1">
                 {[...Array(30)].map((_, i) => (
                   <div key={i} className={`w-[2px] h-3 ${isPlaying ? 'bg-neon-cyan' : 'bg-white/10'}`} style={{ opacity: Math.random() }} />
                 ))}
              </div>
              <span className="text-[6px] font-pixel text-white/20">LIVE_WAVEFORM_DECRYPTION</span>
           </div>
           <VolumeX className="w-3 h-3 text-white/20" />
        </div>
      </div>
    </div>
  );
};
