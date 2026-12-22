export type Category = 
  | "All Intelligence"
  | "Market & Trends"
  | "Founders & Visionaries"
  | "Biotech & Science"
  | "Culture & Rituals"
  | "Brand Strategy"
  | "Sustainable Futures";

export type ContentFormat = "All Formats" | "Deep Dive" | "Executive Interview" | "Market Report" | "Visual Essay" | "Audio Brief";

export interface Author {
  name: string;
  role: string;
  avatar: string;
  location: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  kicker: string;
  subtitle: string;
  excerpt: string;
  content: string[];
  firstParagraphIndex?: number;
  category: Category;
  format: ContentFormat;
  author: Author;
  readTime: string; // e.g. "7 min read"
  readTimeMinutes: number;
  publishedAt: string; // e.g. "October 24, 2026"
  coverImage: string;
  coverImageCaption?: string;
  tags: string[];
  isCoverStory?: boolean;
  isSecondaryLead?: boolean;
  isEditorChoice?: boolean;
  audioDuration?: string;
  audioSummaryUrl?: string;
  keyTakeaways: string[];
  pullQuote?: {
    text: string;
    attribution: string;
  };
  metrics?: {
    stat: string;
    label: string;
  }[];
}

export interface FounderProfile {
  id: string;
  name: string;
  brandName: string;
  role: string;
  headshot: string;
  brandLogoText: string;
  category: Category;
  valuationOrRevenue: string;
  yearFounded: number;
  headquarters: string;
  shortBio: string;
  quote: string;
  philosophy: string;
  metrics: {
    label: string;
    value: string;
  }[];
  storyHighlights: string[];
  keyPillars: string[];
  websiteUrl: string;
}

export interface TrendItem {
  id: string;
  name: string;
  category: string;
  stage: "Emerging" | "Accelerating" | "Mainstream" | "Maturity";
  cagr: string;
  marketSize: string;
  summary: string;
  keyPlayers: string[];
  primaryDriver: string;
  sentiment: "Bullish" | "Transformative" | "High Growth" | "Consolidating";
}

export interface NewsletterSubscription {
  email: string;
  preferences: {
    executiveBrief: boolean;
    biotechFormulation: boolean;
    founderInterviews: boolean;
    marketDataReports: boolean;
  };
}

export interface PitchSubmission {
  name: string;
  email: string;
  company: string;
  storyType: string;
  summary: string;
  exclusiveScoop: boolean;
}

export type ThemeMode = "ivory" | "onyx";
