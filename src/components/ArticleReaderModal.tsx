import React, { useState, useEffect, useRef } from 'react';
import type { Article } from '../types';
import { 
  X, 
  Bookmark, 
  Share2, 
  Clock, 
  Volume2, 
  Quote, 
  Check, 
  ArrowLeft, 
  Type, 
  Sparkles 
} from 'lucide-react';

interface ArticleReaderModalProps {
  article: Article | null;
  onClose: () => void;
  onToggleBookmark: (articleId: string) => void;
  isBookmarked: boolean;
  onOpenArticle: (article: Article) => void;
  relatedArticles: Article[];
  onPlayAudio?: (article: Article) => void;
}

export const ArticleReaderModal: React.FC<ArticleReaderModalProps> = ({
  article,
  onClose,
  onToggleBookmark,
  isBookmarked,
  onOpenArticle,
  relatedArticles,
  onPlayAudio
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [fontSizeLevel, setFontSizeLevel] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [copied, setCopied] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current) return;
      const { scrollTop, scrollHeight, clientHeight } = contentRef.current;
      const progress = (scrollTop / (scrollHeight - clientHeight)) * 100;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    const node = contentRef.current;
    if (node) {
      node.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (node) node.removeEventListener('scroll', handleScroll);
    };
  }, [article]);

  if (!article) return null;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const getFontSizeClass = () => {
    switch (fontSizeLevel) {
      case 'large':
        return 'text-lg leading-relaxed';
      case 'xlarge':
        return 'text-xl leading-loose';
      default:
        return 'text-base leading-relaxed';
    }
  };

  const dropcapIndex =
    article.firstParagraphIndex !== undefined
      ? article.firstParagraphIndex
      : article.content.findIndex(
          (block) =>
            !/^(•|\d+\.)\s/.test(block.trim()) && !/^[“"]/.test(block.trim())
        );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md transition-all">
      {/* Top Fixed Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-black/20 z-50">
        <div 
          className="h-full bg-[#200006] transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Reader Container */}
      <div 
        ref={contentRef}
        className="w-full h-full max-w-4xl bg-[var(--bg-card)] overflow-y-auto shadow-2xl relative flex flex-col justify-between"
      >
        {/* Sticky Reader Header / Controls */}
        <div className="sticky top-0 z-40 bg-[var(--bg-card)]/95 backdrop-blur-md border-b border-[#E5E7EB] px-6 py-4 flex items-center justify-between">
          <button
            onClick={onClose}
            className="inline-flex items-center space-x-2 text-xs font-sans uppercase tracking-wider font-semibold text-[#171615] hover:text-[#4B5563] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Publication</span>
          </button>

          {/* Reader Toolset: Font size, Audio, Bookmark, Share */}
          <div className="flex items-center space-x-3">
            {/* Font Size Adjuster */}
            <div className="flex items-center space-x-1 bg-[#F3F4F6] px-2 py-1 rounded text-xs">
              <Type className="w-3.5 h-3.5 text-[#6B7280] mr-1" />
              <button
                onClick={() => setFontSizeLevel('normal')}
                className={`px-1.5 py-0.5 rounded cursor-pointer ${fontSizeLevel === 'normal' ? 'font-bold text-[#171615] bg-white' : 'opacity-60'}`}
                title="Normal Font Size"
              >
                A
              </button>
              <button
                onClick={() => setFontSizeLevel('large')}
                className={`px-1.5 py-0.5 rounded cursor-pointer ${fontSizeLevel === 'large' ? 'font-bold text-[#171615] bg-white' : 'opacity-60'}`}
                title="Large Font Size"
              >
                A+
              </button>
              <button
                onClick={() => setFontSizeLevel('xlarge')}
                className={`px-1.5 py-0.5 rounded cursor-pointer ${fontSizeLevel === 'xlarge' ? 'font-bold text-[#171615] bg-white' : 'opacity-60'}`}
                title="Extra Large Font Size"
              >
                A++
              </button>
            </div>

            {/* Audio Toggle */}
            {article.audioDuration && (
              <button
                onClick={() => onPlayAudio && onPlayAudio(article)}
                className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#200006] text-[#F9FAFB] text-xs font-sans uppercase tracking-wider hover:bg-[#440719] transition-colors cursor-pointer"
                title="Listen to Executive Brief"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Audio ({article.audioDuration})</span>
              </button>
            )}

            {/* Bookmark Button */}
            <button
              onClick={() => onToggleBookmark(article.id)}
              className={`p-2 rounded-full border border-[#E5E7EB] transition-colors cursor-pointer ${
                isBookmarked ? 'bg-[#200006] text-[#E5E7EB]' : 'hover:border-[#9CA3AF] text-neutral-600'
              }`}
              title={isBookmarked ? 'Saved to Reading List' : 'Save story'}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="p-2 rounded-full border border-[#E5E7EB] hover:border-[#9CA3AF] text-neutral-600 transition-colors cursor-pointer relative"
              title="Copy Story Link"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 text-neutral-600 hover:text-black transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Article Body Content */}
        <div className="px-6 sm:px-12 md:px-16 py-10 max-w-3xl mx-auto">
          {/* Category & Metadata */}
          <div className="flex items-center space-x-3 text-xs font-sans uppercase tracking-[0.2em] text-[#6B7280] font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{article.kicker}</span>
            <span className="opacity-40">•</span>
            <span className="text-neutral-500 font-normal">{article.publishedAt}</span>
          </div>

          {/* Main Headline - Playfair Display */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black tracking-tight leading-[1.15] text-[#171615] mb-6">
            {article.title}
          </h1>

          {/* Subtitle / Decker */}
          {article.subtitle && (
            <p className="text-lg sm:text-xl font-sans opacity-85 leading-relaxed font-normal mb-8 pb-6 border-b border-[#E5E7EB]">
              {article.subtitle}
            </p>
          )}

          {/* Author Byline */}
          <div className="flex items-center justify-between pb-8 mb-8 border-b border-[#E5E7EB]">
            <div className="flex items-center space-x-4">
              {article.author.avatar && (
                <img
                  src={article.author.avatar}
                  alt={article.author.name}
                  className="w-12 h-12 rounded-full object-cover grayscale contrast-125 border border-[#E5E7EB]"
                />
              )}
              <div>
                <div className="text-sm font-sans font-bold uppercase tracking-wider text-[#171615]">
                  {article.author.name}
                </div>
                {(article.author.role || article.author.location) && (
                  <div className="text-xs font-sans opacity-70">
                    {[article.author.role, article.author.location].filter(Boolean).join(' · ')}
                  </div>
                )}
              </div>
            </div>

            <div className="text-right text-xs font-sans opacity-70 flex items-center space-x-1.5">
              <Clock className="w-4 h-4 text-[#6B7280]" />
              <span>{article.readTime}</span>
            </div>
          </div>

          {/* Featured Visual */}
          {article.coverImage && (
            <div className="mb-10">
              <div className="aspect-[16/10] overflow-hidden rounded-sm bg-[#E5E7EB] border border-[#E5E7EB]">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {article.coverImageCaption && (
                <p className="mt-2 text-xs font-sans opacity-70 italic text-center">
                  {article.coverImageCaption}
                </p>
              )}
            </div>
          )}

          {/* Key Executive Takeaways Box */}
          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <div className="p-6 bg-[#F3F4F6] border-l-4 border-[#9CA3AF] rounded-r-sm mb-10">
              <h4 className="text-xs font-sans uppercase font-bold tracking-widest text-[#171615] mb-3 flex items-center">
                <Sparkles className="w-3.5 h-3.5 mr-1.5 text-[#6B7280]" />
                Executive Intelligence Takeaways
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm font-sans opacity-90">
                {article.keyTakeaways.map((takeaway, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="text-[#6B7280] font-bold">0{idx + 1}.</span>
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Main Story Paragraphs */}
          <div className={`font-sans text-[#171615] space-y-6 ${getFontSizeClass()}`}>
            {article.content.map((paragraph, pIdx) => {
              const isDropcap = pIdx === dropcapIndex;
              return (
                <p 
                  key={pIdx} 
                  className={isDropcap ? 'dropcap font-normal' : 'font-normal opacity-90'}
                >
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Editorial Pull Quote */}
          {article.pullQuote && (
            <div className="my-10 py-8 px-6 sm:px-10 bg-[#171615] text-[#F9FAFB] rounded-sm text-center relative overflow-hidden">
              <Quote className="w-8 h-8 text-[#D1D5DB] mx-auto mb-3 opacity-60" />
              <blockquote className="text-xl sm:text-2xl font-serif italic mb-4 leading-relaxed">
                "{article.pullQuote.text}"
              </blockquote>
              {article.pullQuote.attribution && (
                <cite className="text-xs font-sans uppercase tracking-widest text-[#D1D5DB] font-bold block not-italic">
                  — {article.pullQuote.attribution}
                </cite>
              )}
            </div>
          )}

          {/* Tags */}
          <div className="pt-8 mt-10 border-t border-[#E5E7EB] flex flex-wrap items-center gap-2">
            <span className="text-xs font-sans uppercase tracking-wider text-[#6B7280] font-bold mr-2">
              Tags:
            </span>
            {article.tags.map((tag, tIdx) => (
              <span
                key={tIdx}
                className="text-xs font-sans px-3 py-1 rounded-full bg-[#F3F4F6] text-[#171615] font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Related Intelligence Stories */}
          {relatedArticles && relatedArticles.length > 0 && (
            <div className="mt-14 pt-10 border-t-2 border-[#171615]">
              <h3 className="text-xl font-serif font-bold mb-6">
                Related Intelligence & Case Files
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedArticles.slice(0, 2).map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => {
                      onOpenArticle(rel);
                      if (contentRef.current) contentRef.current.scrollTop = 0;
                    }}
                    className="p-4 bg-[var(--bg-primary)] border border-[#E5E7EB] rounded-sm hover:border-[#9CA3AF] transition-all cursor-pointer group"
                  >
                    <div className="text-[10px] font-sans uppercase tracking-wider text-[#6B7280] font-bold mb-1">
                      {rel.category}
                    </div>
                    <h4 className="text-base font-serif font-bold text-[#171615] group-hover:text-[#4B5563] transition-colors mb-2">
                      {rel.title}
                    </h4>
                    <p className="text-xs font-sans opacity-70 line-clamp-2">
                      {rel.excerpt}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Footer / Copyright */}
        <div className="border-t border-[#E5E7EB] py-6 px-6 text-center text-xs font-sans opacity-60">
          © 2026 The Beauty Originals Editorial Group. All rights reserved. Reproduction in whole or part strictly prohibited.
        </div>
      </div>
    </div>
  );
};
