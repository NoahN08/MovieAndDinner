const TMDB_API_KEY = '668c565fc64f1355cc885d6683c316c1';

const mockRestaurants = [
  { name: 'The Steakhouse', rating: 4.5, review_count: 342, price: '$$$$', categories: [{ title: 'Steakhouse' }], location: { address1: '123 Main St', city: 'Las Vegas' }, image_url: null },
  { name: 'Dragon Palace', rating: 4.3, review_count: 280, price: '$$', categories: [{ title: 'Chinese' }], location: { address1: '456 Oak Ave', city: 'Las Vegas' }, image_url: null },
  { name: 'Casa Grande', rating: 4.2, review_count: 195, price: '$$', categories: [{ title: 'Mexican' }], location: { address1: '789 Pine Rd', city: 'Las Vegas' }, image_url: null },
  { name: 'Pasta Primo', rating: 4.4, review_count: 267, price: '$$$', categories: [{ title: 'Italian' }], location: { address1: '321 Elm St', city: 'Las Vegas' }, image_url: null },
  { name: 'Sushi Paradise', rating: 4.6, review_count: 418, price: '$$$', categories: [{ title: 'Japanese' }], location: { address1: '654 Cedar Ln', city: 'Las Vegas' }, image_url: null },
  { name: 'BBQ Barn', rating: 4.1, review_count: 156, price: '$$', categories: [{ title: 'Barbecue' }], location: { address1: '987 Maple Dr', city: 'Las Vegas' }, image_url: null }
];

export const fetchRandomRestaurant = async (location = 'Las Vegas') => {
  try {
    const randomIndex = Math.floor(Math.random() * mockRestaurants.length);
    const restaurant = mockRestaurants[randomIndex];
    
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
    return { error: true, message: 'Could not fetch restaurant data' };
  }
};

export const fetchRandomMovie = async (genreId = '') => {
  try {
    const randomPage = Math.floor(Math.random() * 100) + 1;
    const genreQuery = genreId ? `&with_genres=${genreId}` : '';
    const discoverUrl = `https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_API_KEY}&sort_by=popularity.desc&include_adult=false&page=${randomPage}&vote_count.gte=100${genreQuery}`;
    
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
      : 'No overview available for this title.';
    
    return {
      title: fullMovie.title,
      year: releaseYear,
      rating: voteAverage,
      overview: overview.length > 300 ? overview.substring(0, 297) + '...' : overview,
      posterPath: posterPath,
      id: movie.id,
      tmdbUrl: `https://www.themoviedb.org/movie/${movie.id}`
    };
  } catch (error) {
    console.error('fetchRandomMovie Error:', error);
    return { error: true, message: error.message };
  }
};