import React, { useState } from 'react';
import type { FounderProfile } from '../types';
import { Sparkles, Quote, ArrowUpRight, X, Award, TrendingUp, CheckCircle2 } from 'lucide-react';

interface FounderSpotlightProps {
  founders: FounderProfile[];
}

export const FounderSpotlight: React.FC<FounderSpotlightProps> = ({ founders }) => {
  const [selectedFounder, setSelectedFounder] = useState<FounderProfile | null>(null);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16 border-t border-b border-[#E5E7EB]">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b-2 border-[#171615]">
        <div>
          <div className="inline-flex items-center text-xs font-sans uppercase font-bold tracking-[0.2em] text-[#6B7280] mb-2">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            The Originals 50 Index
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight">
            Founders & Visionaries Shaping the Paradigm
          </h2>
        </div>
        <p className="text-xs font-sans uppercase tracking-wider opacity-70 mt-2 sm:mt-0 max-w-xs text-right hidden sm:block">
          Exclusive intelligence dossiers on the leaders redefining category economics
        </p>
      </div>

      {/* Founder Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {founders.map((founder) => (
          <div
            key={founder.id}
            onClick={() => setSelectedFounder(founder)}
            className="group flex flex-col justify-between bg-[var(--bg-card)] border border-[#E5E7EB] p-5 rounded-sm hover:border-[#9CA3AF] transition-all duration-300 cursor-pointer hover:shadow-lg"
          >
            <div>
              {/* Headshot */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm mb-4 bg-[#E5E7EB]">
                <img
                  src={founder.headshot}
                  alt={founder.name}
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute top-2 right-2 bg-[#171615]/90 backdrop-blur-sm text-[#F9FAFB] text-[10px] font-sans uppercase tracking-wider font-semibold px-2 py-0.5 rounded">
                  {founder.headquarters.split('/')[0]}
                </div>
                <div className="absolute bottom-2 left-2 right-2 bg-white/95 backdrop-blur-sm p-2 rounded-sm text-center">
                  <div className="text-[11px] font-serif font-bold text-[#171615] tracking-wider uppercase">
                    {founder.brandLogoText}
                  </div>
                </div>
              </div>

              {/* Founder Details */}
              <div className="text-xs font-sans uppercase tracking-widest text-[#6B7280] font-semibold mb-1">
                {founder.role}
              </div>
              <h3 className="text-xl font-serif font-bold text-[#171615] group-hover:text-[#4B5563] transition-colors mb-2">
                {founder.name}
              </h3>
              <p className="text-xs font-sans opacity-80 line-clamp-3 leading-relaxed mb-4">
                {founder.shortBio}
              </p>
            </div>

            {/* Bottom Metric & Action */}
            <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between">
              <span className="text-xs font-serif font-bold text-[#171615]">
                {founder.valuationOrRevenue}
              </span>
              <span className="inline-flex items-center text-[11px] font-sans uppercase tracking-wider font-bold text-[#6B7280] group-hover:translate-x-1 transition-transform">
                <span>Dossier</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Founder Deep Dive Modal */}
      {selectedFounder && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm transition-opacity"
          onClick={() => setSelectedFounder(null)}
        >
          <div 
            className="bg-[var(--bg-card)] max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-sm border border-[#E5E7EB] p-6 sm:p-10 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedFounder(null)}
              className="absolute top-4 right-4 p-2 text-[#171615] hover:text-[#4B5563] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Dossier Header */}
            <div className="flex flex-col sm:flex-row gap-6 items-start pb-6 border-b border-[#E5E7EB]">
              <img
                src={selectedFounder.headshot}
                alt={selectedFounder.name}
                className="w-24 h-28 sm:w-32 sm:h-36 rounded-sm object-cover grayscale contrast-125 border border-[#E5E7EB]"
              />
              <div className="flex-1">
                <div className="inline-flex items-center text-xs font-sans uppercase font-bold tracking-widest text-[#6B7280] mb-1">
                  <Award className="w-3.5 h-3.5 mr-1" />
                  Originals 50 Case File #{selectedFounder.id.toUpperCase()}
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#171615] mb-1">
                  {selectedFounder.name}
                </h2>
                <p className="text-xs sm:text-sm font-sans uppercase tracking-wider opacity-75 mb-3 font-semibold">
                  {selectedFounder.role} · {selectedFounder.brandName}
                </p>
                <div className="flex flex-wrap gap-2 text-[11px] font-sans">
                  <span className="bg-[#F3F4F6] px-2.5 py-1 rounded font-medium">HQ: {selectedFounder.headquarters}</span>
                  <span className="bg-[#F3F4F6] px-2.5 py-1 rounded font-medium">Est. {selectedFounder.yearFounded}</span>
                  <span className="bg-[#171615] text-[#F9FAFB] px-2.5 py-1 rounded font-bold">{selectedFounder.valuationOrRevenue}</span>
                </div>
              </div>
            </div>

            {/* Philosophy Pull-Quote */}
            <div className="my-6 p-5 bg-[#F3F4F6] border-l-4 border-[#9CA3AF] rounded-r-sm">
              <Quote className="w-6 h-6 text-[#9CA3AF] mb-2 opacity-80" />
              <p className="text-base sm:text-lg font-serif italic text-[#171615] leading-relaxed mb-2">
                "{selectedFounder.quote}"
              </p>
              <p className="text-[11px] font-sans uppercase tracking-widest text-[#6B7280] font-bold">
                — {selectedFounder.name}, Philosophy of Formulation & Scale
              </p>
            </div>

            {/* Performance Metrics */}
            <div className="mb-6">
              <h4 className="text-xs font-sans uppercase tracking-widest text-[#171615] font-bold mb-3 flex items-center">
                <TrendingUp className="w-3.5 h-3.5 mr-1.5 text-[#6B7280]" />
                Proprietary Economics & Metrics
              </h4>
              <div className="grid grid-cols-3 gap-3 p-4 bg-[var(--bg-primary)] border border-[#E5E7EB] rounded-sm">
                {selectedFounder.metrics.map((metric, mIdx) => (
                  <div key={mIdx} className="text-center">
                    <div className="text-xl sm:text-2xl font-serif font-bold text-[#171615]">
                      {metric.value}
                    </div>
                    <div className="text-[10px] font-sans uppercase tracking-wider opacity-70">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Strategic Highlights */}
            <div className="mb-6">
              <h4 className="text-xs font-sans uppercase tracking-widest text-[#171615] font-bold mb-3">
                Key Strategic Milestones & Innovation Pillars
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm font-sans opacity-85">
                {selectedFounder.storyHighlights.map((hl, hlIdx) => (
                  <li key={hlIdx} className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-[#6B7280] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Core Pillars */}
            <div className="flex flex-wrap gap-2 pt-4 border-t border-[#E5E7EB]">
              {selectedFounder.keyPillars.map((pillar, pIdx) => (
                <span
                  key={pIdx}
                  className="text-[11px] font-sans uppercase tracking-wider px-3 py-1 bg-[#171615] text-[#F9FAFB] rounded-full font-medium"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
