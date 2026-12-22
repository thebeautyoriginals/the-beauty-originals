import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { Category } from '../types';
import { CATEGORIES_LIST } from '../data/mockEditorialData';
import { ArrowUp, ArrowRight } from 'lucide-react';

interface FooterProps {
  categories?: readonly Category[];
  onSelectCategory: (cat: Category) => void;
  onOpenPitchDesk: () => void;
  onOpenAdvertise: () => void;
}

const TBO_VIEWBOX_WIDTH = 310;
const TBO_VIEWBOX_HEIGHT = 110;
const TBO_VIEWBOX = `0 0 ${TBO_VIEWBOX_WIDTH} ${TBO_VIEWBOX_HEIGHT}`;

const TBO_LOGO_PATHS: ReadonlyArray<{
  key: string;
  d: string;
  fillRule?: 'evenodd';
}> = [
  {
    key: 'T',
    d: 'M0 5 H88 V30 H57 V105 H31 V30 H0 Z',
  },
  {
    key: 'B',
    d: 'M102 5 H153 A25.5 25.5 0 0 1 169 50 L166.5 53 A27 27 0 0 1 156 105 H102 Z M126 24 V42 H148 A9 9 0 0 0 148 24 Z M126 62 V85 H151 A11.5 11.5 0 0 0 151 62 Z',
    fillRule: 'evenodd',
  },
  {
    key: 'O',
    d: 'M254 5 A50 50 0 1 0 254 105 A50 50 0 1 0 254 5 Z M254 32 A23 23 0 1 1 254 78 A23 23 0 1 1 254 32 Z',
    fillRule: 'evenodd',
  },
];

interface SpotlightState {
  x: number;
  y: number;
  r: number;
  active: boolean;
}

const TboInteractiveLogo: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const gradientId = useId();
  const [spotlight, setSpotlight] = useState<SpotlightState>({
    x: 0,
    y: 0,
    r: 0,
    active: false,
  });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return;
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      setSpotlight({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: Math.min(Math.max(0.085 * rect.width, 60), 115),
        active: true,
      });
    },
    [prefersReducedMotion],
  );

  const handleMouseLeave = useCallback(() => {
    setSpotlight((prev) => (prev.active ? { ...prev, active: false } : prev));
  }, []);

  const maskImage = spotlight.active
    ? `radial-gradient(circle ${spotlight.r}px at ${spotlight.x}px ${spotlight.y}px, #000 0%, #000 28%, transparent 72%)`
    : `radial-gradient(circle 0px at ${spotlight.x}px ${spotlight.y}px, transparent 0%, transparent 100%)`;

  const maskStyle: React.CSSProperties & { WebkitMaskMode?: string } = {
    WebkitMaskImage: maskImage,
    maskImage,
    WebkitMaskMode: 'alpha',
    maskMode: 'alpha',
  };

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="TBO — The Beauty Originals"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-48 sm:w-56 md:w-64 select-none"
    >
      {/* Base translucent vertical gradient fill */}
      <svg
        viewBox={TBO_VIEWBOX}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-auto w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="0"
            y1="0"
            x2="0"
            y2={TBO_VIEWBOX_HEIGHT}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#9B3B5A" stopOpacity={1} />
            <stop offset="72%" stopColor="#7A2643" stopOpacity={0.92} />
            <stop offset="100%" stopColor="#5E1730" stopOpacity={0.85} />
          </linearGradient>
        </defs>
        {TBO_LOGO_PATHS.map((path) => (
          <path
            key={path.key}
            d={path.d}
            fill={`url(#${gradientId})`}
            fillRule={path.fillRule}
            clipRule={path.fillRule}
          />
        ))}
      </svg>

      {/* Hover spotlight layer revealing crisp white vector outlines */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={maskStyle}
        >
          <svg
            viewBox={TBO_VIEWBOX}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="block h-full w-full"
          >
            {TBO_LOGO_PATHS.map((path) => (
              <path
                key={`hover-${path.key}`}
                d={path.d}
                fill="none"
                stroke="white"
                strokeWidth={1.25}
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
                strokeLinejoin="round"
                fillRule={path.fillRule}
                clipRule={path.fillRule}
              />
            ))}
          </svg>
        </div>
      )}
    </div>
  );
};

export const Footer: React.FC<FooterProps> = ({
  categories = CATEGORIES_LIST,
  onSelectCategory,
  onOpenPitchDesk,
  onOpenAdvertise
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-burgundy-gradient text-[#F9FAFB] border-t border-[#3E0413] transition-colors">
      {/* Top Band: Bold Geometric TBO Mark + Brand Statement (Olaplex-inspired split grid) */}
      <div className="border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12">
          {/* Left Cell: Ultra-bold Geometric TBO Monogram */}
          <div className="lg:col-span-4 py-10 sm:py-12 lg:pr-10 lg:border-r lg:border-white/20 flex items-center justify-start">
            <TboInteractiveLogo />
          </div>

          {/* Right Cell: Editorial Brand Statement & Pill Actions */}
          <div className="lg:col-span-8 py-10 sm:py-12 lg:pl-12 border-t lg:border-t-0 border-white/20 flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl font-sans font-bold tracking-tight text-[#FFFFFF] mb-2">
              The Beauty Originals
            </h2>
            <p className="text-xs sm:text-sm font-sans text-[#E5E7EB]/85 leading-relaxed max-w-2xl mb-6">
              Global Platform &amp; Intelligence for the Future of Beauty. We chronicle the founders, biotech innovations, cultural movements, and commercial strategies shaping the global beauty ecosystem.
            </p>

            {/* Sleek Pill Action Bars */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-2xl">
              <button
                onClick={onOpenPitchDesk}
                className="flex-1 flex items-center justify-between px-6 py-3.5 rounded-full border border-white/30 hover:border-white/75 hover:bg-white/5 text-left transition-all cursor-pointer group"
              >
                <span className="text-xs font-sans text-[#E5E7EB]">
                  Have a founder story or clinical scoop?
                </span>
                <span className="inline-flex items-center space-x-1.5 text-[11px] font-sans uppercase font-bold tracking-[0.14em] text-[#FFFFFF] ml-4 shrink-0">
                  <span>Submit Pitch</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>

              <button
                onClick={() => {
                  onSelectCategory('All Intelligence');
                  window.scrollTo({ top: 400, behavior: 'smooth' });
                }}
                className="sm:w-auto flex items-center justify-between px-6 py-3.5 rounded-full border border-white/30 hover:border-white/75 hover:bg-white/5 transition-all cursor-pointer group"
              >
                <span className="inline-flex items-center space-x-1.5 text-[11px] font-sans uppercase font-bold tracking-[0.14em] text-[#FFFFFF]">
                  <span>Browse Intelligence</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Band: Open Negative Space Left + 5 Clean Link Columns Right */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Open Breathing Space (3 cols on desktop, mirroring Olaplex left column) */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* 5 Clean Borderless Navigation Columns (9 cols) */}
          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
            {/* Editorial Desks */}
            <div>
              <h3 className="text-[11px] font-sans uppercase tracking-[0.14em] text-[#FFFFFF] font-bold mb-4">
                Editorial Desks
              </h3>
              <ul className="space-y-2.5 text-xs font-sans text-[#E5E7EB]/90">
                {categories.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => {
                        onSelectCategory(cat);
                        window.scrollTo({ top: 400, behavior: 'smooth' });
                      }}
                      className="hover:text-white transition-colors text-left cursor-pointer leading-snug"
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Work With Us */}
            <div>
              <h3 className="text-[11px] font-sans uppercase tracking-[0.14em] text-[#FFFFFF] font-bold mb-4">
                Work With Us
              </h3>
              <ul className="space-y-2.5 text-xs font-sans text-[#E5E7EB]/90">
                <li>
                  <button
                    onClick={onOpenAdvertise}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Advertise With Us
                  </button>
                </li>
                <li>
                  <button
                    onClick={onOpenPitchDesk}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Submit Editorial Pitch
                  </button>
                </li>
              </ul>
            </div>

            {/* About Us */}
            <div>
              <h3 className="text-[11px] font-sans uppercase tracking-[0.14em] text-[#FFFFFF] font-bold mb-4">
                About Us
              </h3>
              <ul className="space-y-2.5 text-xs font-sans text-[#E5E7EB]/90">
                <li><a href="#about" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#careers" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#partnerships" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Partnerships</a></li>
                <li><a href="#contact" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-[11px] font-sans uppercase tracking-[0.14em] text-[#FFFFFF] font-bold mb-4">
                Legal
              </h3>
              <ul className="space-y-2.5 text-xs font-sans text-[#E5E7EB]/90">
                <li><a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Terms &amp; Conditions</a></li>
                <li><a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Privacy &amp; Data Governance</a></li>
                <li><a href="#syndication" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Syndication &amp; Rights</a></li>
                <li><a href="#editorial-code" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Editorial Code &amp; Standards</a></li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h3 className="text-[11px] font-sans uppercase tracking-[0.14em] text-[#FFFFFF] font-bold mb-4">
                Social
              </h3>
              <ul className="grid grid-cols-3 gap-3.5 w-fit text-[#E5E7EB]/90">
                <li>
                  <a href="#instagram" onClick={(e) => e.preventDefault()} aria-label="Instagram" title="Instagram" className="hover:text-white transition-colors inline-flex">
                    <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a href="#linkedin" onClick={(e) => e.preventDefault()} aria-label="LinkedIn" title="LinkedIn" className="hover:text-white transition-colors inline-flex">
                    <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a href="#youtube" onClick={(e) => e.preventDefault()} aria-label="YouTube" title="YouTube" className="hover:text-white transition-colors inline-flex">
                    <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a href="#pinterest" onClick={(e) => e.preventDefault()} aria-label="Pinterest" title="Pinterest" className="hover:text-white transition-colors inline-flex">
                    <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.242 2.636 7.868 6.357 9.326-.088-.792-.167-2.008.035-2.872.182-.781 1.175-4.979 1.175-4.979s-.3-.6-.3-1.487c0-1.392.807-2.432 1.812-2.432.854 0 1.267.641 1.267 1.41 0 .859-.547 2.143-.829 3.334-.236.996.5 1.808 1.483 1.808 1.78 0 3.149-1.877 3.149-4.585 0-2.398-1.724-4.074-4.186-4.074-2.851 0-4.524 2.138-4.524 4.349 0 .861.331 1.785.745 2.288.082.099.094.186.069.287-.076.315-.245.996-.278 1.135-.044.183-.146.222-.337.134-1.257-.585-2.043-2.423-2.043-3.899 0-3.175 2.307-6.091 6.652-6.091 3.492 0 6.206 2.488 6.206 5.814 0 3.469-2.188 6.261-5.225 6.261-1.02 0-1.979-.53-2.308-1.156l-.628 2.393c-.227.875-.842 1.973-1.253 2.642.943.292 1.944.45 2.982.45 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a href="#twitter" onClick={(e) => e.preventDefault()} aria-label="Twitter / X" title="Twitter / X" className="hover:text-white transition-colors inline-flex">
                    <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a href="#meta" onClick={(e) => e.preventDefault()} aria-label="Meta" title="Meta" className="hover:text-white transition-colors inline-flex">
                    <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-sans text-[#D1D5DB]/80">
          <span>© 2026 The Beauty Originals Media Ltd. All rights reserved.</span>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center space-x-1.5 text-[11px] font-sans uppercase font-semibold tracking-[0.16em] text-[#E5E7EB] hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
