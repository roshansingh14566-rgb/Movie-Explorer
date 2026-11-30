const BASE_URL = "https://api.testingapis.com/api/Movies";

export async function getMovies({
  query = "",
  page = 1,
  limit = 12,
} = {}) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    sort: "rating",
    order: "desc",
  });

  if (query.trim()) {
    params.set("q", query.trim());
  }

  const response = await fetch(`${BASE_URL}?${params}`);

  if (!response.ok) {
    throw new Error("Unable to fetch movies");
  }

  const movies = await response.json();

  return {
    movies,
    totalPages: Math.max(
      1,
      Number(response.headers.get("X-Total-Pages") || 1)
    ),
  };
}

export async function getMovieDetails(id) {
  const response = await fetch(
    `https://api.testingapis.com/api/Movies/${id}`
  );

  if (!response.ok) {
    throw new Error("Movie details fetch failed");
  }

  return response.json();
}