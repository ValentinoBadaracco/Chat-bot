import { markAsRead } from '../../lib/tools/markAsRead';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { bookId, rating, review } = body;

    if (!bookId) {
      return Response.json(
        { error: 'bookId is required' },
        { status: 400 }
      );
    }

    const result = await markAsRead({
      bookId,
      rating,
      review
    });

    if (!result.success) {
      return Response.json(
        { error: result.message },
        { status: 400 }
      );
    }

    return Response.json({
      success: true,
      message: result.message
    });
  } catch (error) {
    console.error('Error marking as read:', error);
    return Response.json(
      { error: 'Error marking book as read' },
      { status: 500 }
    );
  }
}
