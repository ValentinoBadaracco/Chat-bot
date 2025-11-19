import { getReadingList as getDBReadingList } from '../database';

export async function getReadingList(params: {
  userId?: string;
  filter?: string;
  limit?: number;
}) {
  const { userId = 'default-user', filter, limit } = params;
  
  const items = await getDBReadingList(userId, filter);
  const limitedItems = limit ? items.slice(0, limit) : items;
  
  return {
    success: true,
    books: limitedItems,
    count: limitedItems.length,
    message: limitedItems.length > 0
      ? `Tienes ${limitedItems.length} libros en tu lista de lectura`
      : 'Tu lista de lectura está vacía'
  };
}
