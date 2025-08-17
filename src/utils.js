export const getFavorites = () => {
  const favorites = localStorage.getItem('netflix-favorites');
  return favorites ? JSON.parse(favorites) : [];
};

export const addToFavorites = (movie) => {
  const favorites = getFavorites();
  if (!favorites.some(fav => fav.id === movie.id)) {
    favorites.push(movie);
    localStorage.setItem('netflix-favorites', JSON.stringify(favorites));
  }
};

export const removeFromFavorites = (id) => {
  const favorites = getFavorites();
  const updatedFavorites = favorites.filter(movie => movie.id !== id);
  localStorage.setItem('netflix-favorites', JSON.stringify(updatedFavorites));
};

export const isFavorite = (id) => {
  const favorites = getFavorites();
  return favorites.some(movie => movie.id === id);
};