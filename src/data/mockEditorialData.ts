import type { Article, FounderProfile, TrendItem } from '../types';

export const EDITORIAL_ARTICLES: Article[] = [
  {
    "id": "art-1",
    "slug": "cellular-longevity-and-the-redefinition-of-anti-aging",
    "title": "Beyond Anti-Aging: The $44 Billion Cellular Longevity Paradigm",
    "kicker": "Cover Story · Biotech & Science",
    "subtitle": "How epigenetics, NAD+ boosters, and senolytic peptides are transforming prestige skincare into an extension of regenerative medicine.",
    "excerpt": "The language of skincare has permanently shifted from cosmetic camouflage to biological optimization. As biotechnology converges with luxury beauty, founders and venture capitalists are backing cellular reprogramming over superficial radiance.",
    "content": [
      "For decades, the luxury beauty industry relied on sensory poetry and botanical metaphors. Today, the boardrooms of Paris, New York, and Seoul are dominated by molecular biologists, longevity geneticists, and computational chemists. The new frontier is not merely hydration—it is cellular resilience at the DNA repair level.",
      "At the center of this shift is the concept of \"senolytics\"—compounds designed to clear senescent \"zombie\" cells that secrete inflammatory factors into surrounding tissue. Combined with synthetic biomimetic peptides and NAD+ precursor stabilization, top-tier skincare is behaving more like clinical pharmacology than traditional cosmetics.",
      "\"Consumers no longer want to be told they are hiding years; they want biological agency,\" explains Dr. Elena Vance, Chief Scientific Officer at Geneve Biosystems. \"When a formulation can measurably activate sirtuin longevity genes and improve mitochondrial ATP production in dermal fibroblasts, the value proposition changes entirely.\"",
      "The market numbers reflect this seismic recalibration. The global longevity wellness market is projected to reach $44.2 billion by 2029, with cellular beauty representing the fastest-growing cohort. Premium consumers are readily exchanging standard $80 moisturizers for $320 targeted molecular regimens backed by peer-reviewed clinical cohorts.",
      "However, regulatory bodies in both the EU and FDA are intensifying scrutiny on structural claims. The brands that win the next decade will not be those with the most gilded packaging, but those with verifiable biophysical diagnostic tools and transparent clinical protocols."
    ],
    "category": "Biotech & Science",
    "format": "Deep Dive",
    "author": {
      "name": "Dr. Vivienne Chen",
      "role": "Editor-at-Large, Formulation & Biotech",
      "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
      "location": "Zurich / London"
    },
    "readTime": "9 min read",
    "readTimeMinutes": 9,
    "publishedAt": "October 24, 2026",
    "coverImage": "https://images.unsplash.com/photo-1512290900672-1f02e71df0a6?w=1600&auto=format&fit=crop&q=85",
    "coverImageCaption": "Photography by Studio Archiva for The Beauty Originals. Molecular bio-reactor vessel, Basel.",
    "tags": [
      "Cellular Longevity",
      "Biotech Skincare",
      "Epigenetics",
      "Prestige Beauty",
      "Venture Capital"
    ],
    "isCoverStory": true,
    "audioDuration": "8:42",
    "keyTakeaways": [
      "Senolytic peptides and NAD+ catalysts are driving prestige consumer migration from legacy luxury to biotech-backed skincare.",
      "The global longevity wellness and cellular beauty market is expanding at a 14.8% CAGR toward $44.2B by 2029.",
      "Clinical verification protocols and non-invasive epigenetic diagnostics are becoming essential table-stakes for luxury positioning."
    ],
    "pullQuote": {
      "text": "Consumers no longer seek to hide years; they demand biological agency and measurable cellular rejuvenation.",
      "attribution": "Dr. Elena Vance, CSO at Geneve Biosystems"
    },
    "metrics": [
      {
        "stat": "$44.2B",
        "label": "Projected Longevity Market 2029"
      },
      {
        "stat": "+14.8%",
        "label": "Annual Sector CAGR"
      },
      {
        "stat": "3.4x",
        "label": "Prestige Price Elasticity Multiple"
      }
    ]
  },
  {
    "id": "art-2",
    "slug": "post-influencer-era-creative-directors",
    "title": "The Death of the Drop: Why Luxury Beauty is Reclaiming the Chief Creative Officer",
    "kicker": "Brand Strategy · Market Analysis",
    "subtitle": "Fatigued by algorithmic hype-cycles and transient TikTok virality, iconic houses and indie vanguards are returning to cinematic world-building.",
    "excerpt": "After five years of micro-influencer saturation, beauty consumers are craving permanence. Brands are appointing high-fashion artistic directors to build enduring cultural artifacts rather than weekly SKU drops.",
    "content": [
      "Between 2020 and 2024, beauty marketing was governed by a relentless algorithm: brief 100 creators, seed a single hero texture, manufacture synthetic scarcity, and ride the 72-hour TikTok wave. But as return on ad spend (ROAS) collapsed and brand recall dropped to historic lows, the industry hit an existential wall.",
      "Enter the renaissance of the Chief Creative Officer. Across Paris, Milan, and Seoul, beauty houses are investing in narrative architecture. Instead of disposable unboxing clips, we are witnessing 35mm film campaigns, custom architectural retail flagships, bespoke typographic design, and olfactory installations.",
      "\"A brand built on algorithmic trends has a lifespan equal to the algorithm's refresh rate,\" notes Julian Rossi, Brand Strategist at L'Atelier Editorial. \"True luxury requires friction, taste, point of view, and a deliberate refusal to cater to the lowest common denominator.\"",
      "The financial upside of high-conviction creative direction is undeniable: customer lifetime value (LTV) increases by 42% when consumers connect with a coherent visual universe rather than a transactional influencer promotion."
    ],
    "category": "Brand Strategy",
    "format": "Deep Dive",
    "author": {
      "name": "Marcus Sterling",
      "role": "Executive Editor, Strategy & Culture",
      "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
      "location": "New York / Milan"
    },
    "readTime": "7 min read",
    "readTimeMinutes": 7,
    "publishedAt": "October 22, 2026",
    "coverImage": "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&auto=format&fit=crop&q=85",
    "coverImageCaption": "Sculptural vessel design by Studio Kyoto. Matte black ceramics & aluminum.",
    "tags": [
      "Creative Direction",
      "Luxury Branding",
      "Post-Influencer",
      "Consumer Psychology",
      "Retail Design"
    ],
    "isSecondaryLead": true,
    "audioDuration": "6:15",
    "keyTakeaways": [
      "Declining influencer ROAS is forcing brands to pivot toward cinematic, narrative-led visual identity.",
      "Customer lifetime value increases by 42% among brands with cohesive artistic world-building.",
      "Architectural flagships and bespoke packaging are replacing rapid digital SKU expansion."
    ],
    "pullQuote": {
      "text": "A brand built on algorithmic trends has a lifespan equal to the algorithm's refresh rate. True luxury requires friction and unmistakable taste.",
      "attribution": "Julian Rossi, Brand Strategist at L'Atelier Editorial"
    }
  },
  {
    "id": "art-3",
    "slug": "neurocosmetics-and-the-skin-brain-axis",
    "title": "Neurocosmetics: Can Topicals Truly Modulate Emotional Cortisol & Skin Stress?",
    "kicker": "Biotech & Science · Emerging Horizons",
    "subtitle": "Inside the psychodermatology laboratories decoding how neurotransmitters, beta-endorphins, and tactile textures alter dermal immunity.",
    "excerpt": "Skin and brain originate from the exact same embryonic layer—the ectoderm. Now, neurocosmetic formulators are synthesizing neuro-soothing neuropeptides to counteract psychogenic aging and barrier inflammation.",
    "content": [
      "The connection between chronic psychological stress and rapid skin barrier disruption is no longer a wellness platitude—it is biochemically mapped. When systemic cortisol spikes, cutaneous cortisol follows, degrading collagen matrix synthesis and stimulating pro-inflammatory cytokine cascades.",
      "Neurocosmetics represent the tactical intervention. By formulating with biomimetic neuropeptides like palmitoyl tripeptide-8 and adaptogenic micro-algae extracts that block Substance P receptors, topicals are clinically proven to dial down sensory hyper-reactivity and cortisol-induced oxidation.",
      "Leading clinical trials from the Tokyo Institute of Dermatology demonstrate that subjects applying neuro-modulating emulsions exhibited a 31% reduction in salivary cortisol after 21 days, accompanied by measurable improvements in transepidermal water retention.",
      "As consumer lifestyle pressures peak, the intersection of mental state and dermatological vitality represents a multi-billion dollar whitespace for visionary founders."
    ],
    "category": "Biotech & Science",
    "format": "Market Report",
    "author": {
      "name": "Sora Takahashi",
      "role": "Senior Science Writer",
      "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80",
      "location": "Tokyo"
    },
    "readTime": "6 min read",
    "readTimeMinutes": 6,
    "publishedAt": "October 20, 2026",
    "coverImage": "https://images.unsplash.com/photo-1617897903246-719242758050?w=1200&auto=format&fit=crop&q=85",
    "tags": [
      "Neurocosmetics",
      "Psychodermatology",
      "Cortisol Regulation",
      "Biotech",
      "Skin-Brain Axis"
    ],
    "isSecondaryLead": true,
    "audioDuration": "5:40",
    "keyTakeaways": [
      "Cutaneous cortisol spikes directly degrade dermal collagen integrity and trigger chronic micro-inflammation.",
      "Neuropeptide formulations targeting Substance P receptors show a 31% reduction in localized inflammatory markers.",
      "The neurocosmetics segment is forecast to expand by 18.2% annually as mental health aligns with prestige skincare."
    ]
  },
  {
    "id": "art-4",
    "slug": "interview-aurelia-vasquez-fermented-botanicals",
    "title": "Founder Exclusive: Aurelia Vasquez on Building a $180M Bio-Fermentation Powerhouse",
    "kicker": "Founders & Visionaries · Executive Profile",
    "subtitle": "From a single biotech incubator in Mexico City to global luxury shelves: the operational playbook behind botanically engineered fermentation.",
    "excerpt": "Aurelia Vasquez defied conventional contract manufacturing to build proprietary solid-state fermentation bioreactors. In this candid masterclass, she reveals the capital discipline and scientific rigor required to scale.",
    "content": [
      "When Aurelia Vasquez founded Botanica Enzimática in 2019, venture investors warned her that building proprietary fermentation labs was capital suicide. Conventional wisdom dictated outsourcing to white-label labs in New Jersey or South Korea.",
      "She ignored them. By harnessing native agave, prickly pear, and high-altitude Andean fungi through a patented 45-day bio-fermentation cycle, her team increased bio-available antioxidant density by 700% compared to standard cold-pressed extracts.",
      "\"Contract manufacturers give you the exact same base chassis as forty other brands on the shelf,\" Vasquez states. \"If your formulation IP is not proprietary down to the enzymatic fraction, you do not own a beauty brand; you own a marketing company.\"",
      "Today, Botanica Enzimática commands an EBITDA margin above 34%, with retail distribution in Harrods, Bergdorf Goodman, and Boon The Shop Seoul. In our two-hour conversation, Vasquez details her journey through Series B funding, clinical validation trials, and uncompromising supply chain ethics."
    ],
    "category": "Founders & Visionaries",
    "format": "Executive Interview",
    "author": {
      "name": "Camilla Moreau",
      "role": "Head of Editorial & Features",
      "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80",
      "location": "Paris"
    },
    "readTime": "11 min read",
    "readTimeMinutes": 11,
    "publishedAt": "October 18, 2026",
    "coverImage": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=1200&auto=format&fit=crop&q=85",
    "coverImageCaption": "Aurelia Vasquez in the pilot fermentation laboratory, Mexico City.",
    "tags": [
      "Founder Profile",
      "Bio-Fermentation",
      "Clean Clinical",
      "Venture Capital",
      "Proprietary IP"
    ],
    "isEditorChoice": true,
    "audioDuration": "10:30",
    "keyTakeaways": [
      "Owning proprietary fermentation labs allowed a 700% increase in active antioxidant potency over contract formulas.",
      "Maintaining in-house manufacturing enabled a 34% EBITDA margin and absolute IP defensibility.",
      "Vasquez recommends early-stage founders prioritize clinical trial data over paid social acquisition."
    ],
    "pullQuote": {
      "text": "If your formulation IP is not proprietary down to the enzymatic fraction, you do not own a beauty brand; you own a marketing company.",
      "attribution": "Aurelia Vasquez, Founder & CEO of Botanica Enzimática"
    }
  },
  {
    "id": "art-5",
    "slug": "k-beauty-3-point-zero-clinical-minimalism",
    "title": "K-Beauty 3.0: The Shift from 10-Step Novelty to Hyper-Potent Minimalist Science",
    "kicker": "Culture & Rituals · Global Dispatch",
    "subtitle": "Seoul's Gangnam district is quietly abandoning multi-step routines in favor of multi-pathway single serums engineered for barrier longevity.",
    "excerpt": "The 10-step glass skin routine that captivated the Western world in 2018 has matured. Seoul's elite dermatologists are pioneering consolidated barrier architectures with PDRN and exosome technology.",
    "content": [
      "Walk through the sleek dermatology clinics of Cheongdam-dong today and you will notice a stark shift. The elaborate 10-step rituals once synonymous with K-Beauty have been replaced by a rigorous, minimalist philosophy: \"Skin Cycling with Bio-Identical Exosomes.\"",
      "Driven by consumer skin exhaustion and hyper-sensitized barriers caused by over-exfoliation, Korean dermatological innovators are formulating single-dose, high-concentration ampoules utilizing Salmon PDRN (polydeoxyribonucleotide), c-PDRN, and plant-derived nano-vesicles.",
      "The result is a new era of Korean beauty: scientifically understated, deeply clinical, and designed for maximum biological compatibility with zero superfluous fragrance or filler.",
      "Western luxury conglomerates are racing to secure joint-venture stakes in Seoul-based bio-synthesis laboratories as global demand for Korean clinical elegance reaches an all-time high."
    ],
    "category": "Culture & Rituals",
    "format": "Deep Dive",
    "author": {
      "name": "Min-Jun Park",
      "role": "Seoul Bureau Chief",
      "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80",
      "location": "Seoul"
    },
    "readTime": "8 min read",
    "readTimeMinutes": 8,
    "publishedAt": "October 16, 2026",
    "coverImage": "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&auto=format&fit=crop&q=85",
    "tags": [
      "K-Beauty 3.0",
      "Exosomes",
      "PDRN",
      "Seoul Beauty",
      "Minimalist Skincare"
    ],
    "audioDuration": "7:12",
    "keyTakeaways": [
      "K-Beauty 3.0 rejects over-layering in favor of biocompatible single-step high-potency exosomes.",
      "Salmon PDRN and plant nano-vesicles are outperforming traditional multi-acid serums in clinical barrier repair.",
      "Prestige global M&A is shifting focus from mass Korean color cosmetics to proprietary dermatological laboratories."
    ]
  },
  {
    "id": "art-6",
    "slug": "waterless-formulations-and-circular-aluminum",
    "title": "The Zero-Water Imperative: How Anhydrous Chemistry is Decarbonizing Beauty Supply Chains",
    "kicker": "Sustainable Futures · Supply Chain Innovation",
    "subtitle": "Shipping 85% water across global oceans is no longer commercially or ecologically viable. Enter anhydrous concentrates and infinite aluminum.",
    "excerpt": "With transport emissions and water scarcity accelerating regulatory mandates in the EU and North America, visionary formulators are reinventing dry-lipid matrices and dissolvable botanical membranes.",
    "content": [
      "Traditional cosmetic creams and serums are comprised of 70% to 90% municipal water. Transporting heavy liquid formulations in single-use plastic bottles across global freight lanes represents one of beauty's most egregious carbon liabilities.",
      "A new cadre of sustainable chemists is disrupting this paradigm through waterless freeze-dried matrices, anhydrous lipid balms, and dissolvable phyto-fibers activated only at the moment of application with tap water.",
      "By eliminating water from the factory gate, product weight decreases by up to 80%, slashing transportation emissions while completely removing the need for synthetic micro-biocides and parabens.",
      "Combined with lightweight, infinitely recyclable 100% PCR aluminum vessels and refillable monolithic glass blocks, sustainable beauty is shedding its crunchy aesthetic in favor of ultra-luxe, architectural permanence."
    ],
    "category": "Sustainable Futures",
    "format": "Market Report",
    "author": {
      "name": "Helena Lindqvist",
      "role": "Sustainability & Material Science Editor",
      "avatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80",
      "location": "Stockholm"
    },
    "readTime": "6 min read",
    "readTimeMinutes": 6,
    "publishedAt": "October 14, 2026",
    "coverImage": "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=1200&auto=format&fit=crop&q=85",
    "tags": [
      "Waterless Formulations",
      "Circular Packaging",
      "Sustainable Beauty",
      "Anhydrous",
      "Supply Chain"
    ],
    "audioDuration": "5:50",
    "keyTakeaways": [
      "Anhydrous concentrates reduce freight shipping weight by up to 80%, dramatically lowering carbon footprints.",
      "Waterless chemistry eliminates the requirement for aggressive broad-spectrum preservative systems.",
      "Monolithic aluminum and refillable architectural glass are emerging as the gold standard of circular prestige design."
    ]
  },
  {
    "id": "art-7",
    "slug": "mergers-and-acquisitions-q3-market-review",
    "title": "Q3 Beauty M&A Intelligence: Strategic Conglomerates Target Clinical Haircare and Longevity Labs",
    "kicker": "Market & Trends · Private Equity Intelligence",
    "subtitle": "Valuation multiples, cross-border consolidation, and why prestige hair wellness is generating the highest EBITDA premiums.",
    "excerpt": "An exclusive breakdown of Q3 dealflow: how Estée Lauder, L'Oréal, and Puig are recalibrating their M&A portfolios toward scientifically proven scalp biology and dermatological longevity.",
    "content": [
      "The mergers and acquisitions landscape in prestige beauty has re-stabilized around rigorous financial discipline and defensible intellectual property. High-growth indie brands with unvalidated margins have seen multiples compress, while clinical skincare and trichological haircare with high repeat-purchase cohorts command 5.5x to 7.8x revenue multiples.",
      "The standout victor of 2026 is prestige scalp health. Treating the scalp as an extension of facial skin—incorporating biomimetic peptides, gentle exfoliants, and microcirculation boosters—has unlocked double-digit growth in premium department stores and specialty retail.",
      "Private equity funds are actively syndicating deals with dermatological research institutes, indicating that future brand acquisitions will resemble biotech licensing agreements rather than simple consumer packaged goods transactions."
    ],
    "category": "Market & Trends",
    "format": "Market Report",
    "author": {
      "name": "Julian Rossi",
      "role": "Senior Financial Analyst & Editor",
      "avatar": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&auto=format&fit=crop&q=80",
      "location": "London / Geneva"
    },
    "readTime": "8 min read",
    "readTimeMinutes": 8,
    "publishedAt": "October 12, 2026",
    "coverImage": "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&auto=format&fit=crop&q=85",
    "tags": [
      "M&A Intelligence",
      "Private Equity",
      "Scalp Care",
      "Valuation Multiples",
      "Beauty Business"
    ],
    "audioDuration": "7:45",
    "keyTakeaways": [
      "Prestige trichology and clinical haircare commanded the highest EBITDA transaction multiples in Q3 2026.",
      "M&A scrutiny is laser-focused on proprietary ingredient IP, high gross margins (>80%), and organic LTV.",
      "Global conglomerates are establishing internal biotech ventures to incubate science-backed brands in-house."
    ]
  },
  {
    "id": "art-8",
    "slug": "latin-american-biodiversity-and-biotech-patents",
    "title": "The Amazonian Bio-Refinery: Ethical Sourcing and High-Tech Patents in Latin American Beauty",
    "kicker": "Culture & Rituals · Ethical Sourcing",
    "subtitle": "How Brazilian and Botanical bio-innovators are pairing indigenous ethnobotanical wisdom with green chemistry extraction to empower local communities.",
    "excerpt": "Latin America is moving beyond raw commodity export. Local cosmetic scientists are securing patent protections for proprietary bioactive fractions derived from sustainably wildcrafted Bakuri, Buriti, and Cupuaçu.",
    "content": [
      "For centuries, global beauty houses extracted botanical raw materials from South America with minimal local value addition. Today, a new generation of Latin American cosmetic founders and green biochemists is reclaiming the entire value chain.",
      "By establishing high-precision ultrasonic and supercritical CO2 extraction laboratories directly within local biomes, Brazilian founders are creating standardized, patented phytosterols and lipid complexes with unmatched cell-membrane restorative properties.",
      "Crucially, these enterprises operate under fair-trade benefit-sharing models that guarantee native indigenous cooperatives 40% of net margin yield, transforming conservation from a charitable ideal into a thriving economic engine.",
      "\"We do not sell exotic folklore,\" says Dr. Mariana Silva, Founder of Selva Bio-Actives in Manaus. \"We deliver peer-reviewed molecular chemistry that happens to protect standing virgin rainforest.\""
    ],
    "category": "Culture & Rituals",
    "format": "Visual Essay",
    "author": {
      "name": "Camilla Moreau",
      "role": "Head of Editorial & Features",
      "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80",
      "location": "São Paulo / Paris"
    },
    "readTime": "7 min read",
    "readTimeMinutes": 7,
    "publishedAt": "October 10, 2026",
    "coverImage": "https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?w=1200&auto=format&fit=crop&q=85",
    "tags": [
      "Biodiversity",
      "Ethical Sourcing",
      "Green Chemistry",
      "Latin American Beauty",
      "Conservation"
    ],
    "audioDuration": "6:20",
    "keyTakeaways": [
      "Supercritical green chemistry allows local bio-refineries to capture high-value patented bioactive fractions.",
      "Direct benefit-sharing agreements with indigenous cooperatives generate sustainable income for rainforest preservation.",
      "Global luxury formulators are switching from synthetic mineral oils to bio-identical Amazonian lipid matrices."
    ]
  }
];

export const FOUNDER_SPOTLIGHTS: FounderProfile[] = [
  {
    "id": "fnd-1",
    "name": "Aurelia Vasquez",
    "brandName": "Botanica Enzimática",
    "role": "Founder & Chief Executive Officer",
    "headshot": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=85",
    "brandLogoText": "BOTANICA ENZIMÁTICA",
    "category": "Biotech & Science",
    "valuationOrRevenue": "$180M Valuation",
    "yearFounded": 2019,
    "headquarters": "Mexico City / New York",
    "shortBio": "Pioneered solid-state fermentation of native Mexican botanical bio-actives, scaling from a garage pilot reactor to global luxury distribution.",
    "quote": "If your formulation IP is not proprietary down to the enzymatic fraction, you do not own a beauty brand; you own a marketing agency.",
    "philosophy": "Scientific sovereignty. Beauty shouldn't rely on outsourced white-label chassis; every drop must be biologically distinct.",
    "metrics": [
      {
        "label": "Gross Margin",
        "value": "84%"
      },
      {
        "label": "Proprietary Patents",
        "value": "9 Global"
      },
      {
        "label": "Retail Doors",
        "value": "140+ Prestige"
      }
    ],
    "storyHighlights": [
      "Graduated with a Masters in Biochemical Engineering from UNAM before working in pharmaceutical formulation.",
      "Bootstrapped the initial 50-liter bio-reactor for 24 months before securing an oversubscribed $12M Series A.",
      "Achieved cult status among dermatologists for the flagship Micro-Ferment Barrier Nectar."
    ],
    "keyPillars": [
      "Solid-State Fermentation",
      "Proprietary Enzyme Strains",
      "100% Recyclable Monolith Glass"
    ],
    "websiteUrl": "https://thebeautyoriginals.com/founders/aurelia-vasquez"
  },
  {
    "id": "fnd-2",
    "name": "Kenzo & Mariko Tanaka",
    "brandName": "KURO Micro-Biome",
    "role": "Co-Founders & Creative Directors",
    "headshot": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=85",
    "brandLogoText": "KURO TOKYO",
    "category": "Culture & Rituals",
    "valuationOrRevenue": "$95M Revenue (2026)",
    "yearFounded": 2021,
    "headquarters": "Kyoto / Tokyo",
    "shortBio": "Merging 400-year-old Japanese hot-spring mineral fermentation traditions with high-precision dermal microbiome sequencing.",
    "quote": "True Japanese luxury is the quiet discipline of removing what is superfluous until only pure efficacy remains.",
    "philosophy": "Microbiome symbiotic equilibrium. The skin is a living ecosystem that requires nurturing, not sterilization.",
    "metrics": [
      {
        "label": "YOY Growth",
        "value": "+114%"
      },
      {
        "label": "Repeat Purchase Rate",
        "value": "68%"
      },
      {
        "label": "Global Flagships",
        "value": "4 (Kyoto, Ginza, Paris, SoHo)"
      }
    ],
    "storyHighlights": [
      "Discovered a unique strain of thermal Bacillus in an unmapped Onsen spring in Nagano prefecture.",
      "Developed a waterless delivery system housed in ceramic vessels hand-thrown by Kyoto artisans.",
      "Refused all department store wholesale until creating their signature acoustic sensory retail experience."
    ],
    "keyPillars": [
      "Thermal Ferment Lysates",
      "Ceramic Refill Architecture",
      "Sensory Slow Beauty"
    ],
    "websiteUrl": "https://thebeautyoriginals.com/founders/tanaka"
  },
  {
    "id": "fnd-3",
    "name": "Dr. Alexander Wright",
    "brandName": "Cellular Matrix Labs",
    "role": "Founder & Chief Medical Officer",
    "headshot": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=85",
    "brandLogoText": "CELLULAR MATRIX",
    "category": "Market & Trends",
    "valuationOrRevenue": "$320M Enterprise Value",
    "yearFounded": 2018,
    "headquarters": "London / Zurich",
    "shortBio": "Former craniofacial reconstructive surgeon who patented synthetic human-identical extracellular matrix scaffolding for rapid skin restoration.",
    "quote": "We don't look at skin as a canvas for makeup. We engineer structural bio-scaffolding to regenerate damaged tissue.",
    "philosophy": "Uncompromising clinical proof. Every claim backed by double-blind randomized placebos and 3D ultrasound dermoscopy.",
    "metrics": [
      {
        "label": "Clinical Trials Published",
        "value": "14"
      },
      {
        "label": "Surgeon Endorsements",
        "value": "450+ Clinics"
      },
      {
        "label": "EBITDA Margin",
        "value": "38%"
      }
    ],
    "storyHighlights": [
      "Invented the Matrix-9 signaling peptide while treating traumatic dermal wounds at St. Thomas' Hospital London.",
      "Transitioned clinical wound healing formulations into high-end prestige luxury skincare in 2020.",
      "Recently secured a strategic minority investment from European luxury holding groups to expand into Asia."
    ],
    "keyPillars": [
      "Extracellular Scaffolding",
      "Tri-Peptide Signaling",
      "Double-Blind Verification"
    ],
    "websiteUrl": "https://thebeautyoriginals.com/founders/dr-wright"
  },
  {
    "id": "fnd-4",
    "name": "Zainab Al-Mansoor",
    "brandName": "Oasis Botanique",
    "role": "Founder & Formulator",
    "headshot": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop&q=85",
    "brandLogoText": "OASIS BOTANIQUE",
    "category": "Sustainable Futures",
    "valuationOrRevenue": "$60M Valuation",
    "yearFounded": 2022,
    "headquarters": "Dubai / Paris",
    "shortBio": "Transforming desert extremophile flora—desert rose, date seed polyphenols, and sidr leaf—into waterless prestige elixirs.",
    "quote": "Plants that thrive under 50°C solar radiation possess the most resilient antioxidant protective mechanisms on earth.",
    "philosophy": "Extremophile resilience. Translating harsh desert botanical adaptations into cellular defense against urban environmental stress.",
    "metrics": [
      {
        "label": "Carbon Offset",
        "value": "100% Net Zero"
      },
      {
        "label": "Water Saved",
        "value": "2.4M Liters/Yr"
      },
      {
        "label": "Exclusive Cultivars",
        "value": "7 Desert Species"
      }
    ],
    "storyHighlights": [
      "Engineered a zero-water extraction protocol using solar-powered solar desiccators in the UAE desert.",
      "Housed all concentrates in machined solid brass compacts that are endlessly refillable.",
      "Won the 2025 Global Sustainable Luxury Award at Paris Beauty Week."
    ],
    "keyPillars": [
      "Extremophile Phyto-Chemistry",
      "Zero-Water Anhydrous",
      "Infinite Brass Packaging"
    ],
    "websiteUrl": "https://thebeautyoriginals.com/founders/al-mansoor"
  }
];

export const INDUSTRY_TRENDS: TrendItem[] = [
  {
    "id": "tr-1",
    "name": "Epigenetic Sirtuin & NAD+ Skincare",
    "category": "Biotech & Science",
    "stage": "Accelerating",
    "cagr": "+24.5%",
    "marketSize": "$12.4B by 2028",
    "summary": "Prestige formulations targeting sirtuin gene expression (SIRT1-SIRT7) and cellular NAD+ synthesis to reverse biological age markers.",
    "keyPlayers": [
      "Geneve Biosystems",
      "Augustinus Bader",
      "EpiLogic Labs"
    ],
    "primaryDriver": "Consumer demand for measurable biological age reduction over superficial hydration.",
    "sentiment": "Transformative"
  },
  {
    "id": "tr-2",
    "name": "Psychodermatology & Neurocosmetics",
    "category": "Biotech & Science",
    "stage": "Emerging",
    "cagr": "+18.2%",
    "marketSize": "$5.8B by 2029",
    "summary": "Topicals engineered with neuropeptides to counteract stress cortisol cascades, reduce inflammation, and enhance sensory neuro-comfort.",
    "keyPlayers": [
      "NeuroCalm",
      "Shiseido Future Solution",
      "Biomimetic Neuro"
    ],
    "primaryDriver": "The convergence of mental wellness, stress tracking wearables, and skin barrier health.",
    "sentiment": "High Growth"
  },
  {
    "id": "tr-3",
    "name": "Clinical Scalp Biology & Trichology",
    "category": "Market & Trends",
    "stage": "Mainstream",
    "cagr": "+16.8%",
    "marketSize": "$18.6B by 2027",
    "summary": "Applying medical-grade facial skincare actives (peptides, exosomes, hyaluronic acid) directly to follicle and scalp micro-environments.",
    "keyPlayers": [
      "Kérastase Symbiose",
      "Crown Health",
      "Virtue Labs",
      "Dr. Barbara Sturm Hair"
    ],
    "primaryDriver": "Skinification of hair and rising awareness of hair follicle longevity.",
    "sentiment": "Bullish"
  },
  {
    "id": "tr-4",
    "name": "Circular Monolithic Aluminum Packaging",
    "category": "Sustainable Futures",
    "stage": "Accelerating",
    "cagr": "+21.0%",
    "marketSize": "$7.2B by 2028",
    "summary": "Shifting away from complex multi-material plastic pumps to 100% post-consumer recycled monolithic aluminum containers.",
    "keyPlayers": [
      "Kjaer Weis",
      "L'Alu Lab",
      "AluPrestige Global"
    ],
    "primaryDriver": "Strict European Packaging & Packaging Waste Regulation (PPWR) deadlines.",
    "sentiment": "Consolidating"
  },
  {
    "id": "tr-5",
    "name": "Bespoke AI Diagnostic Diagnostic Scanners",
    "category": "Brand Strategy",
    "stage": "Mainstream",
    "cagr": "+29.4%",
    "marketSize": "$9.1B by 2027",
    "summary": "In-store spectral cameras and smartphone hyper-spectral computer vision analyzing lipid barrier depth and sub-surface melanin in 30 seconds.",
    "keyPlayers": [
      "Perfect Corp",
      "L'Oréal SkinConsult",
      "Haut.AI",
      "Revea"
    ],
    "primaryDriver": "Eliminating guesswork in high-ticket prestige skincare purchasing.",
    "sentiment": "High Growth"
  },
  {
    "id": "tr-6",
    "name": "Precision Fermented Bio-Identical Lipids",
    "category": "Biotech & Science",
    "stage": "Emerging",
    "cagr": "+31.2%",
    "marketSize": "$4.1B by 2030",
    "summary": "Lab-grown human-identical ceramides and squalane cultivated in sugar-fed yeast bioreactors without agricultural deforestation.",
    "keyPlayers": [
      "Amyris/SyntheticBio",
      "Geltor",
      "Evolva",
      "Arborea Formulations"
    ],
    "primaryDriver": "Zero-land footprint, 99.9% purity standards, and elimination of palm-oil derivatives.",
    "sentiment": "Transformative"
  }
];

export const GLOBAL_CAPITALS = [
  {
    "city": "London",
    "timezone": "Europe/London",
    "code": "LON"
  },
  {
    "city": "Paris",
    "timezone": "Europe/Paris",
    "code": "PAR"
  },
  {
    "city": "New York",
    "timezone": "America/New_York",
    "code": "NYC"
  },
  {
    "city": "Tokyo",
    "timezone": "Asia/Tokyo",
    "code": "TYO"
  },
  {
    "city": "Seoul",
    "timezone": "Asia/Seoul",
    "code": "SEL"
  },
  {
    "city": "São Paulo",
    "timezone": "America/Sao_Paulo",
    "code": "SAO"
  }
];

export const CATEGORIES_LIST = [
  "All Intelligence",
  "Market & Trends",
  "Founders & Visionaries",
  "Biotech & Science",
  "Culture & Rituals",
  "Brand Strategy",
  "Sustainable Futures"
] as const;
