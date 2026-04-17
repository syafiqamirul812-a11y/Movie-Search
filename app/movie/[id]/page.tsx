interface MovieDetail {
  Title: string;
  Year: string;
  Poster: string;
  Plot: string;
  Director: string;
  Actors: string;
  Genre: string;
  imdbRating: string;
  Runtime: string;
}

export default async function MoviePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const res = await fetch(
    `https://www.omdbapi.com/?i=${id}&apikey=${process.env.NEXT_PUBLIC_OMDB_API_KEY}`
  );
  const movie: MovieDetail = await res.json();

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <a href="/" className="text-blue-400 hover:text-blue-300 mb-6 inline-block">
        ← Back to Search
      </a>

      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8 mt-4">
        <div className="flex-shrink-0">
          <img
            src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
            alt={movie.Title}
            className="w-64 rounded-xl shadow-lg"
          />
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-bold">{movie.Title}</h1>

          <div className="flex gap-3 flex-wrap">
            <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-bold">
              ⭐ {movie.imdbRating}
            </span>
            <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">
              {movie.Year}
            </span>
            <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">
              {movie.Runtime}
            </span>
            <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">
              {movie.Genre}
            </span>
          </div>

          <p className="text-gray-300 leading-relaxed">{movie.Plot}</p>

          <div className="mt-2">
            <p className="text-gray-400">
              <span className="text-white font-semibold">Director:</span> {movie.Director}
            </p>
            <p className="text-gray-400 mt-1">
              <span className="text-white font-semibold">Cast:</span> {movie.Actors}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}