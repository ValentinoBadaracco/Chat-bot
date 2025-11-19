import { markAsRead as markAsReadInDB } from '../database';
import { getBookDetails } from '../googleBooks';

export async function markAsRead(params: {
  bookId: string;
  userId?: string;
  rating?: number;
  review?: string;
  dateFinished?: string;
}) {
  const { bookId, userId = 'default-user', rating, review, dateFinished } = params;
  
  if (rating && (rating < 1 || rating > 5)) {
    return {
      success: false,
      message: 'La calificación debe estar entre 1 y 5 estrellas'
    };
  }
  
  try {
    const book = await getBookDetails(bookId);
    if (!book) {
      return {
        success: false,
        message: `No encontré el libro con ID: ${bookId}`
      };
    }
    
    const bookRead = await markAsReadInDB(
      userId, 
      bookId, 
      book.title, 
      book.authors || [], 
      book.thumbnail,
      rating, 
      review, 
      dateFinished
    );
    
    return {
      success: true,
      bookRead,
      bookTitle: book.title,
      message: `¡Felicitaciones por terminar "${book.title}"!${rating ? ` Lo calificaste con ${rating} estrellas.` : ''}`
    };
  } catch (error) {
    if (error instanceof Error && error.message.includes('already marked as read')) {
      return {
        success: false,
        message: 'Este libro ya está marcado como leído'
      };
    }
    throw error;
  }
}
