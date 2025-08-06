// MovieList.js
import React, { useState } from 'react';
import MovieCard from './MovieCard';
import Filter from './Filter';

function MovieList() {
  // State for movies and filters
  const [movies, setMovies] = useState([
    {
      title: 'Inception',
      description: 'A mind-bending thriller.',
      posterURL: '/images/02.jpg',
      rating: 8.8,
    },
    {
      title: 'The Matrix',
      description: 'A hacker discovers the world is a simulation.',
      posterURL: '/images/01.jpg',
      rating: 8.7,
    },
    {
      title: 'Interstellar',
      description: 'A team of explorers travel through a wormhole in space to ensure humanity\'s survival.',
      posterURL: '/images/03.jpg',
      rating: 8.6,
    },
    {
      title: 'The Dark Knight',
      description: 'Batman faces off against the Joker, a criminal mastermind who seeks to bring Gotham to its knees.',
      posterURL: '/images/04.jpg',
      rating: 9.0,
    },
    {
      title: 'Fight Club',
      description: 'An insomniac office worker forms an underground fight club.',
      posterURL: '/images/05.jpg',
      rating: 8.8,
    },
    {
      title: 'The Shawshank Redemption',
      description: 'Two imprisoned men form a friendship and plot to escape from a maximum-security prison.',
      posterURL: '/images/06.jpg',
      rating: 9.3,
    },
    {
      title: 'Pulp Fiction',
      description: 'The lives of several criminals intertwine in this dark and violent film by Quentin Tarantino.',
      posterURL: '/images/07.jpg',
      rating: 8.9,
    },
  ]);
  
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: '',
  });

  const [filterTitle, setFilterTitle] = useState('');
  const [filterRating, setFilterRating] = useState('');

  const handleAddMovie = () => {
    if (newMovie.title && newMovie.rating) {
      setMovies([...movies, newMovie]);
      setNewMovie({ title: '', description: '', posterURL: '', rating: '' });
    }
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
      movie.rating >= filterRating
  );

  return (
    <div>
      <Filter
        filterTitle={filterTitle}
        filterRating={filterRating}
        setFilterTitle={setFilterTitle}
        setFilterRating={setFilterRating}
      />

      <div>
        <input
          type="text"
          placeholder="Title"
          value={newMovie.title}
          onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Description"
          value={newMovie.description}
          onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
        />
        <input
          type="text"
          placeholder="Poster URL"
          value={newMovie.posterURL}
          onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
        />
        <input
          type="number"
          placeholder="Rating"
          value={newMovie.rating}
          onChange={(e) => setNewMovie({ ...newMovie, rating: e.target.value })}
          min="1"
          max="10"
        />
        <button onClick={handleAddMovie}>Add Movie</button>
      </div>

      <div className="movie-list">
        {filteredMovies.map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default MovieList;
