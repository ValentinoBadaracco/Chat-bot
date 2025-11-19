import { getReadingList, getBooksRead, getReadingStats } from '../../lib/database';

export async function GET() {
  try {
    const userId = 'default-user'; // En producción, usar autenticación real

    // Cargar lista de lectura
    const readingList = await getReadingList(userId);
    
    // Cargar libros leídos
    const booksRead = await getBooksRead(userId);
    
    // Cargar estadísticas
    const stats = await getReadingStats(userId, 'all-time');

    return Response.json({
      readingList: readingList || [],
      booksRead: booksRead || [],
      stats: stats || {
        totalBooksRead: 0,
        averageRating: null,
        booksInReadingList: 0,
        period: 'all-time'
      }
    });
  } catch (error) {
    console.error('Error loading profile:', error);
    return Response.json(
      { error: 'Error loading profile data' },
      { status: 500 }
    );
  }
}
