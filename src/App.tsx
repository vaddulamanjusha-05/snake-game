import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Music, Terminal } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-cyan-400 font-digital selection:bg-fuchsia-500/50 overflow-hidden relative flex flex-col screen-tear">
      {/* CRT Effects */}
      <div className="absolute inset-0 bg-noise z-50" />
      <div className="scanline z-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.8)_100%)] pointer-events-none z-30" />
      
      {/* Header */}
      <header className="relative z-20 p-6 flex items-center justify-center gap-6 border-b-4 border-fuchsia-500 bg-[#050505]/90 shadow-[0_0_30px_rgba(217,70,239,0.5)]">
        <Terminal className="text-cyan-400 drop-shadow-[0_0_15px_#0ff] animate-pulse" size={48} />
        <h1 
          className="text-5xl md:text-7xl font-glitch tracking-widest text-white drop-shadow-[0_0_20px_#f0f] glitch"
          data-text="SYS.OP // SNAKE_PROTOCOL"
        >
          SYS.OP // SNAKE_PROTOCOL
        </h1>
        <Music className="text-fuchsia-400 drop-shadow-[0_0_15px_#f0f] animate-pulse" size={48} />
      </header>

      {/* Main Content */}
      <main className="relative z-20 flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 p-6 lg:p-12">
        
        {/* Game Section */}
        <div className="flex-1 flex justify-center lg:justify-end w-full">
          <SnakeGame />
        </div>

        {/* Divider for Desktop */}
        <div className="hidden lg:block w-2 h-96 bg-gradient-to-b from-cyan-500 via-fuchsia-500 to-cyan-500 shadow-[0_0_20px_#0ff]" />

        {/* Music Player Section */}
        <div className="flex-1 flex justify-center lg:justify-start w-full">
          <div className="w-full max-w-md flex flex-col gap-8">
            <div className="bg-[#050505] border-4 border-cyan-500 p-8 shadow-[0_0_30px_rgba(0,255,255,0.4)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-fuchsia-500 shadow-[0_0_15px_#f0f]" />
              <h2 className="text-4xl font-digital text-fuchsia-400 mb-2 flex items-center gap-4 drop-shadow-[0_0_10px_#f0f]">
                <Music size={32} className="text-cyan-400 drop-shadow-[0_0_15px_#0ff]" />
                AUDIO_SUBSYSTEM
              </h2>
              <p className="text-cyan-500 text-xl mb-8 uppercase tracking-widest drop-shadow-[0_0_5px_#0ff]">
                &gt; INITIATING SYNTH_WAVES...
              </p>
              <MusicPlayer />
            </div>
            
            {/* Decorative Element */}
            <div className="hidden md:flex items-center justify-between px-6 py-4 bg-black border-2 border-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.3)]">
              <div className="flex gap-3">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="w-3 h-8 bg-cyan-500 shadow-[0_0_10px_#0ff] animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                ))}
              </div>
              <span className="text-fuchsia-400 font-digital text-2xl drop-shadow-[0_0_10px_#f0f] animate-pulse">UPLINK_ESTABLISHED</span>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
