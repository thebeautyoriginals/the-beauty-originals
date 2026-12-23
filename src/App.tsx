import { useState, useEffect, useMemo, useCallback } from 'react';
import type { Category, ContentFormat, Article, ThemeMode } from './types';
import { 
  EDITORIAL_ARTICLES, 
  FOUNDER_SPOTLIGHTS, 
  INDUSTRY_TRENDS,
  CATEGORIES_LIST
} from './data/mockEditorialData';
import {
  fetchWordPressPosts,
  fetchWordPressCategories
} from './services/wordpressApi';
import {
  mapWordPressPostsToArticles,
  mapWordPressCategories
} from './services/wordpressMappers';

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

const TEMPORARY_CMS_TEST_SLUGS = new Set(['cms-integration-test', 'hello-world']);

function isTemporaryTestArticle(article: Article): boolean {
  return (
    TEMPORARY_CMS_TEST_SLUGS.has(article.slug) ||
    /^cms integration test\b/i.test(article.title.trim())
  );
}

const INTENDED_COVER_STORY: Article =
  EDITORIAL_ARTICLES.find((a) => a.isCoverStory) || EDITORIAL_ARTICLES[0];
const INTENDED_SECONDARY_LEADS: Article[] = EDITORIAL_ARTICLES.filter(
  (a) => a.isSecondaryLead
);

export function App() {
  // Navigation & Filter State
  const [activeCategory, setActiveCategory] = useState<Category>('All Intelligence');
  const [selectedFormat, setSelectedFormat] = useState<ContentFormat>('All Formats');
  const [selectedDuration, setSelectedDuration] = useState<'all' | 'short' | 'long'>('all');

  // WordPress CMS Data State (with mock fallback)
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<Category[]>([...CATEGORIES_LIST]);
  const [isLoadingArticles, setIsLoadingArticles] = useState<boolean>(true);
  const [articlesError, setArticlesError] = useState<string | null>(null);
  const [isUsingMockFallback, setIsUsingMockFallback] = useState<boolean>(false);

  const fetchWordPressBundle = useCallback(async (signal?: AbortSignal) => {
    const [postsResult, categoriesResult] = await Promise.allSettled([
      fetchWordPressPosts({ page: 1, perPage: 20, signal }),
      fetchWordPressCategories({ signal })
    ]);

    let nextCategories: Category[] | null = null;
    if (categoriesResult.status === 'fulfilled') {
      const mappedCategories = mapWordPressCategories(categoriesResult.value).filter(
        (cat) => cat !== 'All Intelligence'
      );
      if (mappedCategories.length > 0) {
        nextCategories = ['All Intelligence', ...mappedCategories];
      }
    }

    if (postsResult.status !== 'fulfilled') {
      throw postsResult.reason;
    }

    return {
      articles: mapWordPressPostsToArticles(postsResult.value.posts),
      categories: nextCategories
    };
  }, []);

  const handleRetryWordPress = useCallback(() => {
    setIsLoadingArticles(true);
    setArticlesError(null);
    fetchWordPressBundle()
      .then((res) => {
        if (res.categories) setCategories(res.categories);
        setArticles(res.articles);
        setIsUsingMockFallback(false);
      })
      .catch((error: unknown) => {
        const message =
          error instanceof Error ? error.message : 'Unable to reach WordPress CMS.';
        setArticlesError(message);
        setArticles(EDITORIAL_ARTICLES);
        setCategories([...CATEGORIES_LIST]);
        setIsUsingMockFallback(true);
      })
      .finally(() => {
        setIsLoadingArticles(false);
      });
  }, [fetchWordPressBundle]);

  useEffect(() => {
    const controller = new AbortController();
    fetchWordPressBundle(controller.signal)
      .then((res) => {
        if (controller.signal.aborted) return;
        if (res.categories) setCategories(res.categories);
        setArticles(res.articles);
        setArticlesError(null);
        setIsUsingMockFallback(false);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        const message =
          error instanceof Error ? error.message : 'Unable to reach WordPress CMS.';
        setArticlesError(message);
        setArticles(EDITORIAL_ARTICLES);
        setCategories([...CATEGORIES_LIST]);
        setIsUsingMockFallback(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoadingArticles(false);
        }
      });

    return () => controller.abort();
  }, [fetchWordPressBundle]);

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

  // Cover Story & Secondary Leads (prefer sticky WP post, then latest Biotech & Science WP post, then mock fallback)
  const coverStory = useMemo(() => {
    const wpCoverStory =
      articles.find(
        (a) => a.isCoverStory && !isTemporaryTestArticle(a) && Boolean(a.coverImage)
      ) ||
      articles.find(
        (a) =>
          a.category === 'Biotech & Science' &&
          !isTemporaryTestArticle(a) &&
          Boolean(a.coverImage)
      );
    return wpCoverStory || INTENDED_COVER_STORY;
  }, [articles]);

  const secondaryLeads = useMemo(() => {
    const wpSecondaryLeads = articles.filter(
      (a) => a.isSecondaryLead && !isTemporaryTestArticle(a)
    );
    return wpSecondaryLeads.length > 0 ? wpSecondaryLeads : INTENDED_SECONDARY_LEADS;
  }, [articles]);

  // Combined article lookup for bookmarks & related stories across live CMS + protected hero leads
  const allKnownArticles = useMemo(() => {
    const byId = new Map<string, Article>();
    for (const article of articles) {
      byId.set(article.id, article);
    }
    for (const fallback of [INTENDED_COVER_STORY, ...INTENDED_SECONDARY_LEADS]) {
      if (!byId.has(fallback.id)) {
        byId.set(fallback.id, fallback);
      }
    }
    return Array.from(byId.values());
  }, [articles]);

  // Filtered Articles calculation
  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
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
  }, [articles, activeCategory, selectedFormat, selectedDuration]);

  // Bookmarked articles list
  const bookmarkedArticlesList = useMemo(() => {
    return allKnownArticles.filter((a) => bookmarkedIds.has(a.id));
  }, [allKnownArticles, bookmarkedIds]);

  // Related articles for reader modal
  const relatedArticles = useMemo(() => {
    if (!selectedArticle) return [];
    return allKnownArticles.filter(
      (a) => a.id !== selectedArticle.id && (a.category === selectedArticle.category || a.tags.some(t => selectedArticle.tags.includes(t)))
    );
  }, [allKnownArticles, selectedArticle]);

  return (
    <div className={`min-h-screen theme-${currentTheme} bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300 font-sans`}>
      {/* Top Masthead & Global Navigation */}
      <Navbar
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenBookmarks={() => setIsBookmarksOpen(true)}
        onOpenPitchDesk={() => setIsPitchDeskOpen(true)}
        bookmarkCount={bookmarkedIds.size}
        currentTheme={currentTheme}
        onToggleTheme={setCurrentTheme}
      />

      {/* Non-intrusive CMS Fallback Notice (only shown if WordPress fetch failed) */}
      {isUsingMockFallback && articlesError && (
        <div className="w-full bg-[#F3F4F6] border-b border-[#E5E7EB] px-4 sm:px-8 py-2 text-xs font-sans text-[#4B5563]">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <span>
              Live editorial feed unavailable ({articlesError}). Showing cached archive edition.
            </span>
            <button
              onClick={handleRetryWordPress}
              className="text-[11px] font-bold uppercase tracking-wider text-[#200006] hover:underline cursor-pointer shrink-0"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {/* Main Editorial Hero Cover Story (Shown prominently when browsing all) */}
      {activeCategory === 'All Intelligence' && coverStory && (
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
        categories={categories}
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
        isLoading={isLoadingArticles}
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
        categories={categories}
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
        articles={allKnownArticles}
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
