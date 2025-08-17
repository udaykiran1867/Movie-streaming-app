import React, { useState, useEffect } from 'react';
import { getMovies } from '../utils/moviesData';
import '../css/Banner.css'


const Banner = () => {
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setIsLoading(true);
        const movies = await getMovies();
        const randomMovie = movies[Math.floor(Math.random() * movies.length)];
        setMovie(randomMovie);
      } catch (error) {
        console.error('Error fetching movies:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchMovie();
  }, []);

  if (isLoading) {
    return <div className="banner-loading" style={{ marginTop: '80px' }} />;
  }

  if (!movie) {
    return <div className="banner-loading" style={{ marginTop: '80px' }}>Failed to load movie data</div>;
  }

  return (
    <div className="banner">
      <div 
        className="banner-background"
        style={{
          backgroundImage: `url("https://image.tmdb.org/t/p/original${movie.backdrop_path}")`
        }}
      />
      <div className="banner-content">
        <h1 className="banner-title">{movie.title}</h1>
        <p className="banner-description">
          {movie.overview?.length > 180 ? `${movie.overview.substring(0, 180)}...` : movie.overview}
        </p>
        <div className="banner-buttons">
          <button className="banner-button banner-button--primary">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
            </svg>
            Play
          </button>
          <button className="banner-button banner-button--secondary">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 4V20M4 12H20" stroke="currentColor" strokeWidth="2"/>
            </svg>
            My List
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;