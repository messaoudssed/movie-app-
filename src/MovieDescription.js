import React from "react";
import { useParams, Link } from "react-router-dom";
import movies from "./movies"; // Import the movie data

function MovieDescription() {
  const { id } = useParams(); // Get the movie ID from the URL
  const movie = movies.find((movie) => movie.id === parseInt(id));

  if (!movie) {
    return <h2>Movie not found</h2>;
  }

  return (
    <div className="movie-description">
      <h1>{movie.title}</h1>
      <p>{movie.description}</p>
      <h3>Trailer</h3>
      <iframe
        width="560"
        height="315"
        src={movie.trailerLink}
        title="Movie Trailer"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
      <br />
      {/* Link back to the home page */}
      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default MovieDescription;
