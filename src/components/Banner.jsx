import React, { useState, useEffect } from 'react';
import './Banner.css';
import { fetchTrendingMovies } from '../services/api';

const Banner = () => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRandomMovie = async () => {
      try {
        const movies = await fetchTrendingMovies();
        if (movies.length > 0) {
          // Get a random movie from the trending list
          const randomIndex = Math.floor(Math.random() * Math.min(movies.length, 10));
          setMovie(movies[randomIndex]);
        }
      } catch (error) {
        console.error('Error fetching banner movie:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRandomMovie();
  }, []);

  if (loading) {
    return (
      <div className="banner">
        <div className="banner-content">
          <div className="banner-placeholder">
            <h1>Loading...</h1>
          </div>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="banner">
        <div className="banner-content">
          <div className="banner-placeholder">
            <h1>No movie data available</h1>
          </div>
        </div>
      </div>
    );
  }

  const baseImageUrl = 'https://image.tmdb.org/t/p/original';
  const backgroundImage = movie.backdrop_path 
    ? `${baseImageUrl}${movie.backdrop_path}`
    : 'https://via.placeholder.com/1920x1080?text=No+Image';

  const truncate = (string, n) => {
    return string?.length > n ? string.substr(0, n - 1) + '...' : string;
  };

  return (
    <div 
      className="banner"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${backgroundImage})`
      }}
    >
      <div className="banner-content">
        <h1 className="banner-title">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>
        <div className="banner-buttons">
          <button className="banner-button play">▶ Play</button>
          <button className="banner-button more-info">More Info</button>
        </div>
        <h2 className="banner-description">
          {truncate(movie?.overview, 150)}
        </h2>
      </div>
      <div className="banner-fade-bottom"></div>
    </div>
  );
};

export default Banner;