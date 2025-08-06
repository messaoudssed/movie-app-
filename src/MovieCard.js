// MovieCard.js
import React from 'react';

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      {/* Container for the movie poster */}
      <div className="movie-poster-container">
        <img src={movie.posterURL} alt={movie.title} className="movie-poster" />
      </div>
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <p>Rating: {movie.rating}</p>
    </div>
  );
}

export default MovieCard;