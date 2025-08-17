import React from 'react';
import { Link } from 'react-router-dom';

import { addToFavorites, isFavorite, removeFromFavorites } from '../utils';
import '../css/MovieCard.css';
const IMAGE_URL = 'https://image.tmdb.org/t/p/original';
const MovieCard = ({ movie, isLargeRow }) => {
  const favorite = isFavorite(movie.id);
  const imageUrl = isLargeRow 
    ? `${IMAGE_URL}${movie.poster_path}`
    : `${IMAGE_URL}${movie.backdrop_path}`;

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    if (favorite) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie);
    }
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <Link to={`/movie/${movie.id}`} className={`movie-card ${isLargeRow ? 'large' : ''}`}>
      <img 
        src={imageUrl} 
        alt={movie.title || movie.name}
        className={`movie-poster ${isLargeRow ? 'large-poster' : ''}`}
      />
      <div className="movie-info">
        <h3 className="movie-title">{movie.title || movie.name}</h3>
        <div className="movie-rating">
          <span>⭐ {movie.vote_average}</span>
          <button 
            className={`favorite-button ${favorite ? 'favorited' : ''}`}
            onClick={handleFavoriteClick}
          >
            {favorite ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;