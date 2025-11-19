import { removeFromReadingList } from '../../lib/database';

export async function DELETE(req: Request) {
  try {
    const body = await req.json();
    const { bookId } = body;
    const userId = 'default-user'; // En producción, usar autenticación real

    if (!bookId) {
      return Response.json(
        { error: 'bookId is required' },
        { status: 400 }
      );
    }

    const removed = await removeFromReadingList(userId, bookId);

    if (!removed) {
      return Response.json(
        { error: 'Book not found in reading list' },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: 'Book removed from reading list'
    });
  } catch (error) {
    console.error('Error removing book:', error);
    return Response.json(
      { error: 'Error removing book from list' },
      { status: 500 }
    );
  }
}
