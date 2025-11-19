import { getBookDetails as getGoogleBookDetails } from '../googleBooks';

export async function getBookDetails(params: { bookId: string }) {
  const { bookId } = params;
  
  const book = await getGoogleBookDetails(bookId);
  
  if (!book) {
    return {
      success: false,
      message: `No encontré detalles para el libro con ID: ${bookId}`
    };
  }
  
  return {
    success: true,
    book,
    message: `Detalles de "${book.title}"`
  };
}
