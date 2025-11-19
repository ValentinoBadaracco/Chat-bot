'use client'
import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Book {
  id: string;
  bookId: string;
  bookTitle: string;
  bookAuthors: string[];
  bookThumbnail?: string;
  priority?: 'high' | 'medium' | 'low';
  notes?: string;
  addedAt: string;
}

interface BookRead {
  id: string;
  bookId: string;
  bookTitle: string;
  bookAuthors: string[];
  bookThumbnail?: string;
  rating?: number;
  review?: string;
  dateFinished: string;
}

interface Stats {
  totalBooksRead: number;
  averageRating: number | null;
  booksInReadingList: number;
  period: string;
}

export default function ProfilePage() {
  const [readingList, setReadingList] = useState<Book[]>([]);
  const [booksRead, setBooksRead] = useState<BookRead[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const response = await fetch('/api/profile');
      if (response.ok) {
        const data = await response.json();
        setReadingList(data.readingList || []);
        setBooksRead(data.booksRead || []);
        setStats(data.stats || null);
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = (book: Book) => {
    setSelectedBook(book);
    setShowRatingModal(true);
  };

  const handleConfirmRead = async () => {
    if (!selectedBook) return;

    try {
      const response = await fetch('/api/mark-as-read', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookId: selectedBook.bookId,
          rating: rating > 0 ? rating : undefined,
          review: review.trim() || undefined
        })
      });

      if (response.ok) {
        setShowRatingModal(false);
        setSelectedBook(null);
        setRating(0);
        setReview('');
        loadData(); // Recargar datos
      }
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  const handleRemoveFromList = async (bookId: string) => {
    if (!confirm('¿Eliminar este libro de tu lista?')) return;

    try {
      const response = await fetch('/api/reading-list', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId })
      });

      if (response.ok) {
        loadData(); // Recargar datos
      }
    } catch (error) {
      console.error('Error removing book:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Cargando perfil...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">📚 Mi Perfil</h1>
          <Link 
            href="/"
            className="text-blue-600 hover:text-blue-700"
          >
            ← Volver al Chat
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Estadísticas */}
        {stats && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-xl font-bold mb-4">📊 Estadísticas</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">{stats.totalBooksRead}</div>
                <div className="text-sm text-gray-600">Libros Leídos</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600">
                  {stats.averageRating ? stats.averageRating.toFixed(1) : 'N/A'}
                </div>
                <div className="text-sm text-gray-600">Calificación Promedio</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600">{stats.booksInReadingList}</div>
                <div className="text-sm text-gray-600">Por Leer</div>
              </div>
            </div>
          </div>
        )}

        {/* Lista de Lectura */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">📖 Quiero Leer</h2>
          {readingList.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              Tu lista está vacía. ¡Usa el chat para agregar libros!
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {readingList.map((book) => (
                <div key={book.id} className="border rounded-lg p-4 hover:shadow-lg transition flex flex-col">
                  {book.bookThumbnail && (
                    <img 
                      src={book.bookThumbnail} 
                      alt={book.bookTitle}
                      className="w-full h-48 object-cover rounded mb-3"
                    />
                  )}
                  <h3 className="font-semibold text-sm mb-1 line-clamp-2">{book.bookTitle}</h3>
                  <p className="text-xs text-gray-600 mb-2">
                    {book.bookAuthors?.join(', ') || 'Autor desconocido'}
                  </p>
                  {book.priority && (
                    <span className={`text-xs px-2 py-1 rounded inline-block mb-2 ${
                      book.priority === 'high' ? 'bg-red-100 text-red-700' :
                      book.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {book.priority === 'high' ? 'Alta' : 
                       book.priority === 'medium' ? 'Media' : 'Baja'} prioridad
                    </span>
                  )}
                  {book.notes && (
                    <p className="text-xs text-gray-500 mb-3 italic">"{book.notes}"</p>
                  )}
                  
                  {/* Botones de acción */}
                  <div className="mt-auto flex gap-2">
                    <button
                      onClick={() => handleMarkAsRead(book)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-2 rounded transition"
                    >
                      ✓ Leído
                    </button>
                    <button
                      onClick={() => handleRemoveFromList(book.bookId)}
                      className="bg-red-100 hover:bg-red-200 text-red-700 text-xs px-3 py-2 rounded transition"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Libros Leídos */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">✅ Libros Leídos</h2>
          {booksRead.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              Aún no has marcado ningún libro como leído.
            </p>
          ) : (
            <div className="space-y-4">
              {booksRead.map((book) => (
                <div key={book.id} className="border rounded-lg p-4 flex gap-4">
                  {book.bookThumbnail && (
                    <img 
                      src={book.bookThumbnail} 
                      alt={book.bookTitle}
                      className="w-24 h-32 object-cover rounded"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{book.bookTitle}</h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {book.bookAuthors?.join(', ') || 'Autor desconocido'}
                    </p>
                    {book.rating && (
                      <div className="flex items-center gap-1 mb-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className={i < book.rating! ? 'text-yellow-400' : 'text-gray-300'}>
                            ★
                          </span>
                        ))}
                        <span className="text-sm text-gray-600 ml-2">
                          {book.rating}/5
                        </span>
                      </div>
                    )}
                    {book.review && (
                      <p className="text-sm text-gray-700 italic">"{book.review}"</p>
                    )}
                    <p className="text-xs text-gray-500 mt-2">
                      Terminado: {new Date(book.dateFinished).toLocaleDateString('es-ES')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Modal de calificación */}
      {showRatingModal && selectedBook && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">¿Ya terminaste este libro?</h3>
            <div className="mb-4">
              <h4 className="font-semibold text-sm mb-2">{selectedBook.bookTitle}</h4>
              <p className="text-xs text-gray-600">
                {selectedBook.bookAuthors?.join(', ') || 'Autor desconocido'}
              </p>
            </div>

            {/* Rating con estrellas */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">
                Calificación (opcional)
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="text-3xl focus:outline-none transition"
                  >
                    {star <= rating ? '⭐' : '☆'}
                  </button>
                ))}
              </div>
            </div>

            {/* Reseña */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">
                Reseña (opcional)
              </label>
              <textarea
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="¿Qué te pareció?"
                className="w-full border rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                rows={3}
              />
            </div>

            {/* Botones */}
            <div className="flex gap-3">
              <button
                onClick={handleConfirmRead}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition"
              >
                Confirmar
              </button>
              <button
                onClick={() => {
                  setShowRatingModal(false);
                  setSelectedBook(null);
                  setRating(0);
                  setReview('');
                }}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-2 rounded-lg transition"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
