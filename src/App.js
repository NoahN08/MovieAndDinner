import React, { useState, useEffect } from 'react';
import './App.css';
import RestaurantCard from './components/RestaurantCard';
import MovieCard from './components/MovieCard';
import { fetchRandomRestaurant, fetchRandomMovie } from './yelpAndTmdb';

const cityOptions = [
  'Las Vegas',
  'New York',
  'Los Angeles',
  'Chicago',
  'San Francisco'
];

const movieGenres = [
  { id: '', label: 'Any Genre' },
  { id: '28', label: 'Action' },
  { id: '35', label: 'Comedy' },
  { id: '18', label: 'Drama' },
  { id: '27', label: 'Horror' },
  { id: '10749', label: 'Romance' },
  { id: '878', label: 'Sci-Fi' }
];

const FAVORITES_KEY = 'dinner-movie-favorites';

function App() {
  const [restaurant, setRestaurant] = useState(null);
  const [movie, setMovie] = useState(null);
  const [selectedCity, setSelectedCity] = useState('Las Vegas');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [savedPairs, setSavedPairs] = useState([]);

  const loadSavedPairs = () => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(FAVORITES_KEY) || '[]');
      setSavedPairs(Array.isArray(saved) ? saved : []);
    } catch {
      setSavedPairs([]);
    }
  };

  /* eslint-disable react-hooks/exhaustive-deps */
  useEffect(() => {
    loadSavedPairs();
    fetchNewMatchup();
  }, []);
  /* eslint-enable react-hooks/exhaustive-deps */

  useEffect(() => {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(savedPairs));
  }, [savedPairs]);

  const setPairError = (restaurantData, movieData) => {
    if (restaurantData?.error) {
      return `Yelp Error: ${restaurantData.message}`;
    }
    if (movieData?.error) {
      return `TMDB Error: ${movieData.message}`;
    }
    return null;
  };

  const fetchNewMatchup = async ({ restaurantOnly = false, movieOnly = false } = {}) => {
    setIsLoading(true);
    setError(null);

    if (!movieOnly) setMovie(null);
    if (!restaurantOnly) setRestaurant(null);

    try {
      const promises = [];

      if (!movieOnly) {
        promises.push(fetchRandomRestaurant(selectedCity));
      }
      if (!restaurantOnly) {
        promises.push(fetchRandomMovie(selectedGenre));
      }

      const results = await Promise.all(promises);
      const [restaurantData, movieData] = !movieOnly && !restaurantOnly
        ? results
        : movieOnly
          ? [null, results[0]]
          : [results[0], null];

      if (restaurantData) setRestaurant(restaurantData);
      if (movieData) setMovie(movieData);

      const pairError = setPairError(restaurantData, movieData);
      if (pairError) setError(pairError);
    } catch (err) {
      console.error('Failed to fetch matchup:', err);
      setError(err.message || 'Failed to fetch data. Please check your network connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSavePair = () => {
    if (!restaurant || !movie || restaurant.error || movie.error) return;

    const pairKey = `${restaurant.name}-${movie.title}-${selectedCity}-${selectedGenre}`;
    if (savedPairs.some(pair => pair.key === pairKey)) return;

    setSavedPairs([
      {
        key: pairKey,
        restaurant,
        movie,
        city: selectedCity,
        genre: movieGenres.find(g => g.id === selectedGenre)?.label || 'Any Genre',
        savedAt: new Date().toISOString()
      },
      ...savedPairs
    ]);
  };

  const handleDeletePair = (key) => {
    setSavedPairs(savedPairs.filter(pair => pair.key !== key));
  };

  const hasFavorite = restaurant && movie && savedPairs.some(pair => pair.key === `${restaurant.name}-${movie.title}-${selectedCity}-${selectedGenre}`);

  return (
    <div className="app">
      <div className="container">
        <h1>🍽️ DINNER & A MOVIE 🎬</h1>
        <div className="tagline">random restaurant + random movie = perfect match</div>

        <div className="controls-grid">
          <label className="select-label">
            Restaurant city
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              disabled={isLoading}
            >
              {cityOptions.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </label>

          <label className="select-label">
            Movie genre
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              disabled={isLoading}
            >
              {movieGenres.map(genre => (
                <option key={genre.id} value={genre.id}>{genre.label}</option>
              ))}
            </select>
          </label>
        </div>

        {error && (
          <div className="error-message">
            ⚠️ {error}
            <br />
            <small>💡 Tip: If Yelp returns a 403 error, try refreshing the pairing or use a backend proxy for the Yelp request.</small>
          </div>
        )}

        {isLoading ? (
          <div className="loading-indicator">
            <div className="spinner"></div>
            <p>🎲 Rolling the dice... Finding your perfect dinner & movie combo!</p>
            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem', opacity: 0.8 }}>🍕 Searching restaurants... 🎬 Finding films...</p>
          </div>
        ) : (
          <div className="cards-grid">
            <RestaurantCard restaurant={restaurant} />
            <MovieCard movie={movie} />
          </div>
        )}

        <div className="button-row">
          <button
            onClick={() => fetchNewMatchup()}
            disabled={isLoading}
            className="randomize-btn"
          >
            {isLoading ? '🔄 SHUFFLING...' : '🔄 SHAKE THE MATCH 🔄'}
          </button>

          <button
            onClick={() => fetchNewMatchup({ restaurantOnly: true })}
            disabled={isLoading}
            className="secondary-btn"
          >
            🔁 New restaurant only
          </button>

          <button
            onClick={() => fetchNewMatchup({ movieOnly: true })}
            disabled={isLoading}
            className="secondary-btn"
          >
            🔁 New movie only
          </button>

          <button
            onClick={handleSavePair}
            disabled={isLoading || !restaurant || !movie || hasFavorite || restaurant?.error || movie?.error}
            className="secondary-btn"
          >
            {hasFavorite ? '⭐ Saved' : '⭐ Save this pairing'}
          </button>
        </div>

        <section className="saved-section">
          <div className="saved-header">
            <h2>Saved matchups</h2>
            <span>{savedPairs.length} saved</span>
          </div>

          {savedPairs.length === 0 ? (
            <p className="saved-empty">No saved matchups yet. Save your favorite combo after the next shuffle.</p>
          ) : (
            <div className="saved-list">
              {savedPairs.map(pair => (
                <div key={pair.key} className="saved-card">
                  <div>
                    <strong>{pair.restaurant.name}</strong> + <strong>{pair.movie.title}</strong>
                  </div>
                  <div className="saved-meta">
                    <span>{pair.city}</span>
                    <span>{pair.genre}</span>
                    <span>{new Date(pair.savedAt).toLocaleDateString()}</span>
                  </div>
                  <button onClick={() => handleDeletePair(pair.key)} className="small-btn">Remove</button>
                </div>
              ))}
            </div>
          )}
        </section>

        <footer>
          🍕 Powered by Yelp Fusion & TMDB | Random picks for spontaneous nights
          <br />
          <small>Saved matchups persist in your browser until you clear local storage.</small>
        </footer>
      </div>
    </div>
  );
}

export default App;
