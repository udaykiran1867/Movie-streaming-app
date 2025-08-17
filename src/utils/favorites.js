const FAVORITES_KEY = 'netflix-favorites';

const getFavorites = () => {
  try {
    const favorites = localStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error('Error reading favorites:', error);
    return [];
  }
};

const addToFavorites = (movie) => {
  try {
    const favorites = getFavorites();
    if (!favorites.some(fav => fav.id === movie.id)) {
      const updatedFavorites = [...favorites, movie];
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
      window.dispatchEvent(new Event('favoritesUpdated'));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error adding favorite:', error);
    return false;
  }
};

const removeFromFavorites = (id) => {
  try {
    const favorites = getFavorites();
    const updatedFavorites = favorites.filter(movie => movie.id !== id);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
    window.dispatchEvent(new Event('favoritesUpdated'));
    return true;
  } catch (error) {
    console.error('Error removing favorite:', error);
    return false;
  }
};

const isFavorite = (id) => {
  const favorites = getFavorites();
  return favorites.some(movie => movie.id === id);
};

export {
  getFavorites,
  addToFavorites,
  removeFromFavorites,
  isFavorite
};