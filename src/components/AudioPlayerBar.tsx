import React, { useState, useEffect } from 'react';
import type { Article } from '../types';
import { Play, Pause, X, Volume2, VolumeX, Sparkles } from 'lucide-react';

interface AudioPlayerBarProps {
  article: Article | null;
  onClose: () => void;
  onOpenArticle: (article: Article) => void;
}

export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({
  article,
  onClose,
  onOpenArticle
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(15);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (!article) return;
    setIsPlaying(true);
    setProgress(0);
  }, [article]);

  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 0.5;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  if (!article) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 max-w-4xl mx-auto z-40 bg-[#171615] text-[#F9FAFB] p-3.5 sm:p-4 rounded-sm border border-[#33312E] shadow-2xl animate-fade-in flex flex-col sm:flex-row items-center justify-between gap-3">
      {/* Article Info */}
      <div 
        onClick={() => onOpenArticle(article)}
        className="flex items-center space-x-3 cursor-pointer overflow-hidden w-full sm:w-auto"
      >
        <div className="w-10 h-10 rounded-sm bg-[#2C2B29] shrink-0 overflow-hidden border border-[#3A3734]">
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="truncate">
          <div className="flex items-center space-x-1.5 text-[10px] font-sans uppercase tracking-widest text-[#D1D5DB]">
            <Sparkles className="w-2.5 h-2.5" />
            <span>Executive Audio Brief</span>
          </div>
          <h4 className="text-xs sm:text-sm font-serif font-bold truncate text-[#F9FAFB] hover:text-[#D1D5DB] transition-colors">
            {article.title}
          </h4>
          <span className="text-[10px] font-sans opacity-60">Narrated by {article.author.name}</span>
        </div>
      </div>

      {/* Playback Controls */}
      <div className="flex items-center space-x-4 w-full sm:w-auto justify-center">
        {/* Waveform graphic bars */}
        <div className="hidden md:flex items-center space-x-0.5 h-4">
          {[40, 70, 30, 90, 50, 80, 45, 65, 95, 30].map((h, i) => (
            <span
              key={i}
              className={`w-0.5 bg-[#D1D5DB] rounded-full transition-all duration-300 ${
                isPlaying ? 'animate-pulse' : 'opacity-40'
              }`}
              style={{ height: isPlaying ? `${h}%` : '20%' }}
            />
          ))}
        </div>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-9 h-9 rounded-full bg-[#E5E7EB] text-[#200006] flex items-center justify-center font-bold hover:bg-[#D1D5DB] transition-colors cursor-pointer shadow"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
        </button>

        {/* Progress Slider */}
        <div className="w-32 sm:w-44 flex items-center space-x-2">
          <div className="w-full bg-[#2C2B29] h-1 rounded-full overflow-hidden">
            <div 
              className="bg-[#D1D5DB] h-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-[10px] font-sans text-neutral-400 shrink-0">
            {article.audioDuration || '5:00'}
          </span>
        </div>

        {/* Mute Button */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        {/* Close Audio Player */}
        <button
          onClick={onClose}
          className="text-neutral-400 hover:text-white transition-colors cursor-pointer ml-1"
          aria-label="Close audio"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
