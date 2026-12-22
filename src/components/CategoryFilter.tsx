import React from 'react';
import type { Category, ContentFormat } from '../types';
import { CATEGORIES_LIST } from '../data/mockEditorialData';
import { SlidersHorizontal, Clock } from 'lucide-react';

interface CategoryFilterProps {
  categories?: readonly Category[];
  selectedCategory: Category;
  onSelectCategory: (cat: Category) => void;
  selectedFormat: ContentFormat;
  onSelectFormat: (format: ContentFormat) => void;
  selectedDuration: 'all' | 'short' | 'long';
  onSelectDuration: (dur: 'all' | 'short' | 'long') => void;
  totalResultsCount: number;
}

const FORMAT_OPTIONS: ContentFormat[] = [
  'All Formats',
  'Deep Dive',
  'Executive Interview',
  'Market Report',
  'Visual Essay',
  'Audio Brief'
];

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories = CATEGORIES_LIST,
  selectedCategory,
  onSelectCategory,
  selectedFormat,
  onSelectFormat,
  selectedDuration,
  onSelectDuration,
  totalResultsCount
}) => {
  const hasActiveFilters = selectedCategory !== 'All Intelligence' || selectedFormat !== 'All Formats' || selectedDuration !== 'all';

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 border-b border-[#E5E7EB]">
      {/* Category Pills Bar */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4">
        {categories.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-sans uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#200006] text-[#F9FAFB] shadow-sm'
                  : 'bg-[#F3F4F6] text-[#171615] hover:bg-[#E5E7EB] opacity-85 hover:opacity-100'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Sub-Filters: Formats & Reading Time */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#F3F4F6] text-xs font-sans">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[#6B7280] font-semibold uppercase tracking-wider text-[11px] mr-1 flex items-center">
            <SlidersHorizontal className="w-3 h-3 mr-1" />
            Format:
          </span>
          {FORMAT_OPTIONS.map((fmt) => {
            const isSelected = selectedFormat === fmt;
            return (
              <button
                key={fmt}
                onClick={() => onSelectFormat(fmt)}
                className={`px-2.5 py-1 rounded text-[11px] font-medium tracking-wide transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#E5E7EB] text-[#200006] font-bold'
                    : 'text-neutral-700 hover:text-black hover:bg-black/5'
                }`}
              >
                {fmt}
              </button>
            );
          })}
        </div>

        {/* Read Time & Result Counter */}
        <div className="flex items-center space-x-3 self-end sm:self-center">
          <div className="flex items-center space-x-1 bg-[#F3F4F6] px-2.5 py-1 rounded text-[11px]">
            <Clock className="w-3 h-3 text-[#6B7280]" />
            <button
              onClick={() => onSelectDuration('all')}
              className={`px-1.5 py-0.5 rounded cursor-pointer ${selectedDuration === 'all' ? 'font-bold text-[#171615]' : 'opacity-60'}`}
            >
              Any Time
            </button>
            <span className="opacity-30">|</span>
            <button
              onClick={() => onSelectDuration('short')}
              className={`px-1.5 py-0.5 rounded cursor-pointer ${selectedDuration === 'short' ? 'font-bold text-[#171615]' : 'opacity-60'}`}
            >
              &lt; 7m
            </button>
            <span className="opacity-30">|</span>
            <button
              onClick={() => onSelectDuration('long')}
              className={`px-1.5 py-0.5 rounded cursor-pointer ${selectedDuration === 'long' ? 'font-bold text-[#171615]' : 'opacity-60'}`}
            >
              8m+
            </button>
          </div>

          <span className="text-[11px] font-sans uppercase tracking-wider opacity-60">
            {totalResultsCount} {totalResultsCount === 1 ? 'Piece' : 'Pieces'}
          </span>

          {hasActiveFilters && (
            <button
              onClick={() => {
                onSelectCategory('All Intelligence');
                onSelectFormat('All Formats');
                onSelectDuration('all');
              }}
              className="text-[11px] text-[#6B7280] hover:underline font-semibold cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
