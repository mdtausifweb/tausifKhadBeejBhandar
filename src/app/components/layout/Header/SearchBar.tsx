'use client';

import React, { useState } from 'react';

interface SearchSuggestion {
  id: string;
  title: string;
  type: 'product' | 'category';
}

export const SearchBar: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const mockSuggestions: SearchSuggestion[] = [
    { id: '1', title: 'NPK Fertilizer', type: 'product' },
    { id: '2', title: 'Organic Fertilizer', type: 'product' },
    { id: '3', title: 'Pesticide Spray', type: 'product' },
    { id: '4', title: 'Fertilizers', type: 'category' },
    { id: '5', title: 'Pesticides', type: 'category' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.length > 0) {
      const filtered = mockSuggestions.filter(item =>
        item.title.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    setShowSuggestions(false);
    if (suggestion.type === 'category') {
      window.location.href = `/categories/${suggestion.title.toLowerCase().replace(/\s/g, '-')}`;
    } else {
      window.location.href = `/products?search=${encodeURIComponent(suggestion.title)}`;
    }
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for products..."
          value={searchQuery}
          onChange={handleInputChange}
          onFocus={() => searchQuery && setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          className="search-input"
        />
        <button type="submit" className="search-button" aria-label="Search">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15Z" stroke="currentColor" strokeWidth="2"/>
            <path d="M17 17L12.5 12.5" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </button>
      </form>

      {/* Autocomplete suggestions */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="search-suggestions">
          <ul className="suggestions-list">
            {suggestions.map((suggestion) => (
              <li key={suggestion.id} className="suggestion-item">
                <button
                  type="button"
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="suggestion-button"
                >
                  <span className="suggestion-icon">
                    {suggestion.type === 'category' ? '📁' : '🛍️'}
                  </span>
                  <span className="suggestion-text">{suggestion.title}</span>
                  <span className="suggestion-type">{suggestion.type}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
