const GOOGLE_BOOKS_API_BASE = 'https://www.googleapis.com/books/v1';

export interface BookSearchResult {
  id: string;
  title: string;
  authors?: string[];
  thumbnail?: string;
  description?: string;
  publishedDate?: string;
  categories?: string[];
}

export interface BookDetails extends BookSearchResult {
  publisher?: string;
  pageCount?: number;
  averageRating?: number;
  ratingsCount?: number;
  language?: string;
  isbn10?: string;
  isbn13?: string;
  previewLink?: string;
}

export async function searchBooks(
  query: string,
  maxResults: number = 10,
  orderBy: 'relevance' | 'newest' = 'relevance'
): Promise<BookSearchResult[]> {
  const apiKey = process.env.GOOGLE_BOOKS_API_KEY;
  if (!apiKey) {
    throw new Error('GOOGLE_BOOKS_API_KEY not configured');
  }

  const url = `${GOOGLE_BOOKS_API_BASE}/volumes?q=${encodeURIComponent(query)}&maxResults=${maxResults}&orderBy=${orderBy}&key=${apiKey}`;

  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Google Books API error: ${res.status}`);
  }

  const data = await res.json();
  
  if (!data.items || data.items.length === 0) {
    return [];
  }

  return data.items.map((item: any) => ({
    id: item.id,
    title: item.volumeInfo.title || 'Sin título',
    authors: item.volumeInfo.authors || [],
    thumbnail: item.volumeInfo.imageLinks?.thumbnail?.replace('http:', 'https:'),
    description: item.volumeInfo.description?.slice(0, 300),
    publishedDate: item.volumeInfo.publishedDate,
    categories: item.volumeInfo.categories || []
  }));
}

export async function getBookDetails(bookId: string): Promise<BookDetails | null> {
  const apiKey = process.env.GOOGLE_BOOKS_API_KEY;
  if (!apiKey) {
    throw new Error('GOOGLE_BOOKS_API_KEY not configured');
  }

  const url = `${GOOGLE_BOOKS_API_BASE}/volumes/${bookId}?key=${apiKey}`;

  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error(`Google Books API error: ${res.status}`);
  }

  const data = await res.json();
  const info = data.volumeInfo;
  const identifiers = info.industryIdentifiers || [];

  return {
    id: data.id,
    title: info.title || 'Sin título',
    authors: info.authors || [],
    thumbnail: info.imageLinks?.thumbnail?.replace('http:', 'https:'),
    description: info.description,
    publishedDate: info.publishedDate,
    categories: info.categories || [],
    publisher: info.publisher,
    pageCount: info.pageCount,
    averageRating: info.averageRating,
    ratingsCount: info.ratingsCount,
    language: info.language,
    isbn10: identifiers.find((i: any) => i.type === 'ISBN_10')?.identifier,
    isbn13: identifiers.find((i: any) => i.type === 'ISBN_13')?.identifier,
    previewLink: info.previewLink
  };
}
