import React from 'react';

const RestaurantCard = ({ restaurant }) => {
  if (!restaurant) {
    return (
      <div className="card">
        <div className="card-header">
          <h2><span>🍜</span> Tonight's Eatery</h2>
        </div>
        <div className="card-content">
          <div className="image-placeholder">🍽️</div>
          <div className="info-line"><span className="label">Name:</span><span className="value">—</span></div>
          <div className="info-line"><span className="label">Rating:</span><span className="value">—</span></div>
          <div className="info-line"><span className="label">Price:</span><span className="value">—</span></div>
          <div className="info-line"><span className="label">Cuisine:</span><span className="value">—</span></div>
        </div>
      </div>
    );
  }

  if (restaurant.error) {
    return (
      <div className="card">
        <div className="card-header">
          <h2><span>🍜</span> Tonight's Eatery</h2>
        </div>
        <div className="card-content">
          <div className="error-message" style={{ margin: 0, background: 'none', borderLeft: 'none' }}>
            ⚠️ {restaurant.message}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h2><span>🍜</span> Tonight's Eatery</h2>
      </div>
      <div className="card-content">
        {restaurant.imageUrl ? (
          <img 
            src={restaurant.imageUrl} 
            alt={restaurant.name} 
            className="restaurant-img"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        ) : (
          <div className="image-placeholder">🍽️</div>
        )}
        <div className="info-line">
          <span className="label">🏠 Name:</span>
          <span className="value"><strong>{restaurant.name}</strong></span>
        </div>
        <div className="info-line">
          <span className="label">⭐ Rating:</span>
          <span className="value">{restaurant.rating} / 5 ({restaurant.reviewCount} reviews)</span>
        </div>
        <div className="info-line">
          <span className="label">💰 Price:</span>
          <span className="value">{restaurant.price}</span>
        </div>
        <div className="info-line">
          <span className="label">🍽️ Cuisine:</span>
          <span className="value">{restaurant.categories}</span>
        </div>
        <div className="address">
          📍 {restaurant.location}
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;