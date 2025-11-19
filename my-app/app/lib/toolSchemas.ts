import { z } from 'zod';
import { searchBooks } from './tools/searchBooks';
import { getBookDetails } from './tools/getBookDetails';
import { addToReadingList } from './tools/addToReadingList';
import { getReadingList } from './tools/getReadingList';
import { markAsRead } from './tools/markAsRead';
import { getReadingStats } from './tools/getReadingStats';

export const tools = {
  searchBooks: {
    description: 'Buscar libros en Google Books por título, autor, tema o palabras clave. Usar cuando el usuario pide recomendaciones o buscar libros.',
    parameters: z.object({
      query: z.string().describe('Término de búsqueda: título, autor, tema o palabras clave'),
      maxResults: z.number().optional().default(10).describe('Número máximo de resultados (default: 10)'),
      orderBy: z.enum(['relevance', 'newest']).optional().default('relevance').describe('Ordenar por relevancia o más nuevos')
    }),
    execute: async (params: any) => await searchBooks(params)
  },

  getBookDetails: {
    description: 'Obtener información detallada de un libro específico usando su Google Books ID. Usar cuando el usuario quiere saber más sobre un libro.',
    parameters: z.object({
      bookId: z.string().describe('ID único del libro de Google Books')
    }),
    execute: async (params: any) => await getBookDetails(params)
  },

  addToReadingList: {
    description: 'Agregar un libro a la lista "Quiero Leer" del usuario. Usar cuando el usuario dice que quiere leer un libro, guardarlo, o agregarlo a su lista.',
    parameters: z.object({
      bookId: z.string().describe('ID único del libro de Google Books'),
      priority: z.enum(['high', 'medium', 'low']).optional().describe('Prioridad del libro (opcional)'),
      notes: z.string().optional().describe('Notas personales del usuario sobre el libro (opcional)')
    }),
    execute: async (params: any) => await addToReadingList(params)
  },

  getReadingList: {
    description: 'Recuperar la lista de libros pendientes por leer del usuario. Usar cuando el usuario pregunta qué libros tiene en su lista.',
    parameters: z.object({
      filter: z.string().optional().describe('Filtro por prioridad: high, medium, low (opcional)'),
      limit: z.number().optional().describe('Número máximo de libros a retornar (opcional)')
    }),
    execute: async (params: any) => await getReadingList(params)
  },

  markAsRead: {
    description: 'Marcar un libro como leído y opcionalmente agregar calificación (1-5 estrellas) y reseña. Usar cuando el usuario dice que terminó un libro.',
    parameters: z.object({
      bookId: z.string().describe('ID único del libro de Google Books'),
      rating: z.number().min(1).max(5).optional().describe('Calificación de 1 a 5 estrellas (opcional)'),
      review: z.string().optional().describe('Reseña personal del usuario (opcional)'),
      dateFinished: z.string().optional().describe('Fecha de finalización en formato ISO (opcional, default: hoy)')
    }),
    execute: async (params: any) => await markAsRead(params)
  },

  getReadingStats: {
    description: 'Generar estadísticas de lectura del usuario. Usar cuando el usuario pregunta cuántos libros ha leído, sus stats, o análisis de lectura.',
    parameters: z.object({
      period: z.enum(['all-time', 'year', 'month']).optional().default('all-time').describe('Periodo de tiempo: all-time, year (este año), month (este mes)')
    }),
    execute: async (params: any) => await getReadingStats(params)
  }
};
