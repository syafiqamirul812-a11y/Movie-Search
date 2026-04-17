'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

export default function Home() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('favorites');
    if (stored) setFavorites(JSON.parse(stored));
  }, []);

  function toggleFavorite(movie: Movie) {
    const exists = favorites.find((m) => m.imdbID === movie.imdbID);
    const updated = exists
      ? favorites.filter((m) => m.imdbID !== movie.imdbID)
      : [...favorites, movie];
    setFavorites(updated);
    localStorage.setItem('favorites', JSON.stringify(updated));
  }

  async function searchMovies() {
    if (!query) return;
    setLoading(true);
    setError('');
    setSearched(true);
    const res = await fetch(
      `https://www.omdbapi.com/?s=${query}&apikey=${process.env.NEXT_PUBLIC_OMDB_API_KEY}`
    );
    const data = await res.json();
    if (data.Response === 'True') {
      setMovies(data.Search);
    } else {
      setMovies([]);
      setError('No movies found. Try a different title!');
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#07070e] text-white overflow-x-hidden">

      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-purple-800 opacity-10 rounded-full blur-[120px]"></div>
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-800 opacity-10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 left-1/2 w-[400px] h-[400px] bg-pink-800 opacity-10 rounded-full blur-[120px]"></div>
      </div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-10 py-6 border-b border-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-lg shadow-lg shadow-purple-900/50">
            🎬
          </div>
          <div>
            <span className="text-xl font-black tracking-tight">CineSearch</span>
            <span className="ml-2 text-[10px] text-purple-400 bg-purple-400/10 px-2 py-0.5 rounded-full border border-purple-400/20 uppercase tracking-widest">Beta</span>
          </div>
        </div>
        <Link href="/favorites" className="relative flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-red-500/10 to-pink-500/10 border border-red-500/20 hover:border-red-500/50 transition-all duration-300 group">
          <span className="text-red-400 group-hover:scale-110 transition-transform">❤️</span>
          <span className="text-sm font-medium text-red-300">Favorites</span>
          {favorites.length > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg shadow-red-900/50">
              {favorites.length}
            </span>
          )}
        </Link>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 text-center pt-20 pb-14 px-8">
        <div className="inline-block mb-4 text-xs text-purple-400 bg-purple-400/10 px-4 py-1.5 rounded-full border border-purple-400/20 uppercase tracking-widest">
          🌟 Millions of movies at your fingertips
        </div>
        <h1 className="text-6xl md:text-7xl font-black mb-4 leading-tight">
          <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            Discover Your
          </span>
          <br />
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Next Favorite Film
          </span>
        </h1>
        <p className="text-gray-500 text-lg mb-10 max-w-md mx-auto">
          Search any movie title and explore details, ratings, and more.
        </p>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-30"></div>
          <div className="relative flex gap-3 bg-white/5 border border-white/10 rounded-2xl p-2 backdrop-blur-sm">
            <span className="flex items-center pl-3 text-gray-500">🔍</span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && searchMovies()}
              placeholder="e.g. Inception, The Dark Knight..."
              className="flex-1 bg-transparent focus:outline-none text-white placeholder-gray-600 text-base py-2"
            />
            <button
              onClick={searchMovies}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-xl font-bold transition-all duration-200 shadow-lg shadow-purple-900/40 hover:shadow-purple-900/60 hover:scale-105 active:scale-95"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 pb-20">

        {/* Spinner */}
        {loading && (
          <div className="flex flex-col justify-center items-center my-20 gap-4">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 border-4 border-purple-500/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-transparent border-t-purple-500 rounded-full animate-spin"></div>
              <div className="absolute inset-2 border-4 border-transparent border-t-blue-400 rounded-full animate-spin" style={{animationDirection: 'reverse', animationDuration: '0.8s'}}></div>
            </div>
            <p className="text-gray-600 text-sm animate-pulse">Finding movies...</p>
          </div>
        )}

        {error && (
          <div className="text-center my-20">
            <p className="text-5xl mb-4">🎭</p>
            <p className="text-gray-400 text-xl">{error}</p>
          </div>
        )}

        {/* Results Label */}
        {movies.length > 0 && !loading && (
          <div className="flex items-center gap-4 mb-8">
            <p className="text-gray-600 text-xs uppercase tracking-widest">
              {movies.length} results for
            </p>
            <span className="text-white font-bold text-sm bg-white/5 px-3 py-1 rounded-full border border-white/10">
              "{query}"
            </span>
            <div className="flex-1 h-px bg-white/5"></div>
          </div>
        )}

        {/* Empty State */}
        {!searched && !loading && (
          <div className="text-center mt-8 opacity-40">
            <p className="text-6xl mb-4">🍿</p>
            <p className="text-gray-500">Your movie adventure starts here</p>
          </div>
        )}

        {/* Movie Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {movies.map((movie, index) => {
            const isFavorite = favorites.some((m) => m.imdbID === movie.imdbID);
            return (
              <div
                key={`${movie.imdbID}-${index}`}
                className="group relative rounded-2xl overflow-hidden bg-white/3 border border-white/5 hover:border-purple-500/40 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-900/30 hover:-translate-y-2 cursor-pointer"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Link href={`/movie/${movie.imdbID}`}>
                  <div className="relative overflow-hidden aspect-[2/3]">
                    <img
                      src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
                      alt={movie.Title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-80 transition-opacity duration-300"></div>
                    {/* View label */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs px-4 py-2 rounded-full font-medium">
                        View Details
                      </span>
                    </div>
                  </div>
                </Link>

                <div className="p-3">
                  <h2 className="font-semibold text-sm text-white truncate leading-tight">{movie.Title}</h2>
                  <p className="text-gray-600 text-xs mt-0.5">{movie.Year}</p>
                </div>

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(movie)}
                  className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all duration-300 ${
                    isFavorite
                      ? 'bg-red-500/90 shadow-lg shadow-red-900/50 scale-100 backdrop-blur-sm'
                      : 'bg-black/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100'
                  }`}
                >
                  {isFavorite ? '❤️' : '🤍'}
                </button>

                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-purple-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}