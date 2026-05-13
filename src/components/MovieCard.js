import React from 'react';

const MovieCard = ({ movie }) => {
  if (!movie) {
    return (
      <div className="card">
        <div className="card-header">
          <h2><span>🎬</span> Tonight's Feature</h2>
        </div>
        <div className="card-content">
          <div className="image-placeholder">🎬</div>
          <div className="info-line"><span className="label">Title:</span><span className="value">—</span></div>
          <div className="info-line"><span className="label">Year:</span><span className="value">—</span></div>
          <div className="info-line"><span className="label">Rating:</span><span className="value">—</span></div>
        </div>
      </div>
    );
  }

  if (movie.error) {
    return (
      <div className="card">
        <div className="card-header">
          <h2><span>🎬</span> Tonight's Feature</h2>
        </div>
        <div className="card-content">
          <div className="error-message" style={{ margin: 0, background: 'none', borderLeft: 'none' }}>
            ⚠️ {movie.message}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h2><span>🎬</span> Tonight's Feature</h2>
      </div>
      <div className="card-content">
        {movie.posterPath ? (
          <img 
            src={movie.posterPath} 
            alt={movie.title} 
            className="movie-img"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        ) : (
          <div className="image-placeholder">🎬</div>
        )}
        <div className="info-line">
          <span className="label">🎞️ Title:</span>
          <span className="value"><strong>{movie.title}</strong></span>
        </div>
        <div className="info-line">
          <span className="label">📅 Year:</span>
          <span className="value">{movie.year}</span>
        </div>
        <div className="info-line">
          <span className="label">⭐ TMDB Rating:</span>
          <span className="value">{movie.rating} / 10</span>
        </div>
        <div className="movie-overview">
          <span className="label">📖 Overview:</span>
          <p>{movie.overview}</p>
        </div>
        {movie.tmdbUrl && (
          <div className="movie-link">
            <a href={movie.tmdbUrl} target="_blank" rel="noreferrer">View details on TMDB</a>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieCard;