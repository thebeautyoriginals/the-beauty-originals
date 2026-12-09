import React, { useState, useEffect, useRef } from 'react';
import type { Article, FounderProfile } from '../types';
import { Search, X, ArrowUpRight, Sparkles, User, FileText } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  articles: Article[];
  founders: FounderProfile[];
  onOpenArticle: (article: Article) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  articles,
  founders,
  onOpenArticle
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  const matchedArticles = query
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(trimmed) ||
          a.subtitle.toLowerCase().includes(trimmed) ||
          a.excerpt.toLowerCase().includes(trimmed) ||
          a.category.toLowerCase().includes(trimmed) ||
          a.tags.some((t) => t.toLowerCase().includes(trimmed)) ||
          a.author.name.toLowerCase().includes(trimmed)
      )
    : [];

  const matchedFounders = query
    ? founders.filter(
        (f) =>
          f.name.toLowerCase().includes(trimmed) ||
          f.brandName.toLowerCase().includes(trimmed) ||
          f.shortBio.toLowerCase().includes(trimmed) ||
          f.category.toLowerCase().includes(trimmed)
      )
    : [];

  const quickTags = [
    'Longevity',
    'Bio-Fermentation',
    'Neurocosmetics',
    'M&A Intelligence',
    'Exosomes',
    'Zero-Water',
    'Aurelia Vasquez'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/75 backdrop-blur-md transition-opacity">
      <div className="bg-[var(--bg-card)] max-w-2xl w-full rounded-sm border border-[#E5E7EB] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-[#E5E7EB] flex items-center space-x-3 bg-[var(--bg-card)]">
          <Search className="w-5 h-5 text-[#6B7280]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search intelligence, founders, biotech patents, market trends..."
            className="w-full bg-transparent text-sm sm:text-base font-sans outline-none placeholder:text-neutral-400 text-[#171615]"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-neutral-400 hover:text-neutral-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 text-xs font-sans uppercase tracking-wider bg-[#F3F4F6] text-neutral-700 rounded hover:bg-[#E5E7EB] cursor-pointer"
          >
            Esc
          </button>
        </div>

        {/* Quick Topic Chips */}
        {!query && (
          <div className="p-5 border-b border-[#E5E7EB] bg-[var(--bg-primary)]">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#6B7280] font-bold block mb-2">
              Trending Topics & Key Queries:
            </span>
            <div className="flex flex-wrap gap-2">
              {quickTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="text-xs font-sans px-3 py-1 bg-[var(--bg-card)] border border-[#E5E7EB] rounded-full hover:border-[#9CA3AF] transition-colors cursor-pointer text-neutral-800"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {query && matchedArticles.length === 0 && matchedFounders.length === 0 && (
            <div className="py-12 text-center text-neutral-500">
              <Sparkles className="w-8 h-8 mx-auto text-[#9CA3AF] mb-2 opacity-50" />
              <p className="text-sm font-serif font-bold text-[#171615]">No intelligence matching "{query}"</p>
              <p className="text-xs font-sans mt-1">Try querying general keywords like "Biotech", "Founders", or "Trends".</p>
            </div>
          )}

          {/* Matched Founders */}
          {matchedFounders.length > 0 && (
            <div>
              <div className="text-[11px] font-sans uppercase tracking-wider text-[#6B7280] font-bold mb-3 flex items-center">
                <User className="w-3.5 h-3.5 mr-1" />
                Founders & Visionaries ({matchedFounders.length})
              </div>
              <div className="space-y-2">
                {matchedFounders.map((f) => (
                  <div
                    key={f.id}
                    className="p-3 bg-[var(--bg-primary)] rounded border border-[#E5E7EB] flex items-center justify-between"
                  >
                    <div>
                      <h4 className="text-sm font-serif font-bold text-[#171615]">
                        {f.name} — <span className="font-normal text-xs opacity-75">{f.brandName}</span>
                      </h4>
                      <p className="text-[11px] font-sans opacity-70">{f.role} · {f.valuationOrRevenue}</p>
                    </div>
                    <span className="text-[10px] font-sans uppercase tracking-wider px-2 py-0.5 bg-[#171615] text-[#F9FAFB] rounded">
                      {f.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matched Articles */}
          {matchedArticles.length > 0 && (
            <div>
              <div className="text-[11px] font-sans uppercase tracking-wider text-[#6B7280] font-bold mb-3 flex items-center">
                <FileText className="w-3.5 h-3.5 mr-1" />
                Editorial Articles & Reports ({matchedArticles.length})
              </div>
              <div className="space-y-3">
                {matchedArticles.map((a) => (
                  <div
                    key={a.id}
                    onClick={() => {
                      onOpenArticle(a);
                      onClose();
                    }}
                    className="p-3.5 bg-[var(--bg-primary)] rounded border border-[#E5E7EB] hover:border-[#9CA3AF] transition-colors cursor-pointer group flex items-start justify-between gap-3"
                  >
                    <div>
                      <div className="text-[10px] font-sans uppercase tracking-wider text-[#6B7280] font-semibold">
                        {a.category} · {a.readTime}
                      </div>
                      <h4 className="text-sm font-serif font-bold text-[#171615] group-hover:text-[#4B5563] transition-colors line-clamp-1 mt-0.5">
                        {a.title}
                      </h4>
                      <p className="text-xs font-sans opacity-75 line-clamp-2 mt-1">
                        {a.excerpt}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#171615] shrink-0 mt-1" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-[#E5E7EB] bg-[var(--bg-primary)] text-center text-[11px] font-sans opacity-60">
          Press <kbd className="px-1.5 py-0.5 bg-white border border-neutral-300 rounded text-[10px]">Esc</kbd> to exit search
        </div>
      </div>
    </div>
  );
};
