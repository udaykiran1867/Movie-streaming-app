import React, { useState, useEffect } from 'react';
import { getMoviesByCategory } from '../utils/moviesData';
import MovieCard from './MovieCard';
import '../css/Row.css';

export const Row = ({ title, category, isLargeRow = false }) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      const movies = await getMoviesByCategory(category);
      setMovies(movies);
    };
    fetchMovies();
  }, [category]);

  return (
    <div className="row">
      <h2 className="row-title">{title}</h2>
      <div className="row-posters">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} isLargeRow={isLargeRow} />
        ))}
      </div>
    </div>
  );
};