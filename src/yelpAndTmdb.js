const YELP_API_KEY = 'bYxIMNpVAWsLtGzONCXBbq_nO01ZZ3tTVEj9B1MfWSgp5xbgKoFIy0yHSAEjpgDxuPYTThtawmBZNXZOeWd6lGx6JYURzX9vIKVqlkoT2Gke78-cV3ZmUJoE1fXuaXYx';
const TMDB_API_KEY = '668c565fc64f1355cc885d6683c316c1';

const CORS_PROXY = 'https://cors-anywhere.herokuapp.com/';

export const fetchRandomRestaurant = async () => {
  try {
    const location = 'Las Vegas';
    const limit = 50;
    const offset = Math.floor(Math.random() * 40);
    
    const url = `${CORS_PROXY}https://api.yelp.com/v3/businesses/search?location=${encodeURIComponent(location)}&categories=restaurants&limit=${limit}&offset=${offset}`;
    
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${YELP_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Yelp API Error:', response.status, errorText);
      throw new Error(`Yelp API error: ${response.status} ${errorText.substring(0, 100)}`);
    }

    const data = await response.json();
    
    if (!data.businesses || data.businesses.length === 0) {
      throw new Error('No restaurants found from Yelp');
    }

    const randomIndex = Math.floor(Math.random() * data.businesses.length);
    const restaurant = data.businesses[randomIndex];
    
    return {
      name: restaurant.name,
      rating: restaurant.rating,
      reviewCount: restaurant.review_count,
      price: restaurant.price || 'N/A',
      categories: restaurant.categories?.map(c => c.title).join(', ') || 'Various',
      location: restaurant.location?.address1 
        ? `${restaurant.location.address1}, ${restaurant.location.city}` 
        : 'Address unavailable',
      imageUrl: restaurant.image_url || null,
    };
  } catch (error) {
    console.error('fetchRandomRestaurant Error:', error);
    return { error: true, message: error.message };
  }
};

export const fetchRandomMovie = async () => {
  try {
    const randomPage = Math.floor(Math.random() * 100) + 1;
    const discoverUrl = `https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_API_KEY}&sort_by=popularity.desc&include_adult=false&page=${randomPage}&vote_count.gte=100`;
    
    const discoverRes = await fetch(discoverUrl);
    if (!discoverRes.ok) {
      throw new Error(`TMDB discover error: ${discoverRes.status}`);
    }
    
    const discoverData = await discoverRes.json();
    if (!discoverData.results || discoverData.results.length === 0) {
      throw new Error('No movies found from TMDB');
    }
    
    const randomIndex = Math.floor(Math.random() * discoverData.results.length);
    const movie = discoverData.results[randomIndex];
    
    const detailUrl = `https://api.themoviedb.org/3/movie/${movie.id}?api_key=${TMDB_API_KEY}&language=en-US`;
    const detailRes = await fetch(detailUrl);
    let fullMovie = movie;
    if (detailRes.ok) {
      const detailData = await detailRes.json();
      fullMovie = { ...movie, ...detailData };
    }
    
    const posterPath = fullMovie.poster_path 
      ? `https://image.tmdb.org/t/p/w500${fullMovie.poster_path}`
      : null;
    
    const releaseYear = fullMovie.release_date ? fullMovie.release_date.substring(0, 4) : 'Unknown';
    const voteAverage = fullMovie.vote_average ? fullMovie.vote_average.toFixed(1) : 'N/A';
    const overview = fullMovie.overview && fullMovie.overview.trim() !== '' 
      ? fullMovie.overview 
      : 'No overview available for this cinematic gem. Grab some popcorn anyway! ✨';
    
    return {
      title: fullMovie.title,
      year: releaseYear,
      rating: voteAverage,
      overview: overview.length > 300 ? overview.substring(0, 297) + '...' : overview,
      posterPath: posterPath,
      id: movie.id
    };
  } catch (error) {
    console.error('fetchRandomMovie Error:', error);
    return { error: true, message: error.message };
  }
};