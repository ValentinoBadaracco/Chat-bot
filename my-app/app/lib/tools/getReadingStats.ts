import { getReadingStats as getDBReadingStats } from '../database';

export async function getReadingStats(params: {
  userId?: string;
  period?: 'all-time' | 'year' | 'month';
}) {
  const { userId = 'default-user', period = 'all-time' } = params;
  
  const stats = await getDBReadingStats(userId, period);
  
  let periodLabel = 'en total';
  if (period === 'year') periodLabel = 'este año';
  if (period === 'month') periodLabel = 'este mes';
  
  return {
    success: true,
    stats,
    message: `Has leído ${stats.totalBooksRead} libros ${periodLabel}`
  };
}
