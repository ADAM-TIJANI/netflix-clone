import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY || 'YOUR_TMDB_API_KEY'; // Add your API key in .env file
const BASE_URL = 'https://api.themoviedb.org/3';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export const fetchTrendingMovies = async () => {
  try {
    const response = await api.get('/trending/movie/week');
    return response.data.results;
  } catch (error) {
    console.error('Error fetching trending movies:', error);
    return [];
  }
};

export const fetchNetflixOriginals = async () => {
  try {
    const response = await api.get('/discover/tv', {
      params: {
        with_networks: 213, // Netflix network ID
      },
    });
    return response.data.results;
  } catch (error) {
    console.error('Error fetching Netflix originals:', error);
    return [];
  }
};

export const fetchTopRated = async () => {
  try {
    const response = await api.get('/movie/top_rated');
    return response.data.results;
  } catch (error) {
    console.error('Error fetching top rated movies:', error);
    return [];
  }
};

export const fetchActionMovies = async () => {
  try {
    const response = await api.get('/discover/movie', {
      params: {
        with_genres: 28, // Action genre ID
      },
    });
    return response.data.results;
  } catch (error) {
    console.error('Error fetching action movies:', error);
    return [];
  }
};

export const fetchComedyMovies = async () => {
  try {
    const response = await api.get('/discover/movie', {
      params: {
        with_genres: 35, // Comedy genre ID
      },
    });
    return response.data.results;
  } catch (error) {
    console.error('Error fetching comedy movies:', error);
    return [];
  }
};

export const fetchHorrorMovies = async () => {
  try {
    const response = await api.get('/discover/movie', {
      params: {
        with_genres: 27, // Horror genre ID
      },
    });
    return response.data.results;
  } catch (error) {
    console.error('Error fetching horror movies:', error);
    return [];
  }
};

export const fetchRomanceMovies = async () => {
  try {
    const response = await api.get('/discover/movie', {
      params: {
        with_genres: 10749, // Romance genre ID
      },
    });
    return response.data.results;
  } catch (error) {
    console.error('Error fetching romance movies:', error);
    return [];
  }
};

export const fetchDocumentaries = async () => {
  try {
    const response = await api.get('/discover/movie', {
      params: {
        with_genres: 99, // Documentary genre ID
      },
    });
    return response.data.results;
  } catch (error) {
    console.error('Error fetching documentaries:', error);
    return [];
  }
};

export const fetchMovieDetails = async (movieId) => {
  try {
    const response = await api.get(`/movie/${movieId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};

export default api;