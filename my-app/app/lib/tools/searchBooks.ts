import { searchBooks as searchGoogleBooks } from '../googleBooks';

export async function searchBooks(params: {
  query: string;
  maxResults?: number;
  orderBy?: 'relevance' | 'newest';
}) {
  const { query, maxResults = 10, orderBy = 'relevance' } = params;
  
  const books = await searchGoogleBooks(query, maxResults, orderBy);
  
  return {
    success: true,
    books,
    count: books.length,
    message: books.length > 0 
      ? `Encontré ${books.length} libros sobre "${query}"`
      : `No encontré libros sobre "${query}"`
  };
}
