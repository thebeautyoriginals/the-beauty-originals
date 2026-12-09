import { useState, useEffect, useMemo } from 'react';
import type { Category, ContentFormat, Article, ThemeMode } from './types';
import { 
  EDITORIAL_ARTICLES, 
  FOUNDER_SPOTLIGHTS, 
  INDUSTRY_TRENDS 
} from './data/mockEditorialData';

import { Navbar } from './components/Navbar';
import { HeroCoverStory } from './components/HeroCoverStory';
import { CategoryFilter } from './components/CategoryFilter';
import { ArticleGrid } from './components/ArticleGrid';
import { FounderSpotlight } from './components/FounderSpotlight';
import { MarketPulse } from './components/MarketPulse';
import { NewsletterSection } from './components/NewsletterSection';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { SearchModal } from './components/SearchModal';
import { PitchDeskModal } from './components/PitchDeskModal';
import { AdvertiseModal } from './components/AdvertiseModal';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { Footer } from './components/Footer';

export function App() {
  // Navigation & Filter State
  const [activeCategory, setActiveCategory] = useState<Category>('All Intelligence');
  const [selectedFormat, setSelectedFormat] = useState<ContentFormat>('All Formats');
  const [selectedDuration, setSelectedDuration] = useState<'all' | 'short' | 'long'>('all');

  // Modals & Drawers State
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [audioArticle, setAudioArticle] = useState<Article | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);
  const [isPitchDeskOpen, setIsPitchDeskOpen] = useState(false);
  const [isAdvertiseOpen, setIsAdvertiseOpen] = useState(false);

  // Theme Mode
  const [currentTheme, setCurrentTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('tbo_theme');
    return saved === 'onyx' ? 'onyx' : 'ivory';
  });

  // Bookmarks State (LocalStorage persisted)
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('tbo_bookmarks');
      if (saved) {
        return new Set(JSON.parse(saved));
      }
    } catch {}
    return new Set(['art-1', 'art-4']);
  });

  useEffect(() => {
    localStorage.setItem('tbo_theme', currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    try {
      localStorage.setItem('tbo_bookmarks', JSON.stringify(Array.from(bookmarkedIds)));
    } catch {}
  }, [bookmarkedIds]);

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleToggleBookmark = (articleId: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(articleId)) {
        next.delete(articleId);
      } else {
        next.add(articleId);
      }
      return next;
    });
  };

  const handleClearAllBookmarks = () => {
    setBookmarkedIds(new Set());
  };

  // Cover Story & Secondary Leads
  const coverStory = useMemo(() => {
    return EDITORIAL_ARTICLES.find((a) => a.isCoverStory) || EDITORIAL_ARTICLES[0];
  }, []);

  const secondaryLeads = useMemo(() => {
    return EDITORIAL_ARTICLES.filter((a) => a.isSecondaryLead);
  }, []);

  // Filtered Articles calculation
  const filteredArticles = useMemo(() => {
    return EDITORIAL_ARTICLES.filter((article) => {
      // Category Filter
      if (activeCategory !== 'All Intelligence' && article.category !== activeCategory) {
        return false;
      }
      // Format Filter
      if (selectedFormat !== 'All Formats' && article.format !== selectedFormat) {
        return false;
      }
      // Duration Filter
      if (selectedDuration === 'short' && article.readTimeMinutes >= 8) {
        return false;
      }
      if (selectedDuration === 'long' && article.readTimeMinutes < 8) {
        return false;
      }
      return true;
    });
  }, [activeCategory, selectedFormat, selectedDuration]);

  // Bookmarked articles list
  const bookmarkedArticlesList = useMemo(() => {
    return EDITORIAL_ARTICLES.filter((a) => bookmarkedIds.has(a.id));
  }, [bookmarkedIds]);

  // Related articles for reader modal
  const relatedArticles = useMemo(() => {
    if (!selectedArticle) return [];
    return EDITORIAL_ARTICLES.filter(
      (a) => a.id !== selectedArticle.id && (a.category === selectedArticle.category || a.tags.some(t => selectedArticle.tags.includes(t)))
    );
  }, [selectedArticle]);

  return (
    <div className={`min-h-screen theme-${currentTheme} bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300 font-sans`}>
      {/* Top Masthead & Global Navigation */}
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenBookmarks={() => setIsBookmarksOpen(true)}
        onOpenPitchDesk={() => setIsPitchDeskOpen(true)}
        bookmarkCount={bookmarkedIds.size}
        currentTheme={currentTheme}
        onToggleTheme={setCurrentTheme}
      />

      {/* Main Editorial Hero Cover Story (Shown prominently when browsing all or matching category) */}
      {activeCategory === 'All Intelligence' && (
        <HeroCoverStory
          coverStory={coverStory}
          secondaryLeads={secondaryLeads}
          onOpenArticle={setSelectedArticle}
          onToggleBookmark={handleToggleBookmark}
          bookmarkedIds={bookmarkedIds}
          onPlayAudio={setAudioArticle}
        />
      )}

      {/* Category Navigation & Multi-Format Filters */}
      <CategoryFilter
        selectedCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        selectedFormat={selectedFormat}
        onSelectFormat={setSelectedFormat}
        selectedDuration={selectedDuration}
        onSelectDuration={setSelectedDuration}
        totalResultsCount={filteredArticles.length}
      />

      {/* Editorial Article Grid */}
      <ArticleGrid
        articles={filteredArticles}
        onOpenArticle={setSelectedArticle}
        onToggleBookmark={handleToggleBookmark}
        bookmarkedIds={bookmarkedIds}
        onPlayAudio={setAudioArticle}
      />

      {/* "The Originals 50" Founder Spotlight Section */}
      <FounderSpotlight founders={FOUNDER_SPOTLIGHTS} />

      {/* Market Pulse & Interactive Technology Radar */}
      <MarketPulse trends={INDUSTRY_TRENDS} />

      {/* "The Weekly Original" Executive Newsletter */}
      <NewsletterSection />

      {/* Publication Footer & Global Bureaus */}
      <Footer 
        onSelectCategory={setActiveCategory} 
        onOpenPitchDesk={() => setIsPitchDeskOpen(true)}
        onOpenAdvertise={() => setIsAdvertiseOpen(true)}
      />

      {/* Interactive Modals & Drawers */}
      {selectedArticle && (
        <ArticleReaderModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
          onToggleBookmark={handleToggleBookmark}
          isBookmarked={bookmarkedIds.has(selectedArticle.id)}
          onOpenArticle={setSelectedArticle}
          relatedArticles={relatedArticles}
          onPlayAudio={setAudioArticle}
        />
      )}

      <BookmarksDrawer
        isOpen={isBookmarksOpen}
        onClose={() => setIsBookmarksOpen(false)}
        bookmarkedArticles={bookmarkedArticlesList}
        onOpenArticle={setSelectedArticle}
        onRemoveBookmark={handleToggleBookmark}
        onClearAllBookmarks={handleClearAllBookmarks}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        articles={EDITORIAL_ARTICLES}
        founders={FOUNDER_SPOTLIGHTS}
        onOpenArticle={setSelectedArticle}
      />

      <PitchDeskModal
        isOpen={isPitchDeskOpen}
        onClose={() => setIsPitchDeskOpen(false)}
      />

      <AdvertiseModal
        isOpen={isAdvertiseOpen}
        onClose={() => setIsAdvertiseOpen(false)}
      />

      {audioArticle && (
        <AudioPlayerBar
          article={audioArticle}
          onClose={() => setAudioArticle(null)}
          onOpenArticle={setSelectedArticle}
        />
      )}
    </div>
  );
}

export default App;
