import { useState, useEffect } from "react";
import { Link, Routes, Route } from "react-router-dom";
import { getMovies } from "./services/movieApi";
import MovieDetails from "./pages/MovieDetails";
import useDebounce from "./hooks/useDebounce";
import { useFavorites } from "./context/FavoritesContext";
import Favorites from "./pages/Favorites";


function HomePage() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { toggleFavorite, isFavorite } = useFavorites();
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  

  // Wait until the user stops typing
  const debouncedSearch = useDebounce(search, 500);

  // Reset pagination when search changes
  useEffect(() => {
    setPage(1);
    setHasMore(true);
  }, [debouncedSearch]);

  // Fetch movies with pagination
  useEffect(() => {
    async function fetchMovies() {
      if (page === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }

      setError("");

      try {
        const data = await getMovies({
          query: debouncedSearch,
          page: page,
          limit: 12,
        });

        if (page === 1) {
          setMovies(data.movies);
        } else {
          setMovies((prev) => {
            const existingIds = new Set(prev.map((movie) => movie.id));

            const newMovies = data.movies.filter(
              (movie) => !existingIds.has(movie.id)
            );

            return [...prev, ...newMovies];
          });
        }

        setHasMore(
          page < data.totalPages || data.movies.length === 12
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    }

    fetchMovies();
  }, [debouncedSearch, page]);

  return (
    <div className="min-h-screen bg-[#09090f] text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <h1 className="text-2xl font-bold">
          Cine<span className="text-violet-500">Scope</span>
        </h1>

        <div className="hidden gap-8 text-sm text-gray-400 md:flex">
          <a href="/" className="text-white">Home</a>
          <a href="#movies" className="hover:text-white">Explore</a>
          <a href="#movies" className="hover:text-white">Movies</a>
        </div>

        <Link to="/favorites" className="hover:text-white">
          ♥ Favorites
        </Link>

        <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-400">
          Movie Explorer
        </span>
      </nav>

      {/* Hero */}
      <section className="mx-5 mt-8 overflow-hidden rounded-3xl bg-gradient-to-br from-violet-950 via-[#171329] to-[#0d0d15] p-8 md:mx-12 md:p-16">
        <p className="mb-4 text-sm font-semibold tracking-[3px] text-violet-400">
          YOUR MOVIE DESTINATION
        </p>

        <h2 className="max-w-2xl text-4xl font-bold leading-tight md:text-6xl">
          Discover movies.
          <br />
          Explore stories.
        </h2>

        <p className="mt-5 max-w-xl text-gray-400">
          Explore legendary films, discover your next favourite
          and dive into the world of cinema.
        </p>

        <a
          href="#movies"
          className="mt-8 inline-block rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500"
        >
          Explore Collection →
        </a>
      </section>

      {/* Movies Section */}
      <section id="movies" className="mx-5 mt-12 md:mx-12">

        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold tracking-widest text-violet-400">
              MOVIE COLLECTION
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              Explore Movies
            </h2>

            <p className="mt-2 text-gray-500">
              Discover movies, ratings and stories.
            </p>
          </div>

          {/* Search */}
          <input
            type="text"
            placeholder="Search a movie..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#14141d] px-5 py-3 outline-none transition focus:border-violet-500 md:max-w-sm"
          />
        </div>

        {/* Loading */}
        {loading && (
          <div className="py-20 text-center text-gray-400">
            Searching movies...
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-center text-red-400">
            {error}
          </div>
        )}

        {/* Movie Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">

            {movies.map((movie) => (
              <div
                key={movie.id}
                className="group overflow-hidden rounded-2xl border border-white/5 bg-[#14141d] transition hover:-translate-y-2 hover:border-violet-500/40"
              >
                <Link to={`/movie/${movie.id}`}>
                  <div className="relative aspect-[2/3] overflow-hidden bg-gray-900">
                    <img
                      src={movie.poster}
                      alt={`${movie.title} poster`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          "https://placehold.co/600x900/14141d/ffffff?text=Poster+Unavailable";
                      }}
                    />

                    <div className="absolute left-3 top-3 rounded-lg bg-black/80 px-3 py-1 text-sm font-bold text-yellow-400">
                      ★ {movie.rating}
                    </div>
                  </div>
                </Link>

                <div className="p-4">
                  <Link to={`/movie/${movie.id}`}>
                    <h3 className="truncate font-semibold hover:text-violet-400">
                      {movie.title}
                    </h3>
                  </Link>

                  <p className="mt-1 text-sm text-gray-400">
                    {movie.year}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {movie.genres?.slice(0, 2).map((genre) => (
                      <span
                        key={genre}
                        className="rounded-md bg-violet-500/10 px-2 py-1 text-xs text-violet-300"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => toggleFavorite(movie)}
                    className={`mt-4 w-full rounded-lg px-3 py-2 text-sm font-medium transition ${
                      isFavorite(movie.id)
                        ? "bg-pink-500/15 text-pink-400"
                        : "bg-white/5 text-gray-300 hover:bg-pink-500/10 hover:text-pink-400"
                    }`}
                  >
                    {isFavorite(movie.id) ? "♥ Saved" : "♡ Add to Favorites"}
                  </button>
                </div>
              </div>
            ))}

          </div>
        )}

        {/* Empty State */}
        {!loading && !error && movies.length === 0 && (
          <div className="py-20 text-center">
            <h3 className="text-xl font-semibold">
              No movies found
            </h3>

            <p className="mt-2 text-gray-400">
              Try searching with another movie name.
            </p>
          </div>
        )}

        {hasMore && movies.length > 0 && (
          <div className="flex justify-center mt-10 mb-12">
            <button
              onClick={() => setPage((prev) => prev + 1)}
              disabled={loadingMore}
              className="px-8 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold transition disabled:opacity-50"
            >
              {loadingMore ? "Loading Movies..." : "Load More Movies"}
            </button>
          </div>
        )}

      </section>

      {/* Footer */}
      <footer className="mt-20 border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        CineScope · Movie Explorer
      </footer>

    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/movie/:id" element={<MovieDetails />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}

export default App;