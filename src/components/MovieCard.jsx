import React from 'react';
import './MovieCard.css';

const MovieCard = ({ movie, isLarge }) => {
  const baseImageUrl = 'https://image.tmdb.org/t/p/';
  const posterSize = isLarge ? 'w500' : 'w300';
  
  const imageUrl = movie.poster_path 
    ? `${baseImageUrl}${posterSize}${movie.poster_path}`
    : 'https://via.placeholder.com/300x450?text=No+Image';

  return (
    <div className={`movie-card ${isLarge ? 'large' : ''}`}>
      <img 
        src={imageUrl} 
        alt={movie.title || movie.name}
        className="movie-poster"
        loading="lazy"
      />
      <div className="movie-info">
        <h3 className="movie-title">{movie.title || movie.name}</h3>
        <p className="movie-overview">{movie.overview}</p>
        <div className="movie-meta">
          <span className="movie-rating">⭐ {movie.vote_average?.toFixed(1)}</span>
          <span className="movie-year">
            {movie.release_date ? movie.release_date.substring(0, 4) : 'N/A'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;