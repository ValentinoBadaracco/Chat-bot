import { prisma } from './prisma';

export interface ReadingListItem {
  id: string;
  userId: string;
  bookId: string;
  bookTitle: string;
  bookAuthors: string[];
  bookThumbnail?: string;
  priority?: 'high' | 'medium' | 'low';
  notes?: string;
  addedAt: string;
}

export interface BookRead {
  id: string;
  userId: string;
  bookId: string;
  bookTitle: string;
  bookAuthors: string[];
  bookThumbnail?: string;
  rating?: number;
  review?: string;
  dateFinished: string;
}

function parseAuthors(authorsJson: string): string[] {
  try {
    return JSON.parse(authorsJson);
  } catch {
    return [];
  }
}

function stringifyAuthors(authors: string[]): string {
  return JSON.stringify(authors);
}

export async function getReadingList(userId: string, filter?: string): Promise<ReadingListItem[]> {
  const items = await prisma.readingListItem.findMany({
    where: {
      userId,
      ...(filter && { priority: filter })
    },
    orderBy: {
      addedAt: 'desc'
    }
  });

  return items.map(item => ({
    ...item,
    bookAuthors: parseAuthors(item.bookAuthors),
    bookThumbnail: item.bookThumbnail || undefined,
    priority: (item.priority as 'high' | 'medium' | 'low') || undefined,
    notes: item.notes || undefined,
    addedAt: item.addedAt.toISOString()
  }));
}

export async function addToReadingList(
  userId: string,
  bookId: string,
  bookTitle: string,
  bookAuthors: string[],
  bookThumbnail?: string,
  priority?: 'high' | 'medium' | 'low',
  notes?: string
): Promise<ReadingListItem> {
  const item = await prisma.readingListItem.create({
    data: {
      userId,
      bookId,
      bookTitle,
      bookAuthors: stringifyAuthors(bookAuthors),
      bookThumbnail,
      priority,
      notes
    }
  });

  return {
    ...item,
    bookAuthors: parseAuthors(item.bookAuthors),
    bookThumbnail: item.bookThumbnail || undefined,
    priority: (item.priority as 'high' | 'medium' | 'low') || undefined,
    notes: item.notes || undefined,
    addedAt: item.addedAt.toISOString()
  };
}

export async function removeFromReadingList(userId: string, bookId: string): Promise<boolean> {
  try {
    await prisma.readingListItem.delete({
      where: {
        userId_bookId: {
          userId,
          bookId
        }
      }
    });
    return true;
  } catch {
    return false;
  }
}

export async function getBooksRead(userId: string): Promise<BookRead[]> {
  const books = await prisma.bookRead.findMany({
    where: { userId },
    orderBy: {
      dateFinished: 'desc'
    }
  });

  return books.map(book => ({
    ...book,
    bookAuthors: parseAuthors(book.bookAuthors),
    bookThumbnail: book.bookThumbnail || undefined,
    rating: book.rating || undefined,
    review: book.review || undefined,
    dateFinished: book.dateFinished.toISOString()
  }));
}

export async function markAsRead(
  userId: string,
  bookId: string,
  bookTitle: string,
  bookAuthors: string[],
  bookThumbnail?: string,
  rating?: number,
  review?: string,
  dateFinished?: string
): Promise<BookRead> {
  const bookRead = await prisma.bookRead.create({
    data: {
      userId,
      bookId,
      bookTitle,
      bookAuthors: stringifyAuthors(bookAuthors),
      bookThumbnail,
      rating,
      review,
      dateFinished: dateFinished ? new Date(dateFinished) : new Date()
    }
  });

  await prisma.readingListItem.deleteMany({
    where: {
      userId,
      bookId
    }
  });

  return {
    ...bookRead,
    bookAuthors: parseAuthors(bookRead.bookAuthors),
    bookThumbnail: bookRead.bookThumbnail || undefined,
    rating: bookRead.rating || undefined,
    review: bookRead.review || undefined,
    dateFinished: bookRead.dateFinished.toISOString()
  };
}

export async function getReadingStats(userId: string, period: 'all-time' | 'year' | 'month' = 'all-time') {
  const now = new Date();
  let startDate: Date | undefined;

  if (period === 'year') {
    startDate = new Date(now.getFullYear(), 0, 1);
  } else if (period === 'month') {
    startDate = new Date(now.getFullYear(), now.getMonth(), 1);
  }

  const booksRead = await prisma.bookRead.findMany({
    where: {
      userId,
      ...(startDate && {
        dateFinished: {
          gte: startDate
        }
      })
    }
  });

  const readingListCount = await prisma.readingListItem.count({
    where: { userId }
  });

  const totalBooksRead = booksRead.length;
  const ratingsSum = booksRead.reduce((sum, book) => sum + (book.rating || 0), 0);
  const ratingsCount = booksRead.filter(book => book.rating).length;
  const averageRating = ratingsCount > 0 ? ratingsSum / ratingsCount : null;

  return {
    totalBooksRead,
    averageRating,
    booksInReadingList: readingListCount,
    period
  };
}
