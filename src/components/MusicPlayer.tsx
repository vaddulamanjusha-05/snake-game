import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Radio } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "CYBER_PULSE.WAV",
    artist: "AI_GEN_ALPHA",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "NEON_DRIFT.FLAC",
    artist: "AI_GEN_BETA",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "SYNTH_ECHO.OGG",
    artist: "AI_GEN_GAMMA",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div className="w-full font-digital">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-white font-bold text-3xl tracking-widest drop-shadow-[0_0_10px_#fff] flex items-center gap-2">
            <Radio size={24} className="text-cyan-400 animate-pulse drop-shadow-[0_0_10px_#0ff]" />
            {currentTrack.title}
          </h3>
          <p className="text-fuchsia-400 text-xl tracking-widest drop-shadow-[0_0_5px_#f0f]">&gt; SRC: {currentTrack.artist}</p>
        </div>
        <div className="flex space-x-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div 
              key={i} 
              className={`w-3 bg-cyan-400 shadow-[0_0_10px_#0ff] transition-all duration-75 ${isPlaying ? '' : 'h-2'}`}
              style={{ height: isPlaying ? `${Math.random() * 30 + 10}px` : '8px', animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-3 w-full bg-gray-900 border-2 border-cyan-900 mb-8 overflow-hidden relative">
        <div 
          className="h-full bg-cyan-400 shadow-[0_0_15px_#0ff] transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-center space-x-8 relative">
        <button 
          onClick={handlePrev}
          className="text-fuchsia-500 hover:text-white hover:drop-shadow-[0_0_15px_#fff] transition-all"
        >
          <SkipBack size={36} className="drop-shadow-[0_0_10px_#f0f]" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-20 h-20 flex items-center justify-center bg-black border-4 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black shadow-[0_0_20px_#0ff] hover:shadow-[0_0_30px_#0ff] transition-all"
        >
          {isPlaying ? <Pause size={40} className="fill-current drop-shadow-[0_0_5px_currentColor]" /> : <Play size={40} className="fill-current ml-2 drop-shadow-[0_0_5px_currentColor]" />}
        </button>
        
        <button 
          onClick={handleNext}
          className="text-fuchsia-500 hover:text-white hover:drop-shadow-[0_0_15px_#fff] transition-all"
        >
          <SkipForward size={36} className="drop-shadow-[0_0_10px_#f0f]" />
        </button>

        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="absolute right-0 text-cyan-700 hover:text-cyan-400 drop-shadow-[0_0_10px_currentColor] transition-colors"
        >
          {isMuted ? <VolumeX size={28} /> : <Volume2 size={28} />}
        </button>
      </div>
    </div>
  );
}
