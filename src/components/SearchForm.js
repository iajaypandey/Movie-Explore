import React, { useState } from 'react';

const SearchForm = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (searchTerm && searchTerm !== '') {
      onSearch(searchTerm);
      setSearchTerm('');
    } else {
      onSearch(''); // This will reload initial movies
    }
  };

  return (
    <header className="header">
      <h1 className="app-title">🎬 CineSearch</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="search"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </form>
    </header>
  );
};

export default SearchForm;