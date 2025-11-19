import { addToReadingList as addToDBReadingList } from '../database';
import { getBookDetails } from '../googleBooks';

export async function addToReadingList(params: {
  bookId: string;
  userId?: string;
  priority?: 'high' | 'medium' | 'low';
  notes?: string;
}) {
  const { bookId, userId = 'default-user', priority, notes } = params;
  
  try {
    const book = await getBookDetails(bookId);
    if (!book) {
      return {
        success: false,
        message: `No encontré el libro con ID: ${bookId}`
      };
    }
    
    const item = await addToDBReadingList(
      userId, 
      bookId, 
      book.title, 
      book.authors || [], 
      book.thumbnail,
      priority, 
      notes
    );
    
    return {
      success: true,
      item,
      bookTitle: book.title,
      message: `"${book.title}" fue agregado a tu lista de lectura${priority ? ` con prioridad ${priority}` : ''}`
    };
  } catch (error) {
    if (error instanceof Error && error.message.includes('already in reading list')) {
      return {
        success: false,
        message: 'Este libro ya está en tu lista de lectura'
      };
    }
    throw error;
  }
}
