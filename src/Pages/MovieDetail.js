import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { isFavorite, addToFavorites, removeFromFavorites } from "../utils";
import "../css/MovieDetail.css";

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [favorite, setFavorite] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch("/movies.json");
        const data = await response.json();
        const foundMovie = data.movies.find(movie => movie.id === parseInt(id));
        
        if (foundMovie) {
          setMovie(foundMovie);
          setFavorite(isFavorite(foundMovie.id));
        } else {
          setError(`Movie with ID ${id} not found`);
        }
        setLoading(false);
      } catch (err) {
        setError(`Failed to load movie details: ${err.message}`);
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  const handleFavoriteClick = () => {
    if (favorite) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie);
    }
    setFavorite(!favorite);
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="spinner-border text-danger" style={{ width: '3rem', height: '3rem' }} role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="alert alert-danger" role="alert">
          Error: {error}
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="error-container d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="alert alert-warning" role="alert">
          Movie not found
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="movie-detail-container">
      <div 
        className="movie-backdrop" 
        style={{ backgroundImage: `url(${movie.backdrop_path})` }}
      ></div>
      
      <div className="movie-detail-content">
        <div className="movie-poster-container">
          <img 
            src={movie.poster_path} 
            alt={movie.title} 
            className="movie-poster" 
          />
        </div>
        
        <div className="movie-details">
          <h1>{movie.title}</h1>
          
          <div className="movie-meta-info">
            <span className="release-date">{formatDate(movie.release_date)}</span>
            {movie.runtime && <span className="runtime">{movie.runtime} min</span>}
            <span className="rating">Rating: {movie.vote_average}/10</span>
          </div>
          
          <div className="genre-list">
            {movie.genres?.map(genre => (
              <span key={genre.id} className="genre-tag">{genre.name}</span>
            ))}
          </div>
          
          <p className="movie-description">{movie.overview}</p>
          
          <button 
            className={`favorite-btn ${favorite ? 'is-favorite' : ''}`}
            onClick={handleFavoriteClick}
          >
            {favorite ? 'Remove from Favorites' : 'Add to Favorites'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;