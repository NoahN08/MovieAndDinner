import React, { useState, useEffect } from 'react';
import './App.css';
import RestaurantCard from './components/RestaurantCard';
import MovieCard from './components/MovieCard';
import { fetchRandomRestaurant, fetchRandomMovie } from './yelpAndTmdb';

function App() {
  const [restaurant, setRestaurant] = useState(null);
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchNewMatchup = async () => {
    setIsLoading(true);
    setError(null);
    
    setRestaurant(null);
    setMovie(null);

    try {
      const [restaurantData, movieData] = await Promise.all([
        fetchRandomRestaurant(),
        fetchRandomMovie()
      ]);
      
      setRestaurant(restaurantData);
      setMovie(movieData);
      
      if (restaurantData?.error) {
        setError(`Yelp Error: ${restaurantData.message}`);
      }
      if (movieData?.error) {
        setError(`TMDB Error: ${movieData.message}`);
      }
    } catch (err) {
      console.error("Failed to fetch matchup:", err);
      setError(err.message || "Failed to fetch data. Please check your network connection.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNewMatchup();
  }, []);

  return (
    <div className="app">
      <div className="container">
        <h1>🍽️ DINNER & A MOVIE 🎬</h1>
        <div className="tagline">random restaurant + random movie = perfect match</div>
        
        {error && (
          <div className="error-message">
            ⚠️ {error}
            <br />
            <small>💡 Tip: If you see CORS errors, visit https://cors-anywhere.herokuapp.com/corsdemo and click "Request temporary access"</small>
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
        
        <div className="button-container">
          <button 
            onClick={fetchNewMatchup} 
            disabled={isLoading} 
            className="randomize-btn"
          >
            {isLoading ? '🔄 SHUFFLING...' : '🔄 SHAKE THE MATCH 🔄'}
          </button>
        </div>
        
        <footer>
          🍕 Powered by Yelp Fusion & TMDB | Random picks for spontaneous nights
          <br />
          <small>Click the button above for a new random pairing!</small>
        </footer>
      </div>
    </div>
  );
}

export default App;