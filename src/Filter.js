// Filter.js
import React from 'react';

function Filter({ filterTitle, filterRating, setFilterTitle, setFilterRating }) {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Search by title"
        value={filterTitle}
        onChange={(e) => setFilterTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Filter by rating"
        value={filterRating}
        onChange={(e) => setFilterRating(e.target.value)}
        min="1"
        max="10"
      />
    </div>
  );
}

export default Filter;
