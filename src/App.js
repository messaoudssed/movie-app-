import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import movies from "./movies"; // Import movies data
import MovieDescription from "./MovieDescription"; // Import Movie Description Component
import './App.css'; // Add your styling

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Home route (movie list) */}
          <Route path="/" element={<MovieList />} />
          
          {/* Movie description route */}
          <Route path="/movie/:id" element={<MovieDescription />} />
        </Routes>
      </div>
    </Router>
  );
}

// Movie List Component
function MovieList() {
  return (
    <div>
      <h1>Movie List</h1>
      <div className="movie-cards">
        {movies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <img src={movie.image} alt={movie.title} />
            <h3>{movie.title}</h3>
            <p>{movie.description}</p>
            {/* Link to the movie description page */}
            <Link to={`/movie/${movie.id}`}>More Info</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
