import React from 'react';
import { Clock, Bookmark, ArrowUpRight, Volume2, Sparkles } from 'lucide-react';
import type { Article } from '../types';

interface HeroCoverStoryProps {
  coverStory: Article;
  secondaryLeads: Article[];
  onOpenArticle: (article: Article) => void;
  onToggleBookmark: (articleId: string) => void;
  bookmarkedIds: Set<string>;
  onPlayAudio?: (article: Article) => void;
}

export const HeroCoverStory: React.FC<HeroCoverStoryProps> = ({
  coverStory,
  secondaryLeads,
  onOpenArticle,
  onToggleBookmark,
  bookmarkedIds,
  onPlayAudio
}) => {
  if (!coverStory) return null;

  const isCoverBookmarked = bookmarkedIds.has(coverStory.id);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12 border-b border-[#E5E7EB]">
      {/* Editorial Volume Header */}
      <div className="flex items-center justify-between border-b-2 border-[#171615] pb-3 mb-8">
        <div className="flex items-center space-x-3">
          <span className="bg-[#171615] text-[#F9FAFB] text-[10px] sm:text-xs font-sans uppercase font-bold tracking-[0.2em] px-2.5 py-1">
            The Cover Story
          </span>
          <span className="text-xs font-sans uppercase tracking-widest text-[#6B7280] font-semibold hidden sm:inline">
            Vol. IV · Deep Intelligence
          </span>
        </div>
        <div className="text-[11px] font-sans tracking-widest uppercase opacity-70">
          Curated by The Editorial Board
        </div>
      </div>

      {/* Main Cover Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left / Main Editorial Feature (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between group">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center text-[11px] sm:text-xs font-sans font-bold uppercase tracking-[0.2em] text-[#6B7280]">
                <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                {coverStory.kicker}
              </span>
              <div className="flex items-center space-x-2">
                {coverStory.audioDuration && (
                  <button
                    onClick={() => onPlayAudio && onPlayAudio(coverStory)}
                    className="inline-flex items-center space-x-1 text-[11px] font-sans uppercase tracking-wider text-[#6B7280] hover:text-[#171615] transition-colors px-2 py-1 rounded bg-[#F3F4F6] cursor-pointer"
                    title="Listen to Executive Brief"
                  >
                    <Volume2 className="w-3 h-3" />
                    <span>{coverStory.audioDuration}</span>
                  </button>
                )}
                <button
                  onClick={() => onToggleBookmark(coverStory.id)}
                  className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                    isCoverBookmarked
                      ? 'text-[#E5E7EB] bg-[#200006]'
                      : 'opacity-60 hover:opacity-100 hover:text-[#6B7280]'
                  }`}
                  aria-label="Bookmark story"
                >
                  <Bookmark className={`w-4 h-4 ${isCoverBookmarked ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Main Headline - Playfair Display */}
            <h2 
              onClick={() => onOpenArticle(coverStory)}
              className="text-2xl sm:text-4xl md:text-5xl font-serif font-bold tracking-tight leading-[1.12] hover:text-[#4B5563] transition-colors cursor-pointer mb-4"
            >
              {coverStory.title}
            </h2>

            {/* Subtitle / Excerpt - Inter */}
            {(coverStory.subtitle || coverStory.excerpt) && (
              <p className="text-sm sm:text-base font-sans leading-relaxed opacity-85 font-normal mb-6">
                {coverStory.subtitle || coverStory.excerpt}
              </p>
            )}

            {/* Key Intelligence Metrics Pill Group */}
            {coverStory.metrics && (
              <div className="grid grid-cols-3 gap-3 p-4 bg-[#F3F4F6] border border-[#E5E7EB] rounded-sm mb-6">
                {coverStory.metrics.map((m, idx) => (
                  <div key={idx} className="border-r last:border-r-0 border-[#E5E7EB] pr-2">
                    <div className="text-base sm:text-xl font-serif font-bold text-[#171615]">
                      {m.stat}
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-sans uppercase tracking-wider opacity-70 leading-tight">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Author & Action Bar */}
          <div className="pt-6 border-t border-[#E5E7EB] flex items-center justify-between mt-4">
            <div className="flex items-center space-x-3">
              {coverStory.author.avatar && (
                <img
                  src={coverStory.author.avatar}
                  alt={coverStory.author.name}
                  className="w-10 h-10 rounded-full object-cover grayscale contrast-125 border border-[#E5E7EB]"
                />
              )}
              <div>
                <div className="text-xs font-sans font-bold tracking-wider uppercase text-[#171615]">
                  {coverStory.author.name}
                </div>
                {(coverStory.author.role || coverStory.author.location) && (
                  <div className="text-[11px] font-sans opacity-70">
                    {[coverStory.author.role, coverStory.author.location].filter(Boolean).join(' · ')}
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => onOpenArticle(coverStory)}
              className="inline-flex items-center space-x-2 text-xs font-sans uppercase font-bold tracking-[0.16em] bg-[#200006] text-[#F9FAFB] px-4 py-2.5 rounded-sm hover:bg-[#440719] transition-colors cursor-pointer group/btn"
            >
              <span>Read Deep Dive</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Right / Cover Visual & Editorial Framer (5 cols) */}
        <div className="lg:col-span-5 flex flex-col">
          <div 
            onClick={() => onOpenArticle(coverStory)}
            className="relative overflow-hidden aspect-[4/5] rounded-sm cursor-pointer group bg-[#E5E7EB]"
          >
            {coverStory.coverImage && (
              <img
                src={coverStory.coverImage}
                alt={coverStory.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
            
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="text-[10px] font-sans uppercase tracking-[0.2em] bg-black/60 backdrop-blur-sm px-2 py-1 rounded inline-block mb-1">
                {coverStory.readTime} · {coverStory.publishedAt}
              </span>
              {coverStory.coverImageCaption && (
                <p className="text-[11px] font-sans opacity-80 leading-snug line-clamp-2">
                  {coverStory.coverImageCaption}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Lead Duo (Under Cover Story) */}
      {secondaryLeads && secondaryLeads.length > 0 && (
        <div className="mt-12 pt-8 border-t border-[#E5E7EB] grid grid-cols-1 md:grid-cols-2 gap-8">
          {secondaryLeads.map((article) => {
            const isBookmarked = bookmarkedIds.has(article.id);
            return (
              <div 
                key={article.id} 
                className="flex flex-col sm:flex-row gap-5 p-5 bg-[var(--bg-card)] border border-[#E5E7EB] rounded-sm hover:border-[#9CA3AF] transition-all group"
              >
                <div 
                  onClick={() => onOpenArticle(article)}
                  className="sm:w-2/5 aspect-[4/3] sm:aspect-square overflow-hidden rounded-sm cursor-pointer shrink-0 bg-[#E5E7EB]"
                >
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-between sm:w-3/5">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-sans uppercase tracking-wider text-[#6B7280] mb-1.5">
                      <span className="font-semibold">{article.kicker}</span>
                      <button
                        onClick={() => onToggleBookmark(article.id)}
                        className="opacity-50 hover:opacity-100 hover:text-[#200006] transition-opacity cursor-pointer"
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current text-[#200006]' : ''}`} />
                      </button>
                    </div>
                    <h3 
                      onClick={() => onOpenArticle(article)}
                      className="text-lg sm:text-xl font-serif font-bold leading-snug hover:text-[#4B5563] transition-colors cursor-pointer mb-2"
                    >
                      {article.title}
                    </h3>
                    <p className="text-xs font-sans opacity-75 line-clamp-2 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#E5E7EB] text-[11px] font-sans opacity-70">
                    <span>{article.author.name}</span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{article.readTime}</span>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
