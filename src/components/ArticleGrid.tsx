import React from 'react';
import { Clock, Bookmark, ArrowUpRight, Volume2, Sparkles } from 'lucide-react';
import type { Article } from '../types';

interface ArticleGridProps {
  articles: Article[];
  isLoading?: boolean;
  onOpenArticle: (article: Article) => void;
  onToggleBookmark: (articleId: string) => void;
  bookmarkedIds: Set<string>;
  onPlayAudio?: (article: Article) => void;
}

export const ArticleGrid: React.FC<ArticleGridProps> = ({
  articles,
  isLoading = false,
  onOpenArticle,
  onToggleBookmark,
  bookmarkedIds,
  onPlayAudio
}) => {
  if (isLoading) {
    return (
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className={`bg-[var(--bg-card)] border border-[#E5E7EB] rounded-sm p-5 sm:p-6 animate-pulse ${
                idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className={`bg-[#E5E7EB] rounded-sm mb-5 ${idx === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}`} />
              <div className="h-3 bg-[#F3F4F6] rounded w-28 mb-3" />
              <div className="h-7 bg-[#E5E7EB] rounded w-3/4 mb-3" />
              <div className="h-12 bg-[#F3F4F6] rounded w-full" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!articles || articles.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <Sparkles className="w-8 h-8 mx-auto text-[#9CA3AF] mb-3 opacity-60" />
        <h3 className="text-xl font-serif font-bold mb-2">No Editorial Pieces Found</h3>
        <p className="text-sm font-sans opacity-70 max-w-md mx-auto">
          We couldn't find any articles matching your current filter criteria. Try adjusting your category or format selection.
        </p>
      </div>
    );
  }

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
        {articles.map((article, idx) => {
          const isBookmarked = bookmarkedIds.has(article.id);
          const isHighlight = idx === 0 && articles.length > 2;

          return (
            <article
              key={article.id}
              className={`flex flex-col justify-between group bg-[var(--bg-card)] border border-[#E5E7EB] rounded-sm p-5 sm:p-6 transition-all duration-300 hover:border-[#9CA3AF] hover:shadow-md ${
                isHighlight ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                {/* Visual Image */}
                <div 
                  onClick={() => onOpenArticle(article)}
                  className={`overflow-hidden rounded-sm cursor-pointer mb-5 bg-[#E5E7EB] relative ${
                    isHighlight ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  {article.coverImage && (
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  )}
                  <div className="absolute top-3 left-3 flex items-center space-x-2">
                    <span className="bg-[#171615]/90 backdrop-blur-sm text-[#F9FAFB] text-[10px] font-sans uppercase tracking-[0.16em] px-2 py-1 rounded font-semibold">
                      {article.category}
                    </span>
                    <span className="bg-white/90 backdrop-blur-sm text-[#171615] text-[10px] font-sans uppercase tracking-wider px-2 py-1 rounded font-medium">
                      {article.format}
                    </span>
                  </div>
                </div>

                {/* Meta header */}
                <div className="flex items-center justify-between text-[11px] font-sans uppercase tracking-wider text-[#6B7280] mb-2">
                  <span className="font-semibold">{article.kicker}</span>
                  <div className="flex items-center space-x-2">
                    {article.audioDuration && (
                      <button
                        onClick={() => onPlayAudio && onPlayAudio(article)}
                        className="inline-flex items-center space-x-1 text-[#8E8D8A] hover:text-[#171615] transition-colors cursor-pointer"
                        title="Listen to audio brief"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{article.audioDuration}</span>
                      </button>
                    )}
                    <button
                      onClick={() => onToggleBookmark(article.id)}
                      className="text-neutral-500 hover:text-[#200006] transition-colors cursor-pointer"
                      title={isBookmarked ? 'Remove bookmark' : 'Bookmark story'}
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-[#200006] text-[#200006]' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Title */}
                <h3
                  onClick={() => onOpenArticle(article)}
                  className={`font-serif font-bold leading-tight group-hover:text-[#4B5563] transition-colors cursor-pointer mb-3 ${
                    isHighlight ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                  }`}
                >
                  {article.title}
                </h3>

                {/* Subtitle / Excerpt */}
                <p className="text-xs sm:text-sm font-sans opacity-80 line-clamp-3 leading-relaxed mb-4">
                  {article.excerpt}
                </p>

                {/* Tags */}
                {article.tags && article.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {article.tags.slice(0, 3).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-sans uppercase tracking-wider px-2 py-0.5 rounded bg-[#F3F4F6] opacity-85"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer Author & Actions */}
              <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-xs font-sans mt-2">
                <div className="flex items-center space-x-2.5">
                  {article.author.avatar && (
                    <img
                      src={article.author.avatar}
                      alt={article.author.name}
                      className="w-7 h-7 rounded-full object-cover grayscale contrast-125 border border-[#E5E7EB]"
                    />
                  )}
                  <div>
                    <div className="font-bold text-[#171615] leading-none mb-0.5">
                      {article.author.name}
                    </div>
                    <div className="text-[10px] opacity-65 flex items-center space-x-1">
                      <Clock className="w-2.5 h-2.5" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onOpenArticle(article)}
                  className="inline-flex items-center space-x-1 text-[11px] font-sans uppercase font-bold tracking-wider text-[#171615] hover:text-[#4B5563] transition-colors cursor-pointer"
                >
                  <span>Read</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
