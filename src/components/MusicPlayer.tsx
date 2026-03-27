import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Horizon",
    artist: "SynthAI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "neon-cyan"
  },
  {
    id: 2,
    title: "Cyber Pulse",
    artist: "GlitchMind",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "neon-pink"
  },
  {
    id: 3,
    title: "Digital Rain",
    artist: "ByteBeats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "neon-lime"
  }
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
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

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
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

  return (
    <div className="w-full max-w-md bg-black/40 backdrop-blur-md p-6 rounded-2xl neon-border-pink border-opacity-30">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />
      
      <div className="flex items-center gap-4 mb-6">
        <div className={`w-16 h-16 rounded-lg flex items-center justify-center bg-gray-900 border border-${currentTrack.color} animate-pulse-neon`}>
          <Music className={`text-${currentTrack.color}`} size={32} />
        </div>
        <div className="flex-1 overflow-hidden">
          <h3 className={`text-2xl font-bold truncate neon-text-${currentTrack.color.split('-')[1]}`}>
            {currentTrack.title}
          </h3>
        </div>
      </div>

      <div className="relative w-full h-1 bg-gray-800 rounded-full mb-6 overflow-hidden">
        <div 
          className={`absolute top-0 left-0 h-full bg-neon-pink transition-all duration-100 ease-linear shadow-[0_0_8px_#ff00ff]`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-between">
        <button onClick={prevTrack} className="text-gray-400 hover:text-white transition-colors">
          <SkipBack size={24} />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.5)]"
        >
          {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} className="ml-1" fill="currentColor" />}
        </button>

        <button onClick={nextTrack} className="text-gray-400 hover:text-white transition-colors">
          <SkipForward size={24} />
        </button>
      </div>

      <div className="mt-6 flex items-center gap-2 text-gray-500 text-xs">
        <Volume2 size={14} />
        <div className="flex-1 h-1 bg-gray-800 rounded-full">
          <div className="w-2/3 h-full bg-gray-600 rounded-full" />
        </div>
      </div>
    </div>
  );
}
