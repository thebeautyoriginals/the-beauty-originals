export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string; level?: 2 | 3 }
  | { type: "pullquote"; quote: string; attribution?: string }
  | { type: "image"; src: string; alt: string; caption?: string; credit?: string }
  | { type: "callout"; title?: string; text: string }

export type Article = {
  id: string
  slug: string
  category: string
  sectionId?: string
  title: string
  subtitle?: string
  excerpt: string
  author: string
  authorRole?: string
  authorAvatar?: string
  readTime: string
  date: string
  image: string
  heroCaption?: string
  heroCredit?: string
  content?: ContentBlock[]
  relatedArticleIds?: string[]
  isFeaturedInSection?: boolean
}

// ----------------------------------------------------------------------
// 1. THE ORIGINALS (PRESERVED AS IS)
// ----------------------------------------------------------------------

export const leadStory: Article = {
  id: "lead",
  slug: "the-quiet-reinvention-of-the-beauty-conglomerate",
  category: "Featured Story",
  sectionId: "the-originals",
  title: "The Quiet Reinvention of the Beauty Conglomerate",
  subtitle:
    "As indie brands mature and capital tightens, the legacy houses are rewriting the playbook for what a modern beauty empire looks like — smaller bets, sharper science, and a new obsession with the founder.",
  excerpt:
    "As indie brands mature and capital tightens, the legacy houses are rewriting the playbook for what a modern beauty empire looks like — smaller bets, sharper science, and a new obsession with the founder.",
  author: "Nadia Okafor",
  authorRole: "Senior Beauty & Business Editor",
  readTime: "12 min read",
  date: "Aug 26, 2026",
  image: "/images/hero-feature.png",
  heroCaption: "Laboratory formulations meet bespoke small-batch bottling in Geneva's emerging cosmetic corridor.",
  heroCredit: "Photography by Elena Rostova for The Beauty Originals",
  content: [
    {
      type: "paragraph",
      text: "For the better part of two decades, the formula for building a beauty conglomerate was deceptively straightforward: identify a viral indie darling, deploy aggressive private equity multiples, integrate its supply chain into a centralized corporate chassis, and scale globally across department store floors. It was a playbook built on distribution leverage and marketing muscle.",
    },
    {
      type: "paragraph",
      text: "Today, that model has quietly fractured. The era of the multi-billion-dollar vanity acquisition is being replaced by something far more calculated, scientifically rigorous, and culturally subtle. Faced with hyper-educated consumers who scrutinize ingredient percentages as keenly as financial analysts read quarterly balance sheets, the legacy giants are fundamentally rewiring how they incubate, invest in, and preserve high-conviction beauty enterprises.",
    },
    {
      type: "heading",
      level: 2,
      text: "The Death of the Homogenized Portfolio",
    },
    {
      type: "paragraph",
      text: "When luxury conglomerates acquired indie disruptors in the 2010s, the first casualty was almost always the brand's idiosyncratic soul. Founders were phased out after their two-year earnouts, formulas were quietly harmonized to standard contract manufacturing bases, and packaging was adjusted to fit existing shelf-space logistics.",
    },
    {
      type: "paragraph",
      text: "The result was predictable: consumer disillusionment. What made the original brand compelling — its raw point of view, intimate founder dialogue, and uncompromising ingredient sourcing — evaporated beneath corporate homogenization.",
    },
    {
      type: "pullquote",
      quote: "The next generation of beauty conglomerates won't look like towering holding corporations. They will operate like decentralized research labs with artistic autonomy.",
      attribution: "Clara Vance, Managing Partner at Horizon Capital Beauty Fund",
    },
    {
      type: "paragraph",
      text: "Now, holding companies are taking the opposite approach. Rather than folding acquisitions into centralized corporate offices, executives are establishing ring-fenced creative studios where founders retain lifetime creative control, bespoke supplier contracts, and distinct brand identities.",
    },
    {
      type: "image",
      src: "/images/founder-1.png",
      alt: "Cosmetic chemist analyzing clinical test assays",
      caption: "Next-generation brand incubators are pairing independent formulators with enterprise biotech infrastructure.",
      credit: "TBO Archives / Studio Vignelli",
    },
    {
      type: "heading",
      level: 2,
      text: "From Marketing Hype to Hard Biotech Patents",
    },
    {
      type: "paragraph",
      text: "The second pillar of this reinvention is an unprecedented flight to defensible science. Ten years ago, a compelling aesthetic narrative and a charismatic Instagram presence could propel a direct-to-consumer label to a nine-figure valuation. In 2026, consumer skepticism has rendered surface-level claims virtually obsolete.",
    },
    {
      type: "paragraph",
      text: "Conglomerates are bypassing traditional marketing-led brands in favor of biotechnology startups specializing in cellular senescence, bioactive peptides, fermentation synthesis, and microbiome mapping. M&A teams are now populated by biochemists and molecular biologists alongside standard investment bankers.",
    },
    {
      type: "callout",
      title: "Key Takeaway: The New M&A Checklist",
      text: "Legacy beauty houses are prioritizing three non-negotiable criteria for prospective acquisitions: (1) Proprietary, patent-protected molecular compounds, (2) Founder longevity with creative veto power, and (3) Proven clinical efficacy across diverse demographic cohorts.",
    },
    {
      type: "paragraph",
      text: "This shift has fundamentally inverted the power dynamics between independent founders and heritage conglomerates. The founders who are winning today are not just master brand storytellers — they are visionary operators with proprietary supply chains and unwavering consumer trust.",
    },
    {
      type: "image",
      src: "/images/story-tech.png",
      alt: "Microbiome mapping technology visualization",
      caption: "Precision cellular mapping has transformed how formulation efficacy is evaluated in clinical trials.",
      credit: "Photography courtesy of BioLoom Labs",
    },
    {
      type: "heading",
      level: 2,
      text: "What the Future Demands",
    },
    {
      type: "paragraph",
      text: "As we look toward the remainder of the decade, the beauty conglomerates that thrive will be those that master the delicate balance between scientific permanence and cultural resonance. Scale is no longer an inherent advantage unless it is paired with authenticity, transparency, and relentless innovation.",
    },
    {
      type: "paragraph",
      text: "For consumers and industry observers alike, the transformation is only beginning — and the originals leading the charge are setting an exhilarating standard for what modern beauty can achieve.",
    },
  ],
  relatedArticleIds: ["originals-featured", "story-niche-fragrance", "story-founder-routine"],
}

export const theOriginalsArticles: Article[] = [
  leadStory,
  {
    id: "originals-featured",
    slug: "the-radical-autonomy-of-independent-formulators",
    category: "The Originals",
    sectionId: "the-originals",
    title: "The Radical Autonomy of Independent Cosmetic Formulators",
    subtitle:
      "Tired of compromised formulas and investor-driven timelines, a new wave of cosmetic chemists is building their own clinical houses — owning the science from molecule to bottle.",
    excerpt:
      "Tired of compromised formulas and investor-driven timelines, a new wave of cosmetic chemists is building their own clinical houses — owning the science from molecule to bottle.",
    author: "Elena Rostova",
    authorRole: "Features Editor",
    readTime: "11 min read",
    date: "Aug 29, 2026",
    image: "/images/founder-1.png",
    heroCaption: "Dr. Simone Richter in her Munich micro-laboratory.",
    heroCredit: "Studio Richter / TBO",
    isFeaturedInSection: true,
    content: [
      {
        type: "paragraph",
        text: "Across laboratory benches from Seoul to Zurich, a quiet rebellion is taking root. For decades, cosmetic chemists worked behind the closed doors of contract manufacturers, formulating for brands whose founders rarely understood the difference between an emulsion and a surfactant.",
      },
      {
        type: "paragraph",
        text: "Today, those same scientists are stepping to the forefront. By owning their intellectual property and communicating directly with informed consumers, they are redefining what authority in skincare truly means.",
      },
      {
        type: "heading",
        level: 2,
        text: "Breaking Away from Contract Manufacturing Bottlenecks",
      },
      {
        type: "paragraph",
        text: "When an independent scientist controls their own compounding vessel, the compromises that standard corporate procurement dictates vanish. Preservative systems are optimized for biocompatibility rather than 36-month warehouse stability.",
      },
      {
        type: "pullquote",
        quote: "True cosmetic luxury is when the person whose name is on the bottle actually understands every bond in the emulsion.",
        attribution: "Dr. Simone Richter, Founder of Richter Formulations",
      },
    ],
    relatedArticleIds: ["lead", "originals-1"],
  },
  {
    id: "originals-1",
    slug: "the-chemistry-of-conviction-inside-aris-thorne-barrier-lab",
    category: "The Originals",
    sectionId: "the-originals",
    title: "The Chemistry of Conviction: Inside Aris Thorne's Barrier Lab",
    subtitle:
      "How one biochemist spent seven years perfecting a single lipid-restoration complex without outside capital.",
    excerpt:
      "How one biochemist spent seven years perfecting a single lipid-restoration complex without outside capital.",
    author: "Nadia Okafor",
    authorRole: "Senior Editor",
    readTime: "9 min read",
    date: "Aug 27, 2026",
    image: "/images/founder-2.png",
    heroCaption: "Dr. Thorne reviewing spectroscopic readings.",
    heroCredit: "Thorne Archives",
    content: [
      {
        type: "paragraph",
        text: "Patience has become the rarest ingredient in the modern beauty economy. Dr. Aris Thorne built his reputation by refusing to rush.",
      },
      {
        type: "paragraph",
        text: "While competitors launched quarterly SKUs to satisfy retail partners, Thorne focused on replicating the exact 3:1:1 physiological ratio of ceramides, cholesterol, and free fatty acids native to human skin.",
      },
    ],
    relatedArticleIds: ["originals-featured", "lead"],
  },
  {
    id: "originals-2",
    slug: "beyond-the-venture-cycle-bootstrapped-permanence",
    category: "The Originals",
    sectionId: "the-originals",
    title: "Beyond the Venture Cycle: Why Three Founders Chose Bootstrapped Permanence",
    subtitle:
      "In an era obsessed with rapid exits, these operators prove that deliberate, slow-growth models build lasting brand equity.",
    excerpt:
      "In an era obsessed with rapid exits, these operators prove that deliberate, slow-growth models build lasting brand equity.",
    author: "Julian Mercer",
    authorRole: "Contributing Editor",
    readTime: "8 min read",
    date: "Aug 25, 2026",
    image: "/images/story-invest.png",
    heroCaption: "Workshop dialogue in Copenhagen.",
    heroCredit: "TBO Photography",
    content: [
      {
        type: "paragraph",
        text: "When venture capital flooded consumer goods in 2020, hyper-growth became the default mandate. Now, founders are discovering the quiet power of organic profitability.",
      },
      {
        type: "paragraph",
        text: "By maintaining 100% equity ownership, these operators protect their formulation budgets from quarterly financial pressures.",
      },
    ],
    relatedArticleIds: ["originals-featured", "originals-1"],
  },
  {
    id: "originals-3",
    slug: "the-scent-architect-rebuilding-heritage-extraction-in-grasse",
    category: "The Originals",
    sectionId: "the-originals",
    title: "The Scent Architect: Rebuilding Heritage Extraction in Grasse",
    subtitle:
      "Master perfumer Laurent Vane is reviving 19th-century cold enfleurage to capture botanical nuances lost to industrial solvent extraction.",
    excerpt:
      "Master perfumer Laurent Vane is reviving 19th-century cold enfleurage to capture botanical nuances lost to industrial solvent extraction.",
    author: "Marcella Dubois",
    authorRole: "Fragrance Columnist",
    readTime: "10 min read",
    date: "Aug 22, 2026",
    image: "/images/story-brand.png",
    heroCaption: "Jasminum grandiflorum harvested at dawn in Provence.",
    heroCredit: "Studio Dubois",
    content: [
      {
        type: "paragraph",
        text: "In the hills above Cannes, artisan extraction methods are unlocking scents that synthetic chemistry has never been able to replicate.",
      },
      {
        type: "paragraph",
        text: "Laurent Vane's atelier is a living laboratory where historic technique meets modern chromatography.",
      },
    ],
    relatedArticleIds: ["originals-featured", "originals-2"],
  },
  {
    id: "originals-4",
    slug: "clinical-precision-raw-sourcing-formulation-maeve-lin",
    category: "The Originals",
    sectionId: "the-originals",
    title: "Clinical Precision, Raw Sourcing: The Formulation Philosophy of Maeve Lin",
    subtitle:
      "Merging botanical wildcrafting with high-potency cellular actives, Lin is proving clean formulation doesn't require clinical compromise.",
    excerpt:
      "Merging botanical wildcrafting with high-potency cellular actives, Lin is proving clean formulation doesn't require clinical compromise.",
    author: "Sofia Al-Mansoor",
    authorRole: "Editorial Contributor",
    readTime: "7 min read",
    date: "Aug 18, 2026",
    image: "/images/story-culture.png",
    heroCaption: "Field testing cold-pressed alpine extracts.",
    heroCredit: "Lin Laboratories",
    content: [
      {
        type: "paragraph",
        text: "For Maeve Lin, efficacy begins with soil biodiversity and ends in the clinical assay chamber.",
      },
      {
        type: "paragraph",
        text: "Her approach proves that sustainably harvested alpine botanicals can outperform standard synthetic isolates in in-vitro barrier tests.",
      },
    ],
    relatedArticleIds: ["originals-1", "originals-featured"],
  },
]

// ----------------------------------------------------------------------
// 2. THE EDIT
// ----------------------------------------------------------------------

export const theEditArticles: Article[] = [
  {
    id: "edit-featured",
    slug: "the-ten-formulations-that-defined-cosmetic-chemistry",
    category: "The Edit",
    sectionId: "the-edit",
    title: "The Ten Formulations That Defined Cosmetic Chemistry This Year",
    subtitle:
      "From lipid membranes to bio-peptide chains, our editorial team tests, dissects, and ranks the most technically ambitious beauty releases of the season.",
    excerpt:
      "From lipid membranes to bio-peptide chains, our editorial team tests, dissects, and ranks the most technically ambitious beauty releases of the season.",
    author: "Marcella Dubois",
    authorRole: "Fragrance & Product Editor",
    readTime: "11 min read",
    date: "Aug 30, 2026",
    image: "/images/story-brand.png",
    heroCaption: "Bench tests of biocompatible lipid emulsions in our Paris testing studio.",
    heroCredit: "TBO Testing Bureau",
    isFeaturedInSection: true,
    content: [
      {
        type: "paragraph",
        text: "Every year, thousands of new cosmetic bottles enter retail channels with grand promises. Very few represent authentic chemical innovation.",
      },
      {
        type: "paragraph",
        text: "Our annual Edit highlights the formulations where biochemists broke new ground in delivery systems, stability preservation, and targeted tissue permeability.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Criteria for Formulation Excellence",
      },
      {
        type: "paragraph",
        text: "We evaluate products along four rigorous vectors: molecular encapsulation stability, biocompatibility with the lipid matrix, environmental sourcing integrity, and independent clinical validation.",
      },
      {
        type: "pullquote",
        quote: "True formulation excellence doesn't shout through neon packaging. It performs quietly on cellular biology.",
        attribution: "Marcella Dubois, The Beauty Originals",
      },
    ],
    relatedArticleIds: ["story-niche-fragrance", "edit-1"],
  },
  {
    id: "story-niche-fragrance",
    slug: "the-quiet-ascendance-of-micro-fragrance-houses",
    category: "The Edit",
    sectionId: "the-edit",
    title: "The Quiet Ascendance of Micro-Fragrance Houses",
    subtitle:
      "Why discerning olfactory collectors are abandoning heritage perfume counters in favor of hyper-niche olfactory artisans.",
    excerpt:
      "Why discerning olfactory collectors are abandoning heritage perfume counters in favor of hyper-niche olfactory artisans.",
    author: "Marcella Dubois",
    authorRole: "Fragrance & Culture Columnist",
    readTime: "10 min read",
    date: "Aug 21, 2026",
    image: "/images/story-brand.png",
    heroCaption: "Rare botanical absolutes maturing in bespoke amber glass flagons.",
    heroCredit: "Studio Dubois",
    content: [
      {
        type: "paragraph",
        text: "In an industry once dominated by synthetic standard bases, independent perfumers are leading a renaissance in olfactory complexity.",
      },
      {
        type: "paragraph",
        text: "By working with small-lot extractions and unexpected resin notes, these boutique creators offer an intimacy that mass luxury cannot replicate.",
      },
    ],
    relatedArticleIds: ["edit-featured", "edit-2"],
  },
  {
    id: "edit-1",
    slug: "the-barrier-restoration-serums-dermatologists-prescribe",
    category: "The Edit",
    sectionId: "the-edit",
    title: "The Barrier Restoration Serums Dermatologists Actually Prescribe",
    subtitle:
      "A definitive guide to the ceramides, ectoin complexes, and physiological lipid ratios resetting compromised skin.",
    excerpt:
      "A definitive guide to the ceramides, ectoin complexes, and physiological lipid ratios resetting compromised skin.",
    author: "Nadia Okafor",
    authorRole: "Senior Editor",
    readTime: "8 min read",
    date: "Aug 23, 2026",
    image: "/images/story-tech.png",
    heroCaption: "Lipid suspension under microscopic phase contrast.",
    heroCredit: "Clinical Image Archives",
    content: [
      {
        type: "paragraph",
        text: "When skin barriers fracture under the assault of aggressive peeling agents and environmental pollution, gentle physiological lipids are the only true antidote.",
      },
      {
        type: "paragraph",
        text: "We tested eight dermatological barrier serums over six weeks to identify the most efficacious molecular blends.",
      },
    ],
    relatedArticleIds: ["edit-featured", "story-niche-fragrance"],
  },
  {
    id: "edit-2",
    slug: "clean-color-cosmetics-that-rival-conventional-pigments",
    category: "The Edit",
    sectionId: "the-edit",
    title: "Clean Color Cosmetics That Finally Rival Conventional Pigments",
    subtitle:
      "How mineral micronization and plant ester binders closed the performance gap for high-coverage formulations.",
    excerpt:
      "How mineral micronization and plant ester binders closed the performance gap for high-coverage formulations.",
    author: "Elena Rostova",
    authorRole: "Features Editor",
    readTime: "6 min read",
    date: "Aug 19, 2026",
    image: "/images/story-marketing.png",
    heroCaption: "Precision pigment grinding in a clean cosmetic lab.",
    heroCredit: "TBO Archives",
    content: [
      {
        type: "paragraph",
        text: "For years, clean makeup struggled with wear-time and color payoff. Breakthrough ester chemistry has permanently erased that compromise.",
      },
    ],
    relatedArticleIds: ["edit-featured", "edit-3"],
  },
  {
    id: "edit-3",
    slug: "clinical-microcurrent-devices-lab-testing-breakdown",
    category: "The Edit",
    sectionId: "the-edit",
    title: "Clinical Microcurrent Devices: The Lab Testing Breakdown",
    subtitle:
      "We put five leading at-home facial toning devices through 60 days of clinical dermascan measurement.",
    excerpt:
      "We put five leading at-home facial toning devices through 60 days of clinical dermascan measurement.",
    author: "Julian Mercer",
    authorRole: "Science & Innovation Lead",
    readTime: "9 min read",
    date: "Aug 16, 2026",
    image: "/images/story-invest.png",
    heroCaption: "Microcurrent waveform calibration diagnostics.",
    heroCredit: "BioTech Diagnostics",
    content: [
      {
        type: "paragraph",
        text: "At-home beauty technology often borders on pseudo-science. Our objective laboratory measurements reveal what genuinely works.",
      },
    ],
    relatedArticleIds: ["edit-featured", "edit-1"],
  },
  {
    id: "edit-4",
    slug: "the-cold-processed-hair-oils-transforming-scalp-health",
    category: "The Edit",
    sectionId: "the-edit",
    title: "The Cold-Processed Hair Oils Transforming Scalp Health",
    subtitle:
      "Why unrefined botanical lipids with intact polyphenol profiles are replacing silicone-heavy serums.",
    excerpt:
      "Why unrefined botanical lipids with intact polyphenol profiles are replacing silicone-heavy serums.",
    author: "Sofia Al-Mansoor",
    authorRole: "Editorial Contributor",
    readTime: "7 min read",
    date: "Aug 14, 2026",
    image: "/images/founder-1.png",
    heroCaption: "Cold-press extraction of meadowfoam and marula seed oils.",
    heroCredit: "Studio Vignelli",
    content: [
      {
        type: "paragraph",
        text: "Scalp care has evolved into facial skincare for the follicular ecosystem. These unrefined oils lead the movement.",
      },
    ],
    relatedArticleIds: ["edit-featured", "story-niche-fragrance"],
  },
]

// ----------------------------------------------------------------------
// 3. BRAND STORIES
// ----------------------------------------------------------------------

export const brandStoriesArticles: Article[] = [
  {
    id: "brand-featured",
    slug: "building-the-anti-dtc-beauty-brand-studio-vignelli",
    category: "Brand Stories",
    sectionId: "brand-stories",
    title: "Building the Anti-DTC Beauty Brand: The Rise of Studio Vignelli",
    subtitle:
      "Rejecting performance marketing, hyper-packaged unboxing, and venture capital to build a profitable, artisanal skincare staple.",
    excerpt:
      "Rejecting performance marketing, hyper-packaged unboxing, and venture capital to build a profitable, artisanal skincare staple.",
    author: "Julian Mercer",
    authorRole: "Business & Strategy Lead",
    readTime: "12 min read",
    date: "Aug 28, 2026",
    image: "/images/founder-2.png",
    heroCaption: "Studio Vignelli's glass packaging atelier in Milan.",
    heroCredit: "Vignelli Media / TBO",
    isFeaturedInSection: true,
    content: [
      {
        type: "paragraph",
        text: "When direct-to-consumer playbook playbooks became bloated with customer acquisition costs and disposable packaging, Studio Vignelli chose an opposite path.",
      },
      {
        type: "paragraph",
        text: "By focusing entirely on repeatable formulas, apothecary-grade amber glass, and intimate word-of-mouth distribution, the founders built an enduring brand with 84% repeat customer retention.",
      },
      {
        type: "heading",
        level: 2,
        text: "Unit Economics Over Vanity Growth",
      },
      {
        type: "paragraph",
        text: "The brand's financials stand as a rebuke to the growth-at-all-costs doctrine that defined early 2020s venture-backed beauty.",
      },
      {
        type: "pullquote",
        quote: "If your customer only buys because of a discount code, you do not have a brand. You have a transaction engine.",
        attribution: "Marco Vignelli, Co-founder",
      },
    ],
    relatedArticleIds: ["brand-1", "brand-2"],
  },
  {
    id: "brand-1",
    slug: "how-a-tokyo-apothecary-scaled-without-losing-its-formulations",
    category: "Brand Stories",
    sectionId: "brand-stories",
    title: "How a Tokyo Apothecary Scaled Without Losing Its Sacred Formulations",
    subtitle:
      "Inside the patient, twenty-year global rollout of one of Ginza’s most revered botanical skincare lineages.",
    excerpt:
      "Inside the patient, twenty-year global rollout of one of Ginza’s most revered botanical skincare lineages.",
    author: "Elena Rostova",
    authorRole: "Features Editor",
    readTime: "10 min read",
    date: "Aug 26, 2026",
    image: "/images/story-culture.png",
    heroCaption: "Botanical drying racks in Ginza, Tokyo.",
    heroCredit: "Tokyo Dispatch",
    content: [
      {
        type: "paragraph",
        text: "Scaling Japanese botanical formulations for international markets without sacrificing fresh batching requires exceptional discipline.",
      },
    ],
    relatedArticleIds: ["brand-featured", "brand-3"],
  },
  {
    id: "brand-2",
    slug: "the-capital-trap-when-high-valuations-break-beauty-brands",
    category: "Brand Stories",
    sectionId: "brand-stories",
    title: "The Capital Trap: When High Valuations Break Beauty Brands",
    subtitle:
      "An unvarnished economic post-mortem on why aggressive revenue targets frequently dilute product integrity.",
    excerpt:
      "An unvarnished economic post-mortem on why aggressive revenue targets frequently dilute product integrity.",
    author: "Nadia Okafor",
    authorRole: "Senior Editor",
    readTime: "9 min read",
    date: "Aug 22, 2026",
    image: "/images/story-invest.png",
    heroCaption: "M&A advisory meeting in London.",
    heroCredit: "Financial Post Archive",
    content: [
      {
        type: "paragraph",
        text: "Too much capital too early is often more lethal to a beauty house than bootstrapping constraints. We examine three cautionary tales.",
      },
    ],
    relatedArticleIds: ["brand-featured", "brand-1"],
  },
  {
    id: "brand-3",
    slug: "from-kitchen-infusions-to-paris-boutiques-maison-alma",
    category: "Brand Stories",
    sectionId: "brand-stories",
    title: "From Kitchen Infusions to Paris Boutiques: The Story of Maison Alma",
    subtitle:
      "Founder Claire Dupont on maintaining 100% supply chain provenance while expanding into luxury department stores.",
    excerpt:
      "Founder Claire Dupont on maintaining 100% supply chain provenance while expanding into luxury department stores.",
    author: "Marcella Dubois",
    authorRole: "Fragrance Columnist",
    readTime: "8 min read",
    date: "Aug 18, 2026",
    image: "/images/story-brand.png",
    heroCaption: "Boutique showcase on Rue Saint-Honoré.",
    heroCredit: "Maison Alma Press",
    content: [
      {
        type: "paragraph",
        text: "Claire Dupont’s journey from hand-pressing lavender oils in Provence to commanding shelf space at Le Bon Marché.",
      },
    ],
    relatedArticleIds: ["brand-featured", "brand-4"],
  },
  {
    id: "brand-4",
    slug: "the-supply-chain-innovators-powering-next-gen-cosmetics",
    category: "Brand Stories",
    sectionId: "brand-stories",
    title: "The Supply Chain Innovators Powering Next-Generation Cosmetics",
    subtitle:
      "Meet the specialized contract manufacturing houses investing in micro-batch bioreactors for indie founders.",
    excerpt:
      "Meet the specialized contract manufacturing houses investing in micro-batch bioreactors for indie founders.",
    author: "Sofia Al-Mansoor",
    authorRole: "Editorial Contributor",
    readTime: "7 min read",
    date: "Aug 15, 2026",
    image: "/images/story-tech.png",
    heroCaption: "Automated micro-filling lines in northern Italy.",
    heroCredit: "TechPack Labs",
    content: [
      {
        type: "paragraph",
        text: "Behind every breakout indie brand stands a modern supply chain partner willing to engineer flexible minimum order quantities.",
      },
    ],
    relatedArticleIds: ["brand-featured", "brand-2"],
  },
  {
    id: "brand-5",
    slug: "the-packaging-revolution-glass-aluminum-dissolvable-films",
    category: "Brand Stories",
    sectionId: "brand-stories",
    title: "The Packaging Revolution: Glass, Aluminum, and Dissolvable Films",
    subtitle:
      "How pioneering eco-luxury brands eliminated post-consumer plastic without compromising premium tactile weight.",
    excerpt:
      "How pioneering eco-luxury brands eliminated post-consumer plastic without compromising premium tactile weight.",
    author: "Julian Mercer",
    authorRole: "Science & Innovation Lead",
    readTime: "8 min read",
    date: "Aug 12, 2026",
    image: "/images/founder-1.png",
    heroCaption: "Recyclable aluminum pumps and heavyweight opal glass vessels.",
    heroCredit: "Studio Vignelli",
    content: [
      {
        type: "paragraph",
        text: "Sustainable packaging has moved beyond drab cardboard into sculpted aluminum and heirloom glass artifacts.",
      },
    ],
    relatedArticleIds: ["brand-featured", "brand-1"],
  },
]

// ----------------------------------------------------------------------
// 4. BEAUTY CULTURE
// ----------------------------------------------------------------------

export const beautyCultureArticles: Article[] = [
  {
    id: "culture-featured",
    slug: "the-aesthetic-fatigue-of-the-12-step-routine",
    category: "Beauty Culture",
    sectionId: "beauty-culture",
    title: "The Aesthetic Fatigue of the 12-Step Routine",
    subtitle:
      "Why consumers are abandoning maximalist skincare regimens in search of biological minimalism, intuitive habits, and restorative calm.",
    excerpt:
      "Why consumers are abandoning maximalist skincare regimens in search of biological minimalism, intuitive habits, and restorative calm.",
    author: "Sofia Al-Mansoor",
    authorRole: "Culture & Trends Editor",
    readTime: "11 min read",
    date: "Aug 29, 2026",
    image: "/images/story-culture.png",
    heroCaption: "Minimalist vanity ritual captured in Berlin.",
    heroCredit: "Photo by Sofia Al-Mansoor",
    isFeaturedInSection: true,
    content: [
      {
        type: "paragraph",
        text: "For five years, skincare culture was dictated by consumption: multi-layered toners, overlapping acids, and intricate morning rituals that required thirty minutes of bathroom discipline.",
      },
      {
        type: "paragraph",
        text: "Today, dermatologist offices are flooded with patients suffering from contact dermatitis caused by active ingredient overload. The cultural pendulum has swung decisively toward biological restraint.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Rise of Skin Fasting and Barrier Respect",
      },
      {
        type: "paragraph",
        text: "Consumers are discovering that supporting the skin’s innate metabolic resilience produces healthier outcomes than bombarding it with competing actives.",
      },
      {
        type: "pullquote",
        quote: "Skin is a living organ, not a kitchen countertop to be stripped, disinfected, and polished every twelve hours.",
        attribution: "Dr. Anya Larson, Dermatologist & Author",
      },
    ],
    relatedArticleIds: ["culture-1", "culture-2"],
  },
  {
    id: "culture-1",
    slug: "the-new-luxury-is-ingredient-provenance-not-gold-leaf",
    category: "Beauty Culture",
    sectionId: "beauty-culture",
    title: "The New Luxury is Ingredient Provenance, Not Gold Leaf",
    subtitle:
      "How modern high-net-worth consumers shifted from ostentatious packaging to verifiable biodynamic agriculture.",
    excerpt:
      "How modern high-net-worth consumers shifted from ostentatious packaging to verifiable biodynamic agriculture.",
    author: "Nadia Okafor",
    authorRole: "Senior Editor",
    readTime: "8 min read",
    date: "Aug 27, 2026",
    image: "/images/story-brand.png",
    heroCaption: "Biodynamic calendula harvesting at dawn in Tuscany.",
    heroCredit: "Estate Vignelli",
    content: [
      {
        type: "paragraph",
        text: "True luxury in 2026 is knowing the GPS coordinates of the soil where your rosehip oil was cold-pressed.",
      },
    ],
    relatedArticleIds: ["culture-featured", "culture-3"],
  },
  {
    id: "culture-2",
    slug: "dermatological-nihilism-why-we-over-exfoliate",
    category: "Beauty Culture",
    sectionId: "beauty-culture",
    title: "Dermatological Nihilism: Why We Over-Exfoliate Our Skin",
    subtitle:
      "Psychologists and dermatologists unpack the anxiety cycle created by algorithmic skin perfection standards.",
    excerpt:
      "Psychologists and dermatologists unpack the anxiety cycle created by algorithmic skin perfection standards.",
    author: "Elena Rostova",
    authorRole: "Features Editor",
    readTime: "9 min read",
    date: "Aug 24, 2026",
    image: "/images/story-marketing.png",
    heroCaption: "Social media visual analysis of filter algorithms.",
    heroCredit: "Culture Lab Berlin",
    content: [
      {
        type: "paragraph",
        text: "The quest for poreless glass skin created an epidemic of sensitized skin barriers driven by algorithmic hyper-scrutiny.",
      },
    ],
    relatedArticleIds: ["culture-featured", "culture-1"],
  },
  {
    id: "culture-3",
    slug: "the-scent-of-memory-olfactory-art-replaced-traditional-perfumery",
    category: "Beauty Culture",
    sectionId: "beauty-culture",
    title: "The Scent of Memory: How Olfactory Art Replaced Traditional Perfumery",
    subtitle:
      "Fragrance as narrative fiction — why evocative notes of rain, ozone, and aged paper are dominating modern scent trends.",
    excerpt:
      "Fragrance as narrative fiction — why evocative notes of rain, ozone, and aged paper are dominating modern scent trends.",
    author: "Marcella Dubois",
    authorRole: "Fragrance Columnist",
    readTime: "10 min read",
    date: "Aug 20, 2026",
    image: "/images/founder-2.png",
    heroCaption: "Bespoke perfume compounding in Grasse.",
    heroCredit: "Studio Dubois",
    content: [
      {
        type: "paragraph",
        text: "Perfume is no longer worn to seduce strangers; it is worn to transport the wearer to private sensory memories.",
      },
    ],
    relatedArticleIds: ["culture-featured", "culture-4"],
  },
  {
    id: "culture-4",
    slug: "longevity-spaces-rise-of-biotech-wellness-sanctuaries",
    category: "Beauty Culture",
    sectionId: "beauty-culture",
    title: "Longevity Spaces: The Rise of Biotech Wellness Sanctuaries",
    subtitle:
      "Inside the ultra-exclusive European clinics combining cryotherapy, exosome treatments, and circadian therapy.",
    excerpt:
      "Inside the ultra-exclusive European clinics combining cryotherapy, exosome treatments, and circadian therapy.",
    author: "Julian Mercer",
    authorRole: "Science & Innovation Lead",
    readTime: "7 min read",
    date: "Aug 17, 2026",
    image: "/images/hero-feature.png",
    heroCaption: "Circadian wellness suite in Zurich.",
    heroCredit: "Longevity Sanctuary Press",
    content: [
      {
        type: "paragraph",
        text: "The medical spa has transformed into a high-tech longevity sanctuary where cellular regeneration replaces standard facials.",
      },
    ],
    relatedArticleIds: ["culture-featured", "culture-2"],
  },
  {
    id: "culture-5",
    slug: "cultural-renaissance-of-regional-botanical-rituals",
    category: "Beauty Culture",
    sectionId: "beauty-culture",
    title: "The Cultural Renaissance of Regional Botanical Rituals",
    subtitle:
      "Exploring how ancestral beauty wisdom from Oaxaca to Hokkaido is informing cutting-edge cosmetic science.",
    excerpt:
      "Exploring how ancestral beauty wisdom from Oaxaca to Hokkaido is informing cutting-edge cosmetic science.",
    author: "Sofia Al-Mansoor",
    authorRole: "Culture & Trends Editor",
    readTime: "8 min read",
    date: "Aug 13, 2026",
    image: "/images/founder-1.png",
    heroCaption: "Ancestral botanical maceration methods in Oaxaca.",
    heroCredit: "Heritage Botanical Project",
    content: [
      {
        type: "paragraph",
        text: "Modern cosmetic chemists are rediscovering that ancestral botanical wisdom often anticipated contemporary clinical findings by centuries.",
      },
    ],
    relatedArticleIds: ["culture-featured", "culture-1"],
  },
]

// ----------------------------------------------------------------------
// 5. BEHIND BEAUTY
// ----------------------------------------------------------------------

export const behindBeautyArticles: Article[] = [
  {
    id: "story-biotech",
    slug: "the-fermentation-revolution-in-cellular-skincare",
    category: "Behind Beauty",
    sectionId: "behind-beauty",
    title: "The Fermentation Revolution in Cellular Skincare",
    subtitle:
      "How precision bio-fermentation is unlocking higher ingredient potency while slashing cosmetic carbon footprints.",
    excerpt:
      "How precision bio-fermentation is unlocking higher ingredient potency while slashing cosmetic carbon footprints.",
    author: "Julian Mercer",
    authorRole: "Science & Innovation Lead",
    readTime: "12 min read",
    date: "Aug 29, 2026",
    image: "/images/story-tech.png",
    heroCaption: "Bioreactor harvesting vats at the GreenBio fermentation facility in Lyon.",
    heroCredit: "GreenBio Media",
    isFeaturedInSection: true,
    content: [
      {
        type: "paragraph",
        text: "Bio-fermentation is rapidly becoming the undisputed gold standard for clean, active cosmetic formulations across international research centers.",
      },
      {
        type: "paragraph",
        text: "By utilizing micro-organisms to break down molecular structures into smaller, bioavailable peptide chains, chemists can achieve clinical penetration rates that standard raw extracts simply cannot match.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Bioavailability Advantage",
      },
      {
        type: "paragraph",
        text: "Traditional botanical extracts often feature large molecular weights that sit uselessly atop the stratum corneum. Fermentation metabolizes these compounds into bio-compatible nutrients that integrate natively into cellular lipid bilayers.",
      },
      {
        type: "pullquote",
        quote: "We are no longer harvesting fields of plants to extract trace actives. We are programming micro-organisms to brew the exact molecular isomers human cells need.",
        attribution: "Julian Mercer, The Beauty Originals",
      },
    ],
    relatedArticleIds: ["behind-1", "behind-2"],
  },
  {
    id: "behind-1",
    slug: "mapping-the-skin-microbiome-next-frontier-anti-inflammatory",
    category: "Behind Beauty",
    sectionId: "behind-beauty",
    title: "Mapping the Skin Microbiome: The Next Frontier in Anti-Inflammatory Care",
    subtitle:
      "Why living probiotic lysates and prebiotics are replacing harsh antibacterial actives in acne and barrier treatments.",
    excerpt:
      "Why living probiotic lysates and prebiotics are replacing harsh antibacterial actives in acne and barrier treatments.",
    author: "Julian Mercer",
    authorRole: "Science & Innovation Lead",
    readTime: "9 min read",
    date: "Aug 25, 2026",
    image: "/images/hero-feature.png",
    heroCaption: "Metagenomic sequencing of cutaneous bacterial colonies.",
    heroCredit: "Microbiome Analytics Lab",
    content: [
      {
        type: "paragraph",
        text: "Eradicating bacteria on the skin surface is a flawed paradigm. Modern biology focuses on cultivating diverse, symbiotic microbial colonies.",
      },
    ],
    relatedArticleIds: ["story-biotech", "behind-3"],
  },
  {
    id: "behind-2",
    slug: "bioactive-peptides-molecular-mechanics-collagen-synthesis",
    category: "Behind Beauty",
    sectionId: "behind-beauty",
    title: "Bioactive Peptides: The Molecular Mechanics of Collagen Synthesis",
    subtitle:
      "Dr. Elena Rostova breaks down signal peptides, carrier peptides, and neurotransmitter inhibitors.",
    excerpt:
      "Dr. Elena Rostova breaks down signal peptides, carrier peptides, and neurotransmitter inhibitors.",
    author: "Elena Rostova",
    authorRole: "Features Editor",
    readTime: "10 min read",
    date: "Aug 22, 2026",
    image: "/images/founder-1.png",
    heroCaption: "Peptide amino acid sequence modeling software.",
    heroCredit: "Rostova Labs",
    content: [
      {
        type: "paragraph",
        text: "Not all peptides are created equal. We dissect the specific tri-peptides and copper chelates proven to trigger fibroblast activity in peer-reviewed trials.",
      },
    ],
    relatedArticleIds: ["story-biotech", "behind-1"],
  },
  {
    id: "behind-3",
    slug: "ectoin-vs-niacinamide-clinical-efficacy-showdown",
    category: "Behind Beauty",
    sectionId: "behind-beauty",
    title: "Ectoin vs. Niacinamide: The Clinical Efficacy Showdown",
    subtitle:
      "An evidence-based comparison of cellular hydration, environmental protection, and pigmentation modulation.",
    excerpt:
      "An evidence-based comparison of cellular hydration, environmental protection, and pigmentation modulation.",
    author: "Nadia Okafor",
    authorRole: "Senior Editor",
    readTime: "8 min read",
    date: "Aug 19, 2026",
    image: "/images/founder-2.png",
    heroCaption: "Osmoprotectant crystallization under polarized light.",
    heroCredit: "Geneva BioTesting",
    content: [
      {
        type: "paragraph",
        text: "Ectoin is rapidly dethroning niacinamide as the dermatologist’s favorite multi-tasking active. We look at the clinical comparative data.",
      },
    ],
    relatedArticleIds: ["story-biotech", "behind-4"],
  },
  {
    id: "behind-4",
    slug: "green-chemistry-upcycled-botanicals-luxury-formulations",
    category: "Behind Beauty",
    sectionId: "behind-beauty",
    title: "Green Chemistry: Upcycled Botanical Byproducts in Luxury Formulations",
    subtitle:
      "How coffee silverskins, citrus peel waxes, and spent wine pomace are creating high-performance actives.",
    excerpt:
      "How coffee silverskins, citrus peel waxes, and spent wine pomace are creating high-performance actives.",
    author: "Sofia Al-Mansoor",
    authorRole: "Editorial Contributor",
    readTime: "7 min read",
    date: "Aug 16, 2026",
    image: "/images/story-brand.png",
    heroCaption: "Supercritical CO2 extraction of agricultural side-streams.",
    heroCredit: "GreenChem Collective",
    content: [
      {
        type: "paragraph",
        text: "Upcycling in beauty has evolved from a marketing gimmick into serious raw material science with exceptional antioxidant potency.",
      },
    ],
    relatedArticleIds: ["story-biotech", "behind-2"],
  },
  {
    id: "behind-5",
    slug: "the-limits-of-transdermal-delivery-what-penetrates-skin",
    category: "Behind Beauty",
    sectionId: "behind-beauty",
    title: "The Limits of Transdermal Delivery: What Actually Penetrates the Skin Barrier?",
    subtitle:
      "Cutting through marketing mythology to examine liposomes, nano-emulsions, and encapsulation systems.",
    excerpt:
      "Cutting through marketing mythology to examine liposomes, nano-emulsions, and encapsulation systems.",
    author: "Julian Mercer",
    authorRole: "Science & Innovation Lead",
    readTime: "9 min read",
    date: "Aug 11, 2026",
    image: "/images/story-invest.png",
    heroCaption: "Franz diffusion cell testing apparatus for skin penetration.",
    heroCredit: "Dermal Permeation Lab",
    content: [
      {
        type: "paragraph",
        text: "The stratum corneum is designed to keep external chemicals out. Here is what physical chemistry says about how molecules actually get through.",
      },
    ],
    relatedArticleIds: ["story-biotech", "behind-3"],
  },
]

// ----------------------------------------------------------------------
// 6. THE ORIGINAL ROUTINE
// ----------------------------------------------------------------------

export const theOriginalRoutineArticles: Article[] = [
  {
    id: "story-founder-routine",
    slug: "inside-the-real-routines-of-beauty-innovators",
    category: "The Original Routine",
    sectionId: "the-original-routine",
    title: "Inside the Real Routines of Beauty Innovators",
    subtitle:
      "Six pioneering cosmetic chemists share the unvarnished morning and evening rituals they actually swear by.",
    excerpt:
      "Six pioneering cosmetic chemists share the unvarnished morning and evening rituals they actually swear by.",
    author: "Sofia Al-Mansoor",
    authorRole: "Editorial Contributor",
    readTime: "11 min read",
    date: "Aug 29, 2026",
    image: "/images/story-marketing.png",
    heroCaption: "Everyday essentials on the testing vanity of chemist Dr. Anya Larson.",
    heroCredit: "The Beauty Originals",
    isFeaturedInSection: true,
    content: [
      {
        type: "paragraph",
        text: "Beyond the commercial noise, what do the people who formulate skincare actually put on their own skin every morning?",
      },
      {
        type: "paragraph",
        text: "We spent a week documenting the personal medicine cabinets and vanity rituals of six leading formulation chemists across Europe and North America.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Common Thread: Fewer Actives, Better Formulations",
      },
      {
        type: "paragraph",
        text: "Unsurprisingly, none of the formulators used more than four products in a single session. Their priority is always physiological harmony over trendy active stacking.",
      },
      {
        type: "pullquote",
        quote: "When you know how raw ingredients behave under ultraviolet radiation and oxygen exposure, your routine becomes radically simplified.",
        attribution: "Dr. Anya Larson, Cosmetic Chemist",
      },
    ],
    relatedArticleIds: ["routine-1", "routine-2"],
  },
  {
    id: "routine-1",
    slug: "the-evening-routine-of-a-seoul-dermatologist",
    category: "The Original Routine",
    sectionId: "the-original-routine",
    title: "The Strict, Science-Backed Evening Routine of a Seoul Dermatologist",
    subtitle:
      "Dr. Min-Jun Park walks through his double-cleanse strategy, micro-retinoid protocol, and ceramide lock.",
    excerpt:
      "Dr. Min-Jun Park walks through his double-cleanse strategy, micro-retinoid protocol, and ceramide lock.",
    author: "Sofia Al-Mansoor",
    authorRole: "Editorial Contributor",
    readTime: "8 min read",
    date: "Aug 26, 2026",
    image: "/images/founder-1.png",
    heroCaption: "Dr. Park's minimalist bathroom shelf in Gangnam.",
    heroCredit: "Seoul Skin Clinic",
    content: [
      {
        type: "paragraph",
        text: "Double-cleansing with emulsifying plant oils followed by encapsulated retinaldehyde: how Dr. Park preserves barrier integrity while accelerating cell turnover.",
      },
    ],
    relatedArticleIds: ["story-founder-routine", "routine-3"],
  },
  {
    id: "routine-2",
    slug: "three-essential-steps-stripped-down-founder-regimen",
    category: "The Original Routine",
    sectionId: "the-original-routine",
    title: "Three Essential Steps: The Stripped-Down Regimen of a Brand Founder",
    subtitle:
      "Why Chloe Delacroix threw out a thirty-product cabinet in favor of cold water, squalane, and zinc oxide.",
    excerpt:
      "Why Chloe Delacroix threw out a thirty-product cabinet in favor of cold water, squalane, and zinc oxide.",
    author: "Nadia Okafor",
    authorRole: "Senior Editor",
    readTime: "7 min read",
    date: "Aug 23, 2026",
    image: "/images/founder-2.png",
    heroCaption: "Morning light in Chloe Delacroix's Provence bathroom.",
    heroCredit: "Photo by Nadia Okafor",
    content: [
      {
        type: "paragraph",
        text: "After suffering chronic perioral dermatitis from excessive cosmetic testing, Delacroix found healing in radical routine subtraction.",
      },
    ],
    relatedArticleIds: ["story-founder-routine", "routine-1"],
  },
  {
    id: "routine-3",
    slug: "a-perfumers-morning-how-scent-sensory-rest-clears-nose",
    category: "The Original Routine",
    sectionId: "the-original-routine",
    title: "A Perfumer's Morning: How Scent Sensory Rest Clears the Nose",
    subtitle:
      "Inside master nose Henri Laurent’s scent-free waking rituals and morning botanical tea calibration.",
    excerpt:
      "Inside master nose Henri Laurent’s scent-free waking rituals and morning botanical tea calibration.",
    author: "Marcella Dubois",
    authorRole: "Fragrance Columnist",
    readTime: "9 min read",
    date: "Aug 20, 2026",
    image: "/images/story-brand.png",
    heroCaption: "Olfactory blotter calibration in Grasse.",
    heroCredit: "Studio Dubois",
    content: [
      {
        type: "paragraph",
        text: "For a master perfumer, morning begins with complete sensory neutrality: fragrance-free soap, unperfumed hydration, and twenty minutes of mindful silence.",
      },
    ],
    relatedArticleIds: ["story-founder-routine", "routine-4"],
  },
  {
    id: "routine-4",
    slug: "the-alpine-barrier-routine-for-extreme-weather",
    category: "The Original Routine",
    sectionId: "the-original-routine",
    title: "The Alpine Barrier Routine for Extreme Weather and High Altitudes",
    subtitle:
      "Formulator Astrid Lind on formulating protective balms and cold-weather occlusives in St. Moritz.",
    excerpt:
      "Formulator Astrid Lind on formulating protective balms and cold-weather occlusives in St. Moritz.",
    author: "Elena Rostova",
    authorRole: "Features Editor",
    readTime: "8 min read",
    date: "Aug 17, 2026",
    image: "/images/story-culture.png",
    heroCaption: "High-altitude barrier balm testing in the Swiss Alps.",
    heroCredit: "Lind Alpine Lab",
    content: [
      {
        type: "paragraph",
        text: "Cold winds and high UV index require lipid occlusives that prevent transepidermal water loss without clogging pores.",
      },
    ],
    relatedArticleIds: ["story-founder-routine", "routine-2"],
  },
  {
    id: "routine-5",
    slug: "the-sunday-scalp-hair-repair-ritual-editorial-stylist",
    category: "The Original Routine",
    sectionId: "the-original-routine",
    title: "The Sunday Scalp & Hair Repair Ritual of an Editorial Stylist",
    subtitle:
      "Step-by-step oil clarification, peptide bond-building, and micro-massages for restoring compromised strands.",
    excerpt:
      "Step-by-step oil clarification, peptide bond-building, and micro-massages for restoring compromised strands.",
    author: "Julian Mercer",
    authorRole: "Contributing Editor",
    readTime: "7 min read",
    date: "Aug 14, 2026",
    image: "/images/story-invest.png",
    heroCaption: "Botanical scalp massage oils and boar-bristle brush care.",
    heroCredit: "TBO Archives",
    content: [
      {
        type: "paragraph",
        text: "Editorial styling takes a severe toll on hair health. Stylist Mateo Reyes reveals his weekly intensive restoration ritual.",
      },
    ],
    relatedArticleIds: ["story-founder-routine", "routine-1"],
  },
]

// ----------------------------------------------------------------------
// COMBINED ARTICLES REPOSITORY
// ----------------------------------------------------------------------

export const articles: Article[] = [
  ...theOriginalsArticles,
  ...theEditArticles,
  ...brandStoriesArticles,
  ...beautyCultureArticles,
  ...behindBeautyArticles,
  ...theOriginalRoutineArticles,
]

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug || a.id === slug)
}

export function getRelatedArticles(currentArticleId: string): Article[] {
  const current = articles.find((a) => a.id === currentArticleId || a.slug === currentArticleId)
  if (!current) return articles.filter((a) => a.id !== "lead").slice(0, 3)

  if (current.relatedArticleIds && current.relatedArticleIds.length > 0) {
    const related = current.relatedArticleIds
      .map((id) => articles.find((a) => a.id === id || a.slug === id))
      .filter((a): a is Article => Boolean(a))
    if (related.length > 0) return related
  }

  // Fallback to same section articles or general articles
  const sameSection = articles.filter(
    (a) => (a.sectionId === current.sectionId || a.category === current.category) && a.id !== current.id
  )
  if (sameSection.length > 0) {
    return sameSection.slice(0, 3)
  }

  return articles.filter((a) => a.id !== current.id).slice(0, 3)
}

export type Section = {
  id: string
  title: string
  tagline: string
  description?: string
  image: string
}

// The six editorial verticals that structure the site.
export const sections: Section[] = [
  {
    id: "the-originals",
    title: "The Originals",
    tagline: "People shaping beauty",
    description:
      "In-depth profiles, candid dialogues, and intimate portraits of the visionary founders, cosmetic chemists, and pioneering operators redefining the global beauty landscape.",
    image: "/images/founder-1.png",
  },
  {
    id: "the-edit",
    title: "The Edit",
    tagline: "Products worth knowing about",
    description:
      "A rigorous, editorially independent curation of formulations, tools, and objects that genuinely push performance and design forward.",
    image: "/images/story-brand.png",
  },
  {
    id: "brand-stories",
    title: "Brand Stories",
    tagline: "Independent brands and their founders",
    description:
      "Deep dives into how the most distinctive modern beauty brands are conceived, funded, formulated, and scaled.",
    image: "/images/founder-2.png",
  },
  {
    id: "beauty-culture",
    title: "Beauty Culture",
    tagline: "Trends, conversations and ideas",
    description:
      "Critical analysis of aesthetic movements, sociological shifts, and the evolving rituals defining contemporary self-care.",
    image: "/images/story-culture.png",
  },
  {
    id: "behind-beauty",
    title: "Behind Beauty",
    tagline: "Ingredients, science and innovation",
    description:
      "Demystifying cellular biology, biotechnology, formulation chemistry, and the clinical breakthroughs transforming skincare.",
    image: "/images/story-tech.png",
  },
  {
    id: "the-original-routine",
    title: "The Original Routine",
    tagline: "Real routines from real people",
    description:
      "Unvarnished, step-by-step beauty rituals from industry pioneers, formulators, dermatologists, and tastemakers.",
    image: "/images/story-marketing.png",
  },
]

export function getSectionById(id: string): Section | undefined {
  return sections.find((s) => s.id === id)
}

export function getArticlesBySection(
  sectionIdOrTitle: string,
  options?: { limit?: number; offset?: number }
): Article[] {
  const normalized = sectionIdOrTitle.toLowerCase().trim()
  const matchingSection = sections.find(
    (s) => s.id.toLowerCase() === normalized || s.title.toLowerCase() === normalized
  )

  const matched = articles.filter((a) => {
    const aSectionId = (a.sectionId || "").toLowerCase().trim()
    const aCategory = a.category.toLowerCase().trim()

    if (matchingSection) {
      return (
        aSectionId === matchingSection.id.toLowerCase() ||
        aCategory === matchingSection.title.toLowerCase() ||
        (matchingSection.id === "the-originals" && a.id === "lead")
      )
    }

    return aSectionId === normalized || aCategory === normalized
  })

  if (options) {
    const { limit, offset = 0 } = options
    if (limit !== undefined) {
      return matched.slice(offset, offset + limit)
    }
  }

  return matched
}

export function getSectionArticleCount(sectionIdOrTitle: string): number {
  return getArticlesBySection(sectionIdOrTitle).length
}

export function getFeaturedArticleForSection(sectionIdOrTitle: string): Article | undefined {
  const sectionArticles = getArticlesBySection(sectionIdOrTitle)
  const explicitFeatured = sectionArticles.find((a) => a.isFeaturedInSection)
  if (explicitFeatured) return explicitFeatured
  return sectionArticles[0]
}

export type Select = {
  id: string
  label: string
  title: string
  image: string
  slug?: string
}

// TBO Selects — curated beauty discoveries.
export const tboSelects: Select[] = [
  {
    id: "s1",
    label: "Skincare",
    title: "The barrier serum quietly winning over dermatologists",
    image: "/images/story-tech.png",
    slug: "the-barrier-restoration-serums-dermatologists-prescribe",
  },
  {
    id: "s2",
    label: "Fragrance",
    title: "A niche house redefining what a signature scent can be",
    image: "/images/story-brand.png",
    slug: "the-quiet-ascendance-of-micro-fragrance-houses",
  },
  {
    id: "s3",
    label: "Tools",
    title: "The device founders keep on their own bathroom shelves",
    image: "/images/story-invest.png",
    slug: "clinical-microcurrent-devices-lab-testing-breakdown",
  },
  {
    id: "s4",
    label: "Makeup",
    title: "Clean color that finally performs like the classics",
    image: "/images/story-marketing.png",
    slug: "clean-color-cosmetics-that-rival-conventional-pigments",
  },
]

// Navigation reflects the six editorial verticals.
export const navSections = sections.map((s) => s.title)

