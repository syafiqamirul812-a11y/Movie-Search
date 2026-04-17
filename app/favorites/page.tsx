'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Movie[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('favorites');
    if (stored) setFavorites(JSON.parse(stored));
  }, []);

  function removeFavorite(imdbID: string) {
    const updated = favorites.filter((m) => m.imdbID !== imdbID);
    setFavorites(updated);
    localStorage.setItem('favorites', JSON.stringify(updated));
  }

  return (
    <main className="min-h-screen bg-[#07070e] text-white overflow-x-hidden">

      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-red-900 opacity-10 rounded-full blur-[120px]"></div>
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-pink-900 opacity-10 rounded-full blur-[120px]"></div>
      </div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-10 py-6 border-b border-white/5 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition">
          <div className="w-9 h-9 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-lg shadow-lg shadow-purple-900/50">
            🎬
          </div>
          <span className="text-xl font-black tracking-tight">CineSearch</span>
        </Link>
        <Link href="/" className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-white/20 transition text-sm text-gray-400 hover:text-white">
          ← Back to Search
        </Link>
      </nav>

      {/* Header */}
      <div className="relative z-10 px-10 pt-14 pb-10 max-w-6xl mx-auto">
        <p className="text-xs text-red-400 bg-red-400/10 px-3 py-1 rounded-full border border-red-400/20 uppercase tracking-widest inline-block mb-4">
          ❤️ Your Collection
        </p>
        <h1 className="text-5xl font-black bg-gradient-to-r from-red-400 via-pink-400 to-orange-400 bg-clip-text text-transparent mb-2">
          My Favorites
        </h1>
        <p className="text-gray-600">{favorites.length} saved movie{favorites.length !== 1 ? 's' : ''}</p>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-10 pb-20">
        {favorites.length === 0 ? (
          <div className="text-center mt-24">
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-5xl">
              🎬
            </div>
            <p className="text-white text-2xl font-bold mb-2">Nothing here yet</p>
            <p className="text-gray-600 mb-8">Start searching and tap ❤️ to save movies you love.</p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl font-bold hover:from-purple-500 hover:to-blue-500 transition-all hover:scale-105 shadow-lg shadow-purple-900/40"
            >
              🔍 Search Movies
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {favorites.map((movie) => (
              <div key={movie.imdbID} className="group relative rounded-2xl overflow-hidden bg-white/3 border border-white/5 hover:border-red-500/40 transition-all duration-500 hover:shadow-2xl hover:shadow-red-900/30 hover:-translate-y-2">
                <Link href={`/movie/${movie.imdbID}`}>
                  <div className="relative overflow-hidden aspect-[2/3]">
                    <img
                      src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
                      alt={movie.Title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs px-4 py-2 rounded-full font-medium">
                        View Details
                      </span>
                    </div>
                  </div>
                </Link>
                <div className="p-3">
                  <h2 className="font-semibold text-sm text-white truncate">{movie.Title}</h2>
                  <p className="text-gray-600 text-xs mt-0.5">{movie.Year}</p>
                </div>
                <button
                  onClick={() => removeFavorite(movie.imdbID)}
                  className="absolute top-2.5 right-2.5 w-8 h-8 bg-red-500/90 backdrop-blur-sm rounded-full flex items-center justify-center text-xs font-bold shadow-lg shadow-red-900/50 hover:bg-red-400 transition hover:scale-110 active:scale-90"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}