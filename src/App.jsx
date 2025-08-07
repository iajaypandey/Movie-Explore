import React, { useState, useEffect } from 'react';
import './App.css';
import Movie from './components/Movie';
import SearchForm from './components/SearchForm';

const API_URL = 'https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=3fd2be6f0c70a2a598f084ddfb75487c&page=1';
const SEARCH_API = 'https://api.themoviedb.org/3/search/movie?api_key=3fd2be6f0c70a2a598f084ddfb75487c&query=';

function App() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    getMovies(API_URL);
  }, []);

  const getMovies = async (url) => {
    try {
      const res = await fetch(url);
      const data = await res.json();
      setMovies(data.results);
    } catch (error) {
      console.error('Error fetching movies:', error);
    }
  };

  const handleSearch = (searchTerm) => {
    if (searchTerm === '') {
      getMovies(API_URL);
    } else {
      getMovies(SEARCH_API + searchTerm);
    }
  };

  return (
    <div className="App">
      <SearchForm onSearch={handleSearch} />
      <main className="main">
        {movies.map((movie) => (
          <Movie
            key={movie.id}
            title={movie.title}
            poster_path={movie.poster_path}
            vote_average={movie.vote_average}
            overview={movie.overview}
          />
        ))}
      </main>
    </div>
  );
}

export default App;