import React, { useState } from 'react';
import { X, Megaphone, CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AdvertiseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdvertiseModal: React.FC<AdvertiseModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    brand: '',
    placement: 'Sponsored Intelligence Feature',
    budget: '$25,000 – $50,000',
    launchWindow: 'Q1 2027',
    objectives: '',
    requestMediaKit: true
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    try {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.7 }
      });
    } catch {}
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      brand: '',
      placement: 'Sponsored Intelligence Feature',
      budget: '$25,000 – $50,000',
      launchWindow: 'Q1 2027',
      objectives: '',
      requestMediaKit: true
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm transition-opacity"
      onClick={onClose}
    >
      <div
        className="bg-[var(--bg-card)] max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-sm border border-[#E5E7EB] p-6 sm:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-neutral-500 hover:text-black transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-[#E5E7EB] text-[#200006] flex items-center justify-center mx-auto mb-4 font-bold">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-[#171615] mb-2">
              Partnership Inquiry Received
            </h3>
            <p className="text-xs sm:text-sm font-sans opacity-80 max-w-md mx-auto mb-6 leading-relaxed">
              Thank you, <strong>{formData.name}</strong>. Our Commercial Partnerships team has logged your campaign brief for <strong>{formData.brand || 'your brand'}</strong> and will share our 2026–2027 Media Kit and tailored placement proposal within 24 business hours.
            </p>
            <button
              onClick={handleReset}
              className="px-6 py-2.5 bg-[#200006] text-[#F9FAFB] text-xs font-sans uppercase font-bold tracking-wider rounded-sm hover:bg-[#440719] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <div className="inline-flex items-center text-xs font-sans uppercase font-bold tracking-[0.2em] text-[#6B7280] mb-1">
              <Megaphone className="w-3.5 h-3.5 mr-1.5" />
              Commercial &amp; Brand Partnerships
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#171615] mb-2">
              Advertise With The Beauty Originals
            </h2>
            <p className="text-xs font-sans opacity-75 mb-6 leading-relaxed">
              Connect with global beauty executives, R&amp;D leaders, founders, and institutional investors through bespoke editorial sponsorships, newsletter takeovers, and custom market reports.
            </p>

            {/* Quick Audience Snapshot */}
            <div className="grid grid-cols-3 gap-3 p-3.5 bg-[#F3F4F6] border border-[#E5E7EB] rounded-sm mb-6 text-center">
              <div>
                <div className="text-base sm:text-lg font-serif font-bold text-[#171615]">420K+</div>
                <div className="text-[10px] font-sans uppercase tracking-wider text-[#6B7280]">Industry Readers</div>
              </div>
              <div className="border-x border-[#E5E7EB]">
                <div className="text-base sm:text-lg font-serif font-bold text-[#171615]">68%</div>
                <div className="text-[10px] font-sans uppercase tracking-wider text-[#6B7280]">C-Suite &amp; Founders</div>
              </div>
              <div>
                <div className="text-base sm:text-lg font-serif font-bold text-[#171615]">45+</div>
                <div className="text-[10px] font-sans uppercase tracking-wider text-[#6B7280]">Global Markets</div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-[10px] text-neutral-600 mb-1">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Camille Laurent"
                    className="w-full p-2.5 bg-[var(--bg-primary)] border border-[#E5E7EB] rounded-sm focus:outline-none focus:border-[#9CA3AF]"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-[10px] text-neutral-600 mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="c.laurent@maison-beauty.com"
                    className="w-full p-2.5 bg-[var(--bg-primary)] border border-[#E5E7EB] rounded-sm focus:outline-none focus:border-[#9CA3AF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-[10px] text-neutral-600 mb-1">
                    Brand / Agency Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    placeholder="e.g. L'Atelier Botanicals"
                    className="w-full p-2.5 bg-[var(--bg-primary)] border border-[#E5E7EB] rounded-sm focus:outline-none focus:border-[#9CA3AF]"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-[10px] text-neutral-600 mb-1">
                    Preferred Placement
                  </label>
                  <select
                    value={formData.placement}
                    onChange={(e) => setFormData({ ...formData, placement: e.target.value })}
                    className="w-full p-2.5 bg-[var(--bg-primary)] border border-[#E5E7EB] rounded-sm focus:outline-none focus:border-[#9CA3AF]"
                  >
                    <option>Sponsored Intelligence Feature</option>
                    <option>The Weekly Original Newsletter Takeover</option>
                    <option>Custom Research Dossier &amp; Co-Branded Report</option>
                    <option>Homepage Masthead &amp; Display Sponsorship</option>
                    <option>Executive Roundtable / Event Partnership</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-[10px] text-neutral-600 mb-1">
                    Estimated Campaign Budget
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full p-2.5 bg-[var(--bg-primary)] border border-[#E5E7EB] rounded-sm focus:outline-none focus:border-[#9CA3AF]"
                  >
                    <option>$10,000 – $25,000</option>
                    <option>$25,000 – $50,000</option>
                    <option>$50,000 – $100,000</option>
                    <option>$100,000+ (Multi-Quarter Partnership)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-[10px] text-neutral-600 mb-1">
                    Target Launch Window
                  </label>
                  <select
                    value={formData.launchWindow}
                    onChange={(e) => setFormData({ ...formData, launchWindow: e.target.value })}
                    className="w-full p-2.5 bg-[var(--bg-primary)] border border-[#E5E7EB] rounded-sm focus:outline-none focus:border-[#9CA3AF]"
                  >
                    <option>Immediate / Next Issue</option>
                    <option>Q1 2027</option>
                    <option>Q2 2027</option>
                    <option>H2 2027</option>
                    <option>Flexible / Annual Retainer</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-[10px] text-neutral-600 mb-1">
                  Campaign Objectives &amp; Target Regions *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.objectives}
                  onChange={(e) => setFormData({ ...formData, objectives: e.target.value })}
                  placeholder="Describe your product launch, target markets (e.g. EU, North America, APAC), key KPIs, or custom sponsorship needs..."
                  className="w-full p-2.5 bg-[var(--bg-primary)] border border-[#E5E7EB] rounded-sm focus:outline-none focus:border-[#9CA3AF]"
                />
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="mediaKit"
                  checked={formData.requestMediaKit}
                  onChange={(e) => setFormData({ ...formData, requestMediaKit: e.target.checked })}
                  className="accent-[#200006] rounded"
                />
                <label htmlFor="mediaKit" className="text-[11px] text-neutral-700 cursor-pointer flex items-center">
                  <FileText className="w-3 h-3 mr-1 text-[#6B7280]" />
                  Include the 2026–2027 Media Kit &amp; Audience Demographics Deck
                </label>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#200006] text-[#F9FAFB] uppercase font-sans font-bold text-xs tracking-[0.18em] rounded-sm hover:bg-[#440719] transition-colors cursor-pointer flex items-center justify-center space-x-2 shadow"
                >
                  <span>Request Media Kit &amp; Proposal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
