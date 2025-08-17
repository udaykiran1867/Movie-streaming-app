import React, { useState, useEffect } from 'react';
import { getMovies,getGenres } from '../utils/moviesData';
import MovieCard from '../Components/MovieCard';
import '../css/Search.css';

const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const [movies, genres] = await Promise.all([getMovies(), getGenres()]);
      setGenres(genres);
      
      if (query.trim() === '' && !selectedGenre) {
        setResults([]);
        return;
      }

      const filtered = movies.filter(movie => {
        const matchesQuery = movie.title.toLowerCase().includes(query.toLowerCase());
        const matchesGenre = !selectedGenre || 
          movie.genres.some(g => g.id === parseInt(selectedGenre));
        return matchesQuery && matchesGenre;
      });

      setResults(filtered);
    };
    fetchData();
  }, [query, selectedGenre]);

  return (
    <div className="search-page">
      <div className="search-container">
        <input
          type="text"
          placeholder="Search for movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
        />
        <select
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
          className="genre-select"
        >
          <option value="">All Genres</option>
          {genres.map(genre => (
            <option key={genre.id} value={genre.id}>{genre.name}</option>
          ))}
        </select>
      </div>
      
      <div className="search-results">
        {results.length > 0 ? (
          results.map(movie => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              isLargeRow={false}
            />
          ))
        ) : (
          <div className="no-results">
            {query || selectedGenre ? "No movies found" : "Search for movies above"}
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;