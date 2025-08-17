let movieData = null;

export const loadMovieData = async () => {
  if (!movieData) {
    const response = await fetch('/movies.json');
    movieData = await response.json();
  }
  return movieData;
};

export const getMovies = async () => {
  const data = await loadMovieData();
  return data.movies;
};

export const getCategories = async () => {
  const data = await loadMovieData();
  return data.categories;
};

export const getGenres = async () => {
  const data = await loadMovieData();
  return data.genres;
};

export const getMovieById = async (id) => {
  const movies = await getMovies();
  return movies.find(movie => String(movie.id) === String(id));
};


export const getMoviesByCategory = async (category) => {
  const [movies, categories] = await Promise.all([getMovies(), getCategories()]);
  const movieIds = categories[category] || [];
  return movies.filter(movie => movieIds.includes(movie.id));
};