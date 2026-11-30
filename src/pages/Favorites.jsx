import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <div className="min-h-screen bg-[#09090f] text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <Link to="/" className="text-2xl font-bold">
          Cine<span className="text-violet-500">Scope</span>
        </Link>

        <Link
          to="/"
          className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 transition hover:bg-violet-500/10 hover:text-white"
        >
          Explore Movies
        </Link>
      </nav>

      {/* Main Section */}
      <main className="mx-auto max-w-7xl px-6 py-12 md:px-12">

        {/* Heading */}
        <div>
          <p className="text-sm font-semibold tracking-[3px] text-pink-400">
            YOUR COLLECTION
          </p>

          <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">
            My Favorites
          </h1>

          <p className="mt-3 text-gray-400">
            All the movies you love, collected in one place.
          </p>

          {favorites.length > 0 && (
            <div className="mt-6 inline-flex rounded-full border border-pink-500/20 bg-pink-500/10 px-4 py-2 text-sm text-pink-400">
              ♥ {favorites.length} saved {favorites.length === 1 ? "movie" : "movies"}
            </div>
          )}
        </div>

        {/* Empty State */}
        {favorites.length === 0 ? (
          <div className="mt-16 flex flex-col items-center rounded-3xl border border-white/10 bg-[#14141d] px-6 py-16 text-center">

            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-violet-500/10 text-4xl text-violet-400">
              ♡
            </div>

            <h2 className="text-2xl font-bold">
              Your collection is empty
            </h2>

            <p className="mt-3 max-w-md text-gray-400">
              You haven't saved any movies yet. Explore the collection and
              add your favourite films here.
            </p>

            <Link
              to="/"
              className="mt-7 rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500"
            >
              Discover Movies →
            </Link>
          </div>
        ) : (

          /* Favorites Grid */
          <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">

            {favorites.map((movie) => (
              <div
                key={movie.id}
                className="group overflow-hidden rounded-2xl border border-white/5 bg-[#14141d] transition duration-300 hover:-translate-y-2 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-950/20"
              >

                {/* Poster */}
                <Link to={`/movie/${movie.id}`}>
                  <div className="relative aspect-[2/3] overflow-hidden bg-gray-900">

                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          "https://placehold.co/600x900/14141d/ffffff?text=Poster+Unavailable";
                      }}
                    />

                    {/* Rating */}
                    {movie.rating != null && (
                      <div className="absolute left-3 top-3 rounded-lg bg-black/80 px-3 py-1 text-sm font-bold text-yellow-400">
                        ★ {movie.rating}
                      </div>
                    )}
                  </div>
                </Link>

                {/* Card Info */}
                <div className="p-4">

                  <Link to={`/movie/${movie.id}`}>
                    <h3 className="truncate font-semibold transition hover:text-violet-400">
                      {movie.title}
                    </h3>
                  </Link>

                  <p className="mt-1 text-sm text-gray-400">
                    {movie.year || "Year unavailable"}
                  </p>

                  {/* Genres */}
                  {movie.genres?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {movie.genres.slice(0, 2).map((genre) => (
                        <span
                          key={genre}
                          className="rounded-md bg-violet-500/10 px-2 py-1 text-xs text-violet-300"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Remove Favorite */}
                  <button
                    onClick={() => toggleFavorite(movie)}
                    className="mt-4 w-full rounded-lg border border-pink-500/10 bg-pink-500/10 px-3 py-2 text-sm font-medium text-pink-400 transition hover:border-pink-500/30 hover:bg-pink-500/20"
                  >
                    ♥ Remove Favorite
                  </button>
                </div>
              </div>
            ))}

          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        CineScope · Your Personal Movie Collection
      </footer>

    </div>
  );
}

export default Favorites;