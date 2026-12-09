import React, { useState } from 'react';
import type { TrendItem } from '../types';
import { Activity, Zap, Target, Layers } from 'lucide-react';

interface MarketPulseProps {
  trends: TrendItem[];
}

export const MarketPulse: React.FC<MarketPulseProps> = ({ trends }) => {
  const [selectedStage, setSelectedStage] = useState<string>('All');
  const [activeTrend, setActiveTrend] = useState<TrendItem>(trends[0]);

  const stages = ['All', 'Emerging', 'Accelerating', 'Mainstream'];

  const filteredTrends = selectedStage === 'All'
    ? trends
    : trends.filter((t) => t.stage === selectedStage);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b-2 border-[#171615]">
        <div>
          <div className="inline-flex items-center text-xs font-sans uppercase font-bold tracking-[0.2em] text-[#6B7280] mb-2">
            <Activity className="w-3.5 h-3.5 mr-1.5" />
            Market Intelligence & Technology Radar
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight">
            The Market Pulse: Next-Gen Formulation & Category Shift
          </h2>
        </div>

        {/* Stage Filter */}
        <div className="flex items-center space-x-1 mt-4 md:mt-0 bg-[#F3F4F6] p-1 rounded-sm text-xs font-sans">
          {stages.map((stg) => (
            <button
              key={stg}
              onClick={() => setSelectedStage(stg)}
              className={`px-3 py-1 rounded text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                selectedStage === stg
                  ? 'bg-[#200006] text-[#F9FAFB]'
                  : 'text-[#171615] opacity-70 hover:opacity-100'
              }`}
            >
              {stg}
            </button>
          ))}
        </div>
      </div>

      {/* Radar Terminal Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Trend List (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {filteredTrends.map((trend) => {
            const isSelected = activeTrend.id === trend.id;
            return (
              <div
                key={trend.id}
                onClick={() => setActiveTrend(trend)}
                className={`p-5 rounded-sm border transition-all duration-200 cursor-pointer flex items-center justify-between group ${
                  isSelected
                    ? 'bg-[var(--bg-card)] border-[#171615] shadow-md ring-1 ring-[#171615]'
                    : 'bg-[var(--bg-card)] border-[#E5E7EB] hover:border-[#9CA3AF]'
                }`}
              >
                <div className="flex-1 pr-4">
                  <div className="flex items-center space-x-2 text-[10px] font-sans uppercase tracking-wider mb-1">
                    <span className="text-[#6B7280] font-bold">{trend.category}</span>
                    <span className="opacity-40">•</span>
                    <span className={`px-2 py-0.5 rounded font-semibold ${
                      trend.stage === 'Emerging' 
                        ? 'bg-amber-100 text-amber-900' 
                        : trend.stage === 'Accelerating' 
                        ? 'bg-emerald-100 text-emerald-900' 
                        : 'bg-neutral-200 text-neutral-800'
                    }`}>
                      {trend.stage}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-[#171615] group-hover:text-[#4B5563] transition-colors">
                    {trend.name}
                  </h3>
                  <p className="text-xs font-sans opacity-75 line-clamp-1 mt-1">
                    {trend.summary}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-base sm:text-lg font-serif font-bold text-emerald-700">
                    {trend.cagr}
                  </div>
                  <div className="text-[10px] font-sans uppercase tracking-wider opacity-60">
                    Projected CAGR
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Active Trend Deep-Dive Terminal (5 cols) */}
        <div className="lg:col-span-5 bg-[#171615] text-[#F9FAFB] p-6 sm:p-8 rounded-sm border border-[#2C2B29] sticky top-20 shadow-xl">
          <div className="flex items-center justify-between pb-4 border-b border-[#33312E] mb-6">
            <div className="flex items-center space-x-2 text-xs font-sans uppercase tracking-widest text-[#D1D5DB]">
              <Zap className="w-3.5 h-3.5" />
              <span>Intelligence Radar Analysis</span>
            </div>
            <span className="text-[10px] font-sans px-2 py-0.5 rounded bg-[#2C2B29] text-[#F9FAFB] uppercase tracking-wider font-semibold">
              {activeTrend.sentiment}
            </span>
          </div>

          <h3 className="text-2xl font-serif font-bold mb-2 text-[#F9FAFB]">
            {activeTrend.name}
          </h3>

          <p className="text-xs font-sans opacity-85 leading-relaxed mb-6">
            {activeTrend.summary}
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-[#23211F] rounded-sm border border-[#3A3734] mb-6">
            <div>
              <div className="text-[10px] font-sans uppercase tracking-wider text-[#9CA3AF]">
                Market Trajectory
              </div>
              <div className="text-xl font-serif font-bold text-emerald-400">
                {activeTrend.cagr}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-sans uppercase tracking-wider text-[#9CA3AF]">
                Estimated Size
              </div>
              <div className="text-base font-serif font-bold text-[#F9FAFB]">
                {activeTrend.marketSize}
              </div>
            </div>
          </div>

          {/* Primary Driver */}
          <div className="mb-5">
            <div className="text-[11px] font-sans uppercase tracking-wider text-[#D1D5DB] font-bold mb-1 flex items-center">
              <Target className="w-3.5 h-3.5 mr-1" />
              Primary Growth Catalyst
            </div>
            <p className="text-xs font-sans opacity-80 leading-relaxed">
              {activeTrend.primaryDriver}
            </p>
          </div>

          {/* Key Strategic Players */}
          <div className="pt-4 border-t border-[#33312E]">
            <div className="text-[11px] font-sans uppercase tracking-wider text-[#9CA3AF] font-bold mb-2 flex items-center">
              <Layers className="w-3.5 h-3.5 mr-1" />
              Benchmark Innovators & Labs
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeTrend.keyPlayers.map((player, pIdx) => (
                <span
                  key={pIdx}
                  className="text-[10px] font-sans px-2.5 py-1 rounded bg-[#2C2B29] text-[#F9FAFB] tracking-wide"
                >
                  {player}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
