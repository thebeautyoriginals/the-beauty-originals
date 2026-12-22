export interface WordPressRenderedField {
  rendered: string;
  protected?: boolean;
}

export interface WordPressAuthor {
  id: number;
  name: string;
  url?: string;
  description?: string;
  link?: string;
  slug?: string;
  avatar_urls?: Record<string, string>;
}

export interface WordPressMedia {
  id: number;
  date?: string;
  slug?: string;
  title?: WordPressRenderedField;
  caption?: WordPressRenderedField;
  alt_text?: string;
  media_type?: string;
  mime_type?: string;
  source_url: string;
}

export interface WordPressTerm {
  id: number;
  link?: string;
  name: string;
  slug: string;
  taxonomy: string;
}

export interface WordPressPost {
  id: number;
  date: string;
  date_gmt?: string;
  modified?: string;
  modified_gmt?: string;
  slug: string;
  status: string;
  type: string;
  link: string;
  title: WordPressRenderedField;
  content: WordPressRenderedField;
  excerpt: WordPressRenderedField;
  author: number;
  featured_media: number;
  sticky?: boolean;
  format?: string;
  categories: number[];
  tags: number[];
  meta?: Record<string, unknown>;
  jetpack_featured_media_url?: string;
  _embedded?: {
    author?: WordPressAuthor[];
    'wp:featuredmedia'?: WordPressMedia[];
    'wp:term'?: WordPressTerm[][];
  };
}

export interface WordPressCategory {
  id: number;
  count: number;
  description: string;
  link: string;
  name: string;
  slug: string;
  taxonomy: string;
  parent: number;
}

export interface WordPressPagination {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PaginatedPostsResult {
  posts: WordPressPost[];
  pagination: WordPressPagination;
}

export interface FetchPostsOptions {
  page?: number;
  perPage?: number;
  status?: string;
  slug?: string;
  categories?: number | number[];
  search?: string;
  baseUrl?: string;
  signal?: AbortSignal;
}

export interface FetchCategoriesOptions {
  page?: number;
  perPage?: number;
  hideEmpty?: boolean;
  baseUrl?: string;
  signal?: AbortSignal;
}

export class WordPressApiError extends Error {
  status: number;
  endpoint: string;
  code?: string;

  constructor(message: string, status: number, endpoint: string, code?: string) {
    super(message);
    this.name = 'WordPressApiError';
    this.status = status;
    this.endpoint = endpoint;
    this.code = code;
  }
}

const FALLBACK_WP_API_BASE =
  'https://public-api.wordpress.com/wp/v2/sites/thebeautyoriginalseditorial.wordpress.com';

export function getWordPressApiBase(overrideBaseUrl?: string): string {
  const envBase =
    typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.VITE_WP_API_BASE
      : undefined;

  const resolved = (overrideBaseUrl || envBase || FALLBACK_WP_API_BASE).trim();
  return resolved.replace(/\/+$/, '');
}

async function fetchWordPressJson<T>(
  url: string,
  signal?: AbortSignal
): Promise<{ data: T; headers: Headers }> {
  let response: Response;

  try {
    response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json'
      },
      signal
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Network error while reaching WordPress API';
    throw new WordPressApiError(message, 0, url);
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new WordPressApiError(
      `Malformed JSON response from WordPress API (HTTP ${response.status})`,
      response.status,
      url
    );
  }

  if (!response.ok) {
    const errObj =
      payload && typeof payload === 'object' ? (payload as Record<string, unknown>) : null;
    const apiMessage =
      errObj && typeof errObj.message === 'string'
        ? errObj.message
        : `WordPress API request failed with HTTP ${response.status}`;
    const apiCode = errObj && typeof errObj.code === 'string' ? errObj.code : undefined;

    throw new WordPressApiError(apiMessage, response.status, url, apiCode);
  }

  return { data: payload as T, headers: response.headers };
}

function parsePositiveIntHeader(value: string | null, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

function isWordPressPostLike(value: unknown): value is WordPressPost {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === 'number' &&
    typeof record.slug === 'string' &&
    Boolean(record.title && typeof record.title === 'object') &&
    Boolean(record.content && typeof record.content === 'object')
  );
}

function isWordPressCategoryLike(value: unknown): value is WordPressCategory {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === 'number' &&
    typeof record.name === 'string' &&
    typeof record.slug === 'string'
  );
}

/**
 * Fetch paginated published WordPress posts with embedded author, featured media, and terms.
 */
export async function fetchWordPressPosts(
  options: FetchPostsOptions = {}
): Promise<PaginatedPostsResult> {
  const {
    page = 1,
    perPage = 10,
    status = 'publish',
    slug,
    categories,
    search,
    baseUrl,
    signal
  } = options;

  const apiBase = getWordPressApiBase(baseUrl);
  const params = new URLSearchParams();
  params.set('status', status);
  params.set('_embed', '1');
  params.set('page', String(page));
  params.set('per_page', String(perPage));

  if (slug && slug.trim().length > 0) {
    params.set('slug', slug.trim());
  }

  if (categories !== undefined) {
    const categoryList = Array.isArray(categories) ? categories : [categories];
    if (categoryList.length > 0) {
      params.set('categories', categoryList.join(','));
    }
  }

  if (search && search.trim().length > 0) {
    params.set('search', search.trim());
  }

  const endpoint = `${apiBase}/posts?${params.toString()}`;
  const { data, headers } = await fetchWordPressJson<unknown>(endpoint, signal);

  if (!Array.isArray(data) || !data.every(isWordPressPostLike)) {
    throw new WordPressApiError(
      'Malformed posts payload received from WordPress API',
      200,
      endpoint
    );
  }

  const total = parsePositiveIntHeader(headers.get('X-WP-Total'), data.length);
  const totalPages = Math.max(
    1,
    parsePositiveIntHeader(headers.get('X-WP-TotalPages'), Math.ceil(total / perPage) || 1)
  );

  return {
    posts: data,
    pagination: {
      page,
      perPage,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1
    }
  };
}

/**
 * Fetch a single published WordPress post by its slug (with embedded media, author, and terms).
 */
export async function fetchWordPressPostBySlug(
  slug: string,
  options: { baseUrl?: string; signal?: AbortSignal } = {}
): Promise<WordPressPost | null> {
  const result = await fetchWordPressPosts({
    slug,
    perPage: 1,
    page: 1,
    baseUrl: options.baseUrl,
    signal: options.signal
  });

  return result.posts[0] ?? null;
}

/**
 * Fetch WordPress categories.
 */
export async function fetchWordPressCategories(
  options: FetchCategoriesOptions = {}
): Promise<WordPressCategory[]> {
  const { page = 1, perPage = 100, hideEmpty = false, baseUrl, signal } = options;

  const apiBase = getWordPressApiBase(baseUrl);
  const params = new URLSearchParams();
  params.set('page', String(page));
  params.set('per_page', String(perPage));
  if (hideEmpty) {
    params.set('hide_empty', 'true');
  }

  const endpoint = `${apiBase}/categories?${params.toString()}`;
  const { data } = await fetchWordPressJson<unknown>(endpoint, signal);

  if (!Array.isArray(data) || !data.every(isWordPressCategoryLike)) {
    throw new WordPressApiError(
      'Malformed categories payload received from WordPress API',
      200,
      endpoint
    );
  }

  return data;
}
