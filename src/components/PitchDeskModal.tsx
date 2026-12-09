import React, { useState } from 'react';
import { X, Send, CheckCircle2, Sparkles, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PitchDeskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PitchDeskModal: React.FC<PitchDeskModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    category: 'Biotech & Formulation',
    summary: '',
    isExclusive: true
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
      company: '',
      category: 'Biotech & Formulation',
      summary: '',
      isExclusive: true
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm transition-opacity">
      <div className="bg-[var(--bg-card)] max-w-xl w-full rounded-sm border border-[#E5E7EB] p-6 sm:p-8 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-neutral-500 hover:text-black transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-[#E5E7EB] text-[#200006] flex items-center justify-center mx-auto mb-4 font-bold">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-serif font-bold mb-2">Pitch Received by Editorial Board</h3>
            <p className="text-xs sm:text-sm font-sans opacity-80 max-w-md mx-auto mb-6 leading-relaxed">
              Thank you, <strong>{formData.name}</strong>. Our editorial desk in London and New York reviews all submissions under strict embargo. We will respond within 48 business hours if selected for coverage.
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
              <Sparkles className="w-3.5 h-3.5 mr-1" />
              The Editorial Desk
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#171615] mb-2">
              Submit a Pitch or Scoop
            </h2>
            <p className="text-xs font-sans opacity-75 mb-6">
              We welcome investigative journalism pitches, founder profiles, clinical data scoops, and brand architecture case studies.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-[10px] text-neutral-600 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Dr. Vivienne Chen"
                    className="w-full p-2.5 bg-[var(--bg-primary)] border border-[#E5E7EB] rounded-sm focus:outline-none focus:border-[#9CA3AF]"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-[10px] text-neutral-600 mb-1">
                    Professional Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="v.chen@institution.com"
                    className="w-full p-2.5 bg-[var(--bg-primary)] border border-[#E5E7EB] rounded-sm focus:outline-none focus:border-[#9CA3AF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-[10px] text-neutral-600 mb-1">
                    Organization / Brand / Lab
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Geneve Biosystems"
                    className="w-full p-2.5 bg-[var(--bg-primary)] border border-[#E5E7EB] rounded-sm focus:outline-none focus:border-[#9CA3AF]"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-[10px] text-neutral-600 mb-1">
                    Desk Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full p-2.5 bg-[var(--bg-primary)] border border-[#E5E7EB] rounded-sm focus:outline-none focus:border-[#9CA3AF]"
                  >
                    <option>Biotech & Formulation</option>
                    <option>Founder Exclusive Profile</option>
                    <option>Market M&A Intelligence</option>
                    <option>Culture & Regional Dispatch</option>
                    <option>Sustainable Material Science</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-[10px] text-neutral-600 mb-1">
                  Story Pitch / Key Findings (200 words max) *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  placeholder="Outline the core thesis, scientific mechanism, proprietary data, or why this matters to the global beauty industry..."
                  className="w-full p-2.5 bg-[var(--bg-primary)] border border-[#E5E7EB] rounded-sm focus:outline-none focus:border-[#9CA3AF]"
                />
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="exclusive"
                  checked={formData.isExclusive}
                  onChange={(e) => setFormData({ ...formData, isExclusive: e.target.checked })}
                  className="accent-[#200006] rounded"
                />
                <label htmlFor="exclusive" className="text-[11px] text-neutral-700 cursor-pointer flex items-center">
                  <Lock className="w-3 h-3 mr-1 text-[#6B7280]" />
                  This is an exclusive embargoed scoop for The Beauty Originals
                </label>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#200006] text-[#F9FAFB] uppercase font-sans font-bold text-xs tracking-[0.18em] rounded-sm hover:bg-[#440719] transition-colors cursor-pointer flex items-center justify-center space-x-2 shadow"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit to Editorial Board</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
