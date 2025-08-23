import React from "react";

function SearchBar({ setQuery }) {
  return (
    <input
      type="text"
      placeholder="Search photos..."
      className="border p-2 rounded w-full"
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}

export default SearchBar;
