import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieDetails } from "../services/movieApi";
import { useFavorites } from "../context/FavoritesContext";

function MovieDetails() {
  const { id } = useParams();
  const { toggleFavorite, isFavorite } = useFavorites();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDetails() {
      setLoading(true);
      setError("");

      try {
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchDetails();
  }, [id]);

  // Loading State
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090f] text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-violet-500/20 border-t-violet-500" />
          <p className="text-gray-400">Loading movie details...</p>
        </div>
      </div>
    );
  }

  // Error State
  if (error || !movie) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090f] px-6 text-white">
        <div className="text-center">
          <h2 className="text-3xl font-bold">Movie not found</h2>

          <p className="mt-3 text-gray-400">
            Unable to load movie details.
          </p>

          <Link
            to="/"
            className="mt-6 inline-block rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const saved = isFavorite(movie.id);

  return (
    <div className="min-h-screen overflow-hidden bg-[#09090f] text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <Link to="/" className="text-2xl font-bold tracking-tight">
          Cine<span className="text-violet-500">Scope</span>
        </Link>

        <Link
          to="/favorites"
          className="rounded-lg px-4 py-2 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white"
        >
          ♥ Favorites
        </Link>
      </nav>

      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-40 h-96 w-96 rounded-full bg-violet-700/10 blur-[120px]" />

      {/* Back Button */}
      <div className="relative mx-auto max-w-7xl px-6 pt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-400 transition hover:border-violet-500/30 hover:text-white"
        >
          ← Back to movies
        </Link>
      </div>

      {/* Main Content */}
      <main className="relative mx-auto max-w-7xl px-6 py-10">

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[340px_1fr] lg:gap-16">

          {/* Poster */}
          <div className="mx-auto w-full max-w-sm lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#14141d] shadow-2xl shadow-violet-950/20">
              <img
                src={movie.poster}
                alt={`${movie.title} poster`}
                className="aspect-[2/3] w-full object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://placehold.co/600x900/14141d/ffffff?text=Poster+Unavailable";
                }}
              />
            </div>

            {/* Poster Rating */}
            <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4">
              <span className="text-2xl text-yellow-400">★</span>

              <div>
                <p className="text-xl font-bold text-yellow-400">
                  {movie.rating ?? "N/A"}
                  <span className="text-sm text-gray-500"> / 10</span>
                </p>

                <p className="text-xs text-gray-500">
                  Movie Rating
                </p>
              </div>
            </div>
          </div>

          {/* Movie Information */}
          <div className="pt-2">

            <p className="text-sm font-bold tracking-[3px] text-violet-400">
              MOVIE DETAILS
            </p>

            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
              {movie.title}
            </h1>

            {/* Meta Information */}
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-gray-400">

              {movie.year && (
                <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  {movie.year}
                </span>
              )}

              {movie.runtimeMinutes && (
                <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  {movie.runtimeMinutes} min
                </span>
              )}

              <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                Movie
              </span>
            </div>

            {/* Favorite Button */}
            <button
              onClick={() => toggleFavorite(movie)}
              className={`mt-7 flex items-center gap-2 rounded-xl px-6 py-3 font-semibold transition ${
                saved
                  ? "border border-pink-500/20 bg-pink-500/10 text-pink-400"
                  : "border border-white/10 bg-white/5 text-gray-300 hover:border-pink-500/30 hover:bg-pink-500/10 hover:text-pink-400"
              }`}
            >
              <span className="text-xl">{saved ? "♥" : "♡"}</span>
              {saved ? "Saved to Favorites" : "Add to Favorites"}
            </button>

            {/* Genres */}
            {movie.genres?.length > 0 && (
              <div className="mt-8">
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">
                  Genres
                </h2>

                <div className="flex flex-wrap gap-2">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre}
                      className="rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Overview */}
            <div className="mt-9">
              <h2 className="text-xl font-bold">
                About the Movie
              </h2>

              <p className="mt-3 leading-8 text-gray-400">
                {movie.overview ||
                  "Movie overview is not available in the current dataset."}
              </p>
            </div>

            {/* Director */}
            <div className="mt-8">
              <h2 className="text-xl font-bold">
                Director
              </h2>

              <p className="mt-3 text-gray-400">
                {movie.director || "Information not available"}
              </p>
            </div>

            {/* Cast */}
            <div className="mt-8">
              <h2 className="text-xl font-bold">
                Cast
              </h2>

              {movie.cast?.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-3">
                  {movie.cast.map((actor) => (
                    <span
                      key={actor}
                      className="rounded-xl border border-white/10 bg-[#14141d] px-4 py-3 text-sm text-gray-300 transition hover:border-violet-500/30"
                    >
                      {actor}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-gray-400">
                  Cast information not available.
                </p>
              )}
            </div>

            {/* Box Office */}
            {movie.boxOffice != null && (
              <div className="mt-8">
                <h2 className="text-xl font-bold">
                  Box Office
                </h2>

                <div className="mt-3 inline-block rounded-xl border border-green-500/20 bg-green-500/5 px-5 py-4">
                  <p className="text-xl font-bold text-green-400">
                    ${Number(movie.boxOffice).toLocaleString()}
                  </p>
                </div>
              </div>
            )}

            {/* Trailer */}
            <div className="mt-9 rounded-2xl border border-white/10 bg-[#14141d] p-5">
              <h2 className="text-lg font-bold">
                Movie Trailer
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-400">
                Official trailer is not directly available through our API.
              </p>

              <a
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                  movie.title + " official trailer"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold transition hover:bg-red-500"
              >
                ▶ Search Trailer on YouTube
              </a>
            </div>

          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        CineScope · Movie Explorer
      </footer>
    </div>
  );
}

export default MovieDetails;