/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, SkipBack, SkipForward, Volume2, Music, ListMusic } from "lucide-react";

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
  duration: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "NEON DREAMS",
    artist: "CYBER AI GEN-1",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/synth1/400/400",
    duration: "6:12",
  },
  {
    id: 2,
    title: "VIRTUAL HORIZON",
    artist: "NEURAL BEATS",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/synth2/400/400",
    duration: "7:05",
  },
  {
    id: 3,
    title: "STELLAR DRIFT",
    artist: "ORBITAL SYNTH",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/synth3/400/400",
    duration: "5:22",
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("0:00");
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
        setCurrentTime(formatTime(current));
      }
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="w-[380px] glass rounded-3xl p-6 flex flex-col gap-6 neon-border-pink relative group">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />

      <div className="flex justify-between items-center">
        <div className="p-2 glass rounded-lg">
          <Music className="w-4 h-4 text-pink-500" />
        </div>
        <div className="flex gap-2">
          <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">Audio Stream Active</span>
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_#39ff14]" />
        </div>
      </div>

      <div className="relative group/cover">
        <motion.div
          key={currentTrack.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="aspect-square relative rounded-2xl overflow-hidden shadow-2xl border border-white/10"
        >
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover/cover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/cover:opacity-100 transition-opacity" />
        </motion.div>
        
        {/* Animated visualizer */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-center gap-1 h-8">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                height: isPlaying ? [4, 20, 10, 24, 6] : 4,
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.05,
                ease: "easeInOut",
              }}
              className="w-1 bg-pink-500/80 rounded-full"
            />
          ))}
        </div>
      </div>

      <div className="text-center">
        <motion.h3 
          key={`title-${currentTrack.id}`}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-xl font-display text-white tracking-widest neon-text-pink mb-1 uppercase"
        >
          {currentTrack.title}
        </motion.h3>
        <p className="text-xs font-mono text-white/40 tracking-wider">
          {currentTrack.artist}
        </p>
      </div>

      <div className="space-y-4">
        <div className="relative w-full h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="absolute h-full bg-pink-500 shadow-[0_0_10px_#ff00ff]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-mono text-white/40">
          <span>{currentTime}</span>
          <span>{currentTrack.duration}</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-8">
        <button
          onClick={prevTrack}
          className="p-2 text-white/60 hover:text-white transition-colors active:scale-90"
        >
          <SkipBack className="w-6 h-6" />
        </button>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center shadow-[0_0_20px_#ff00ff55] hover:shadow-[0_0_30px_#ff00ff88] transition-all active:scale-90 group/play"
        >
          {isPlaying ? (
            <Pause className="w-8 h-8 fill-current" />
          ) : (
            <Play className="w-8 h-8 fill-current translate-x-1" />
          )}
        </button>
        <button
          onClick={nextTrack}
          className="p-2 text-white/60 hover:text-white transition-colors active:scale-90"
        >
          <SkipForward className="w-6 h-6" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 glass rounded-xl flex items-center justify-between group/vol">
          <Volume2 className="w-4 h-4 text-white/40 group-hover/vol:text-pink-400 transition-colors" />
          <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
            <div className="w-3/4 h-full bg-pink-500/50" />
          </div>
        </div>
        <div className="p-3 glass rounded-xl flex items-center justify-between group/list">
          <ListMusic className="w-4 h-4 text-white/40 group-hover/list:text-cyan-400 transition-colors" />
          <span className="text-[10px] font-mono text-white/40 uppercase">Queue: 3</span>
        </div>
      </div>
      
      {/* Visual noise background effect */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none rounded-3xl" />
    </div>
  );
}
