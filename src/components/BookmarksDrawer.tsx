import React from 'react';
import type { Article } from '../types';
import { X, Bookmark, Trash2, Clock, BookOpen } from 'lucide-react';

interface BookmarksDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarkedArticles: Article[];
  onOpenArticle: (article: Article) => void;
  onRemoveBookmark: (articleId: string) => void;
  onClearAllBookmarks: () => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  isOpen,
  onClose,
  bookmarkedArticles,
  onOpenArticle,
  onRemoveBookmark,
  onClearAllBookmarks
}) => {
  if (!isOpen) return null;

  const totalReadingMinutes = bookmarkedArticles.reduce(
    (acc, curr) => acc + (curr.readTimeMinutes || 5),
    0
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm transition-opacity">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[var(--bg-card)] border-l border-[#E5E7EB] p-6 shadow-2xl flex flex-col justify-between relative">
          
          {/* Drawer Header */}
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
              <div className="flex items-center space-x-2">
                <Bookmark className="w-5 h-5 text-[#200006] fill-current" />
                <h3 className="text-xl font-serif font-bold text-[#171615]">
                  Reading List ({bookmarkedArticles.length})
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 text-neutral-600 hover:text-black transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {bookmarkedArticles.length > 0 && (
              <div className="flex items-center justify-between py-2.5 px-3 my-3 bg-[#F3F4F6] rounded text-xs font-sans text-neutral-700">
                <span className="flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-[#6B7280]" />
                  <span>Est. Total Read Time: <strong>{totalReadingMinutes} mins</strong></span>
                </span>
                <button
                  onClick={onClearAllBookmarks}
                  className="text-neutral-500 hover:text-red-600 transition-colors text-[11px] underline cursor-pointer"
                >
                  Clear All
                </button>
              </div>
            )}
          </div>

          {/* Bookmarked Items List */}
          <div className="flex-1 overflow-y-auto my-4 space-y-3 divide-y divide-[#E5E7EB]">
            {bookmarkedArticles.length === 0 ? (
              <div className="py-16 text-center text-neutral-500">
                <BookOpen className="w-10 h-10 mx-auto text-[#9CA3AF] mb-3 opacity-50" />
                <p className="text-base font-serif font-bold text-[#171615] mb-1">
                  Your Reading List is Empty
                </p>
                <p className="text-xs font-sans max-w-xs mx-auto opacity-75">
                  Save deep-dive analyses, interviews, and market reports to read offline or during executive briefings.
                </p>
              </div>
            ) : (
              bookmarkedArticles.map((article) => (
                <div 
                  key={article.id}
                  className="pt-3 first:pt-0 group flex items-start justify-between gap-3"
                >
                  <div 
                    onClick={() => {
                      onOpenArticle(article);
                      onClose();
                    }}
                    className="flex-1 cursor-pointer"
                  >
                    <span className="text-[10px] font-sans uppercase tracking-wider text-[#6B7280] font-bold">
                      {article.category}
                    </span>
                    <h4 className="text-sm font-serif font-bold text-[#171615] group-hover:text-[#4B5563] transition-colors line-clamp-2 mt-0.5">
                      {article.title}
                    </h4>
                    <div className="flex items-center space-x-2 text-[11px] font-sans opacity-60 mt-1">
                      <span>{article.readTime}</span>
                      <span>•</span>
                      <span>{article.author.name}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onRemoveBookmark(article.id)}
                    className="p-1 text-neutral-400 hover:text-red-600 transition-colors cursor-pointer shrink-0 mt-1"
                    title="Remove from reading list"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer Note */}
          <div className="pt-4 border-t border-[#E5E7EB] text-[11px] font-sans text-center opacity-60">
            Saved items remain synced to your local executive session.
          </div>
        </div>
      </div>
    </div>
  );
};
