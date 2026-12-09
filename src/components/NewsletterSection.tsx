import React, { useState } from 'react';
import { Mail, Check, Sparkles, Send, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [selectedTracks, setSelectedTracks] = useState({
    executiveBrief: true,
    biotech: true,
    founders: true,
    mergers: false
  });

  const handleToggleTrack = (key: keyof typeof selectedTracks) => {
    setSelectedTracks((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setSubmitted(true);
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#E5E7EB', '#200006', '#FFFFFF']
      });
    } catch {
      // fallback if canvas-confetti is not loaded
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-20 border-t border-b border-[#E5E7EB]">
      <div className="bg-[#171615] text-[#F9FAFB] p-8 sm:p-14 rounded-sm relative overflow-hidden shadow-2xl">
        {/* Subtle background luxury gradient */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#E5E7EB]/15 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 text-xs font-sans uppercase font-bold tracking-[0.25em] text-[#D1D5DB] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Weekly Original Intelligence</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-4 text-[#F9FAFB]">
            Delivering the Future of Beauty Directly to Your Briefing Deck
          </h2>

          <p className="text-xs sm:text-sm font-sans opacity-80 max-w-xl mx-auto leading-relaxed mb-8">
            Every Thursday morning: proprietary market data, exclusive founder interviews, biotechnology breakthroughs, and luxury brand teardowns. Trusted by leaders across 45 countries.
          </p>

          {submitted ? (
            <div className="bg-[#23211F] border border-[#D1D5DB] p-6 rounded-sm max-w-lg mx-auto text-center animate-fade-in">
              <div className="w-10 h-10 rounded-full bg-[#E5E7EB] text-[#200006] flex items-center justify-center mx-auto mb-3 font-bold">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#F9FAFB] mb-1">
                You are Subscribed to The Weekly Original
              </h3>
              <p className="text-xs font-sans opacity-80">
                A welcome dispatch has been dispatched to <strong>{email}</strong>. Welcome to the global network of beauty originals.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
              {/* Intelligence Track Selectors */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6 text-left text-xs font-sans">
                <label className="flex items-center space-x-2 bg-[#23211F] p-2.5 rounded border border-[#3A3734] cursor-pointer hover:border-[#D1D5DB] transition-colors">
                  <input
                    type="checkbox"
                    checked={selectedTracks.executiveBrief}
                    onChange={() => handleToggleTrack('executiveBrief')}
                    className="accent-[#D1D5DB] rounded"
                  />
                  <span className="text-[11px] font-medium leading-tight">Executive Brief</span>
                </label>

                <label className="flex items-center space-x-2 bg-[#23211F] p-2.5 rounded border border-[#3A3734] cursor-pointer hover:border-[#D1D5DB] transition-colors">
                  <input
                    type="checkbox"
                    checked={selectedTracks.biotech}
                    onChange={() => handleToggleTrack('biotech')}
                    className="accent-[#D1D5DB] rounded"
                  />
                  <span className="text-[11px] font-medium leading-tight">Biotech & Lab</span>
                </label>

                <label className="flex items-center space-x-2 bg-[#23211F] p-2.5 rounded border border-[#3A3734] cursor-pointer hover:border-[#D1D5DB] transition-colors">
                  <input
                    type="checkbox"
                    checked={selectedTracks.founders}
                    onChange={() => handleToggleTrack('founders')}
                    className="accent-[#D1D5DB] rounded"
                  />
                  <span className="text-[11px] font-medium leading-tight">Founder Dossiers</span>
                </label>

                <label className="flex items-center space-x-2 bg-[#23211F] p-2.5 rounded border border-[#3A3734] cursor-pointer hover:border-[#D1D5DB] transition-colors">
                  <input
                    type="checkbox"
                    checked={selectedTracks.mergers}
                    onChange={() => handleToggleTrack('mergers')}
                    className="accent-[#D1D5DB] rounded"
                  />
                  <span className="text-[11px] font-medium leading-tight">M&A / Deals</span>
                </label>
              </div>

              {/* Email Input Field & CTA */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your corporate or professional email..."
                    className="w-full pl-11 pr-4 py-3.5 bg-[#23211F] border border-[#3A3734] rounded-sm text-xs sm:text-sm font-sans text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#D1D5DB]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-[#E5E7EB] hover:bg-[#D1D5DB] text-[#200006] font-sans uppercase font-bold text-xs tracking-[0.16em] rounded-sm transition-all cursor-pointer inline-flex items-center justify-center space-x-2 shrink-0 shadow-md"
                >
                  <span>Subscribe</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center justify-center space-x-2 mt-4 text-[11px] font-sans opacity-60">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D1D5DB]" />
                <span>Zero spam. Absolute editorial discretion. One-click unsubscribe anytime.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
