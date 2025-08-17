import React, { useState, useEffect } from 'react';
import { getFavorites, removeFromFavorites } from '../utils';
import MovieCard from '../Components/MovieCard';
import '../css/Favorites.css';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const updateFavorites = () => {
      setFavorites(getFavorites());
    };
    
    updateFavorites();
    
    const handleFavoritesUpdate = () => {
      updateFavorites();
    };
    
    window.addEventListener('favoritesUpdated', handleFavoritesUpdate);
    window.addEventListener('storage', handleFavoritesUpdate);
    
    return () => {
      window.removeEventListener('favoritesUpdated', handleFavoritesUpdate);
      window.removeEventListener('storage', handleFavoritesUpdate);
    };
  }, []);

  const handleRemove = (id) => {
    removeFromFavorites(id);
    setFavorites(prev => prev.filter(movie => movie.id !== id));
  };

  return (
    <div className="favorites">
      <h1 className="favorites-title">My Favorites</h1>
      {favorites.length === 0 ? (
        <p className="no-favorites">You haven't added any favorites yet.</p>
      ) : (
        <div className="favorites-grid">
          {favorites.map(movie => (
            <div key={movie.id} className="favorite-item">
              <MovieCard movie={movie} isLargeRow />
              <button 
                className="remove-button"
                onClick={() => handleRemove(movie.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;