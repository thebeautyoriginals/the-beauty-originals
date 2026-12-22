import type { Article, Author, Category, ContentFormat } from '../types';
import type { WordPressCategory, WordPressPost, WordPressTerm } from './wordpressApi';

const VALID_CATEGORIES: readonly Category[] = [
  'All Intelligence',
  'Market & Trends',
  'Founders & Visionaries',
  'Biotech & Science',
  'Culture & Rituals',
  'Brand Strategy',
  'Sustainable Futures'
];

const VALID_CONTENT_FORMATS: readonly ContentFormat[] = [
  'Deep Dive',
  'Executive Interview',
  'Market Report',
  'Visual Essay',
  'Audio Brief'
];

const NAMED_HTML_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  hellip: '…',
  mdash: '—',
  ndash: '–',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  bull: '•',
  middot: '·',
  copy: '©',
  reg: '®',
  trade: '™'
};

export interface ParsedGutenbergContent {
  content: string[];
  firstParagraphIndex: number;
  keyTakeaways: string[];
  pullQuote?: {
    text: string;
    attribution: string;
  };
}

/**
 * Decode named, decimal, and hexadecimal HTML entities cleanly across browser and Node runtimes.
 */
export function decodeHtmlEntities(input: string): string {
  if (!input) return '';

  return input.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (fullMatch, entity: string) => {
    if (entity.startsWith('#x') || entity.startsWith('#X')) {
      const codePoint = Number.parseInt(entity.slice(2), 16);
      return Number.isFinite(codePoint) ? String.fromCodePoint(codePoint) : fullMatch;
    }

    if (entity.startsWith('#')) {
      const codePoint = Number.parseInt(entity.slice(1), 10);
      return Number.isFinite(codePoint) ? String.fromCodePoint(codePoint) : fullMatch;
    }

    const mapped = NAMED_HTML_ENTITIES[entity.toLowerCase()];
    return mapped !== undefined ? mapped : fullMatch;
  });
}

function stripTagsAndNormalize(html: string): string {
  const withoutTags = html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' ');
  return decodeHtmlEntities(withoutTags)
    .replace(/[ \t\r\n]+/g, ' ')
    .trim();
}

type RawContentBlock =
  | { kind: 'heading'; text: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'list'; items: string[]; ordered: boolean }
  | { kind: 'blockquote'; text: string; attribution: string };

function tokenizeDomBlocks(html: string): RawContentBlock[] {
  const blocks: RawContentBlock[] = [];
  const doc = new DOMParser().parseFromString(html, 'text/html');

  const visitChildren = (root: Element) => {
    for (const node of Array.from(root.children)) {
      const tag = node.tagName.toLowerCase();

      if (/^h[1-6]$/.test(tag)) {
        const text = stripTagsAndNormalize(node.innerHTML);
        if (text) blocks.push({ kind: 'heading', text });
        continue;
      }

      if (tag === 'p') {
        const text = stripTagsAndNormalize(node.innerHTML);
        if (text) blocks.push({ kind: 'paragraph', text });
        continue;
      }

      if (tag === 'ul' || tag === 'ol') {
        const items = Array.from(node.querySelectorAll(':scope > li'))
          .map((item) => stripTagsAndNormalize(item.innerHTML))
          .filter(Boolean);
        if (items.length > 0) {
          blocks.push({ kind: 'list', items, ordered: tag === 'ol' });
        }
        continue;
      }

      if (tag === 'blockquote') {
        const citeEl = node.querySelector('cite');
        const attribution = citeEl ? stripTagsAndNormalize(citeEl.innerHTML) : '';
        const clone = node.cloneNode(true) as Element;
        clone.querySelectorAll('cite').forEach((el) => el.remove());
        const text = stripTagsAndNormalize(clone.innerHTML);
        if (text) blocks.push({ kind: 'blockquote', text, attribution });
        continue;
      }

      if (node.children.length > 0) {
        visitChildren(node);
      } else {
        const text = stripTagsAndNormalize(node.innerHTML);
        if (text) blocks.push({ kind: 'paragraph', text });
      }
    }
  };

  visitChildren(doc.body);
  return blocks;
}

function tokenizeRegexBlocks(html: string): RawContentBlock[] {
  const blocks: RawContentBlock[] = [];
  const blockRegex = /<(h[1-6]|p|ul|ol|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let match: RegExpExecArray | null;

  while ((match = blockRegex.exec(html)) !== null) {
    const tag = match[1].toLowerCase();
    const inner = match[2];

    if (/^h[1-6]$/.test(tag)) {
      const text = stripTagsAndNormalize(inner);
      if (text) blocks.push({ kind: 'heading', text });
    } else if (tag === 'p') {
      const text = stripTagsAndNormalize(inner);
      if (text) blocks.push({ kind: 'paragraph', text });
    } else if (tag === 'ul' || tag === 'ol') {
      const items: string[] = [];
      const liRegex = /<li\b[^>]*>([\s\S]*?)<\/li>/gi;
      let liMatch: RegExpExecArray | null;
      while ((liMatch = liRegex.exec(inner)) !== null) {
        const itemText = stripTagsAndNormalize(liMatch[1]);
        if (itemText) items.push(itemText);
      }
      if (items.length > 0) {
        blocks.push({ kind: 'list', items, ordered: tag === 'ol' });
      }
    } else if (tag === 'blockquote') {
      const citeMatch = /<cite\b[^>]*>([\s\S]*?)<\/cite>/i.exec(inner);
      const attribution = citeMatch ? stripTagsAndNormalize(citeMatch[1]) : '';
      const withoutCite = inner.replace(/<cite\b[^>]*>[\s\S]*?<\/cite>/gi, '');
      const text = stripTagsAndNormalize(withoutCite);
      if (text) blocks.push({ kind: 'blockquote', text, attribution });
    }
  }

  return blocks;
}

/**
 * Parse Gutenberg HTML into body content blocks while extracting Key Takeaways and the primary
 * Pull Quote into their dedicated fields without duplicating them inside `content`.
 */
export function parseGutenbergContent(html: string): ParsedGutenbergContent {
  if (!html || !html.trim()) {
    return { content: [], firstParagraphIndex: -1, keyTakeaways: [] };
  }

  const rawBlocks =
    typeof DOMParser !== 'undefined' ? tokenizeDomBlocks(html) : tokenizeRegexBlocks(html);

  const content: string[] = [];
  const keyTakeaways: string[] = [];
  let firstParagraphIndex = -1;
  let pullQuote: { text: string; attribution: string } | undefined;
  let pendingTakeawaysHeading: string | null = null;

  const flushPendingHeading = () => {
    if (pendingTakeawaysHeading) {
      content.push(pendingTakeawaysHeading);
      pendingTakeawaysHeading = null;
    }
  };

  for (const block of rawBlocks) {
    if (block.kind === 'heading') {
      flushPendingHeading();
      if (/key takeaways?/i.test(block.text) && keyTakeaways.length === 0) {
        pendingTakeawaysHeading = block.text;
      } else {
        content.push(block.text);
      }
      continue;
    }

    if (block.kind === 'list') {
      if (pendingTakeawaysHeading) {
        keyTakeaways.push(...block.items);
        pendingTakeawaysHeading = null;
      } else {
        block.items.forEach((item, index) => {
          content.push(block.ordered ? `${index + 1}. ${item}` : `• ${item}`);
        });
      }
      continue;
    }

    if (block.kind === 'blockquote') {
      flushPendingHeading();
      if (!pullQuote) {
        pullQuote = { text: block.text, attribution: block.attribution };
      } else {
        content.push(`“${block.text}”`);
      }
      continue;
    }

    flushPendingHeading();
    if (firstParagraphIndex === -1) {
      firstParagraphIndex = content.length;
    }
    content.push(block.text);
  }

  flushPendingHeading();

  if (content.length === 0 && keyTakeaways.length === 0 && !pullQuote) {
    const plain = stripTagsAndNormalize(html);
    if (plain) {
      firstParagraphIndex = 0;
      content.push(plain);
    }
  }

  return {
    content,
    firstParagraphIndex,
    keyTakeaways,
    ...(pullQuote ? { pullQuote } : {})
  };
}

function normalizeToken(value: string): string {
  return decodeHtmlEntities(value)
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '');
}

/**
 * Map a WordPress category term (or WordPressCategory) into the app's Category union.
 */
export function mapWordPressCategory(
  termOrName?: Pick<WordPressCategory | WordPressTerm, 'name' | 'slug'> | string | null
): Category {
  if (!termOrName) return 'All Intelligence';

  const candidates =
    typeof termOrName === 'string'
      ? [termOrName]
      : [termOrName.name, termOrName.slug].filter(Boolean);

  for (const candidate of candidates) {
    const normalized = normalizeToken(candidate);
    const matched = VALID_CATEGORIES.find((cat) => normalizeToken(cat) === normalized);
    if (matched) return matched;
  }

  return 'All Intelligence';
}

function mapTagsToFormat(tags: string[]): ContentFormat {
  for (const tag of tags) {
    const normalized = normalizeToken(tag);
    const matched = VALID_CONTENT_FORMATS.find((fmt) => normalizeToken(fmt) === normalized);
    if (matched) return matched;
  }
  return 'Deep Dive';
}

function computeReadingTime(content: string[]): { readTime: string; readTimeMinutes: number } {
  const words = content
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const readTimeMinutes = Math.max(1, Math.ceil(words / 200));
  return {
    readTimeMinutes,
    readTime: `${readTimeMinutes} min read`
  };
}

function formatPublishedDate(isoDate: string): string {
  if (!isoDate) return '';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;

  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }).format(parsed);
}

function mapAuthor(post: WordPressPost): Author {
  const embeddedAuthor = post._embedded?.author?.[0];
  const avatarUrls = embeddedAuthor?.avatar_urls;
  const avatar =
    avatarUrls?.['96'] ||
    avatarUrls?.['48'] ||
    avatarUrls?.['24'] ||
    '';

  return {
    name: embeddedAuthor?.name ? decodeHtmlEntities(embeddedAuthor.name) : 'Editorial Desk',
    role: '',
    avatar,
    location: ''
  };
}

function extractEmbeddedTerms(post: WordPressPost): {
  categoryTerms: WordPressTerm[];
  tagTerms: WordPressTerm[];
} {
  const groups = post._embedded?.['wp:term'] ?? [];
  const flatTerms = groups.flat();

  return {
    categoryTerms: flatTerms.filter((t) => t.taxonomy === 'category'),
    tagTerms: flatTerms.filter((t) => t.taxonomy === 'post_tag')
  };
}

/**
 * Map a single WordPress REST API post (with `_embed=1`) into the application's Article interface.
 */
export function mapWordPressPostToArticle(post: WordPressPost): Article {
  const title = decodeHtmlEntities(stripTagsAndNormalize(post.title?.rendered ?? ''));
  const excerpt = decodeHtmlEntities(stripTagsAndNormalize(post.excerpt?.rendered ?? ''));
  const parsed = parseGutenbergContent(post.content?.rendered ?? '');

  const embeddedMedia = post._embedded?.['wp:featuredmedia']?.[0];
  const coverImage =
    embeddedMedia?.source_url || post.jetpack_featured_media_url || '';
  const rawCaption = embeddedMedia?.caption?.rendered
    ? stripTagsAndNormalize(embeddedMedia.caption.rendered)
    : '';

  const { categoryTerms, tagTerms } = extractEmbeddedTerms(post);
  const category = mapWordPressCategory(categoryTerms[0] ?? null);
  const tags = tagTerms
    .map((t) => decodeHtmlEntities(t.name).trim())
    .filter(Boolean);

  const { readTime, readTimeMinutes } = computeReadingTime([
    ...parsed.content,
    ...parsed.keyTakeaways,
    ...(parsed.pullQuote ? [parsed.pullQuote.text] : [])
  ]);

  return {
    id: String(post.id),
    slug: post.slug,
    title,
    kicker: categoryTerms[0]?.name ? decodeHtmlEntities(categoryTerms[0].name) : '',
    subtitle: '',
    excerpt,
    content: parsed.content,
    firstParagraphIndex: parsed.firstParagraphIndex,
    category,
    format: mapTagsToFormat(tags),
    author: mapAuthor(post),
    readTime,
    readTimeMinutes,
    publishedAt: formatPublishedDate(post.date),
    coverImage,
    ...(rawCaption ? { coverImageCaption: rawCaption } : {}),
    tags,
    ...(post.sticky ? { isCoverStory: true } : {}),
    keyTakeaways: parsed.keyTakeaways,
    ...(parsed.pullQuote ? { pullQuote: parsed.pullQuote } : {})
  };
}

/**
 * Map an array of WordPress REST API posts into Article[].
 */
export function mapWordPressPostsToArticles(posts: WordPressPost[]): Article[] {
  return posts.map(mapWordPressPostToArticle);
}

/**
 * Map WordPressCategory records into unique, decoded Category values.
 */
export function mapWordPressCategories(categories: WordPressCategory[]): Category[] {
  const mapped = categories.map((cat) => mapWordPressCategory(cat));
  return Array.from(new Set(mapped));
}
