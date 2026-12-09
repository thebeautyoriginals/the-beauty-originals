import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Bookmark, 
  Globe, 
  Menu, 
  X, 
  Send
} from 'lucide-react';
import type { Category, ThemeMode } from '../types';
import { GLOBAL_CAPITALS, CATEGORIES_LIST } from '../data/mockEditorialData';
import tboLogo from '../assets/logo.png';

interface NavbarProps {
  activeCategory: Category;
  onSelectCategory: (cat: Category) => void;
  onOpenSearch: () => void;
  onOpenBookmarks: () => void;
  onOpenPitchDesk: () => void;
  bookmarkCount: number;
  currentTheme: ThemeMode;
  onToggleTheme: (theme: ThemeMode) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeCategory,
  onSelectCategory,
  onOpenSearch,
  onOpenBookmarks,
  onOpenPitchDesk,
  bookmarkCount,
  currentTheme,
  onToggleTheme
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [activeCapitalIndex, setActiveCapitalIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        })
      );
    };
    updateTimes();
    const timer = setInterval(updateTimes, 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCapitalIndex((prev) => (prev + 1) % GLOBAL_CAPITALS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getCapitalTime = (timezone: string) => {
    try {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).format(new Date());
    } catch {
      return '12:00 PM';
    }
  };

  const activeCapital = GLOBAL_CAPITALS[activeCapitalIndex];

  return (
    <header className="w-full relative z-40 border-b border-[#E5E7EB] transition-colors duration-300">
      {/* Top Global Intelligence Ticker */}
      <div className="bg-[#171615] text-[#F9FAFB] text-xs py-2 px-4 sm:px-8 border-b border-[#2C2B29] tracking-wider uppercase">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-[11px] font-sans font-medium">
          <div className="flex items-center space-x-4">
            <span className="inline-flex items-center text-[#D1D5DB] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D1D5DB] animate-pulse mr-2"></span>
              Global Intelligence Desk
            </span>
            <span className="text-[#8E8D8A] hidden sm:inline">|</span>
            <span className="text-[#E5E7EB] hidden sm:inline">{currentTime}</span>
            <span className="text-[#8E8D8A] hidden md:inline">|</span>
            <div className="flex items-center space-x-2 text-[#D1D5DB]">
              <Globe className="w-3.5 h-3.5 text-[#D1D5DB]" />
              <span className="text-[#F9FAFB]">{activeCapital.city}</span>
              <span className="text-[#9CA3AF]">{getCapitalTime(activeCapital.timezone)}</span>
              <span className="text-[#686560] text-[9px]">({activeCapital.code})</span>
            </div>
          </div>

          <div className="flex items-center space-x-5 text-[#D1D5DB]">
            <span className="hidden lg:inline text-[#8E8D8A]">Vol. IV · Issue 28 · Global Editorial Edition</span>
            <button 
              onClick={onOpenPitchDesk}
              className="inline-flex items-center space-x-1.5 text-[#D1D5DB] hover:text-[#F9FAFB] transition-colors cursor-pointer"
            >
              <Send className="w-3 h-3" />
              <span>Pitch Desk</span>
            </button>
            <div className="flex items-center space-x-1 pl-2 border-l border-[#33312E]">
              <button
                onClick={() => onToggleTheme('ivory')}
                className={`px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                  currentTheme === 'ivory' ? 'bg-[#F9FAFB] text-[#171615] font-bold' : 'text-[#8E8D8A] hover:text-[#F9FAFB]'
                }`}
                title="Ivory Light Mode"
              >
                Ivory
              </button>
              <button
                onClick={() => onToggleTheme('onyx')}
                className={`px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                  currentTheme === 'onyx' ? 'bg-[#33312E] text-[#F9FAFB] font-bold' : 'text-[#8E8D8A] hover:text-[#F9FAFB]'
                }`}
                title="Onyx Dark Mode"
              >
                Onyx
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Luxury Masthead */}
      <div className="py-6 sm:py-9 px-4 sm:px-8 text-center bg-transparent relative border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center">
          <div className="flex items-center justify-center space-x-3 mb-2">
            <span className="h-px w-8 sm:w-16 bg-[#D1D5DB]"></span>
            <span className="text-[10px] sm:text-xs tracking-[0.3em] font-sans font-semibold uppercase opacity-70">
              The Digital Journal of Beauty Innovation & Culture
            </span>
            <span className="h-px w-8 sm:w-16 bg-[#D1D5DB]"></span>
          </div>

          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); onSelectCategory('All Intelligence'); }}
            className="group inline-block my-1"
          >
            <h1 className="sr-only">The Beauty Originals</h1>
            <img
              src={tboLogo}
              alt="The Beauty Originals"
              className={`h-14 sm:h-20 md:h-24 w-auto mx-auto object-contain transition-all duration-300 group-hover:opacity-85 ${
                currentTheme === 'onyx' ? 'invert' : ''
              }`}
            />
          </a>

          <p className="mt-2 text-xs sm:text-sm font-sans tracking-[0.18em] uppercase opacity-70 font-normal max-w-xl">
            People · Ideas · Science · Business · Future of Global Beauty
          </p>
        </div>
      </div>

      {/* Sticky Primary Navigation Bar */}
      <nav className={`w-full transition-all duration-300 ${
        scrolled 
          ? 'sticky top-0 bg-[var(--bg-primary)]/95 backdrop-blur-md shadow-sm border-b border-[#E5E7EB]' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex items-center justify-between h-14">
            
            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-7 overflow-x-auto py-2 nav-scrollbar">
              {CATEGORIES_LIST.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => onSelectCategory(cat)}
                    className={`text-xs font-sans uppercase tracking-[0.14em] whitespace-nowrap transition-all duration-200 py-1 border-b-2 font-medium cursor-pointer ${
                      isActive
                        ? 'border-[#171615] text-[#171615] font-bold'
                        : 'border-transparent opacity-70 hover:opacity-100 hover:border-[#9CA3AF]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Mobile Menu Trigger */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 hover:opacity-70 transition-opacity cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <span className="ml-2 text-xs font-sans uppercase font-bold tracking-wider">
                {activeCategory}
              </span>
            </div>

            {/* Utility Actions (Search, Bookmarks, Read Later) */}
            <div className="flex items-center space-x-3 sm:space-x-5">
              <button
                onClick={onOpenSearch}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-[#E5E7EB] text-xs font-sans opacity-80 hover:opacity-100 hover:border-[#9CA3AF] transition-all cursor-pointer"
                title="Search Articles, Founders, Trends (Ctrl + K)"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden sm:inline font-medium">Search</span>
              </button>

              <button
                onClick={onOpenBookmarks}
                className="relative inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-[#E5E7EB] text-xs font-sans opacity-80 hover:opacity-100 hover:border-[#9CA3AF] transition-all cursor-pointer"
                title="View Saved Stories"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span className="hidden sm:inline font-medium">Reading List</span>
                {bookmarkCount > 0 && (
                  <span className="ml-1 bg-[#171615] text-[#F9FAFB] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {bookmarkCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[var(--bg-card)] border-b border-[#E5E7EB] px-6 py-5 transition-all">
            <div className="flex flex-col space-y-3">
              <p className="text-[10px] uppercase tracking-widest text-[#6B7280] font-bold">Editorial Desks</p>
              {CATEGORIES_LIST.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      onSelectCategory(cat);
                      setMobileMenuOpen(false);
                    }}
                    className={`text-left text-sm font-sans uppercase tracking-wider py-1.5 transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#200006] font-bold'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}

              <div className="pt-4 mt-2 border-t border-[#E5E7EB] flex flex-col space-y-3">
                <button
                  onClick={() => {
                    onOpenPitchDesk();
                    setMobileMenuOpen(false);
                  }}
                  className="inline-flex items-center space-x-2 text-xs font-sans uppercase tracking-wider text-[#6B7280] cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Pitch / Story to Editors</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
