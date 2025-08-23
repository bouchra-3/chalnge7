import React, { useState } from "react";
import Gallery from "./components/Gallery";
import SearchBar from "./components/SearchBar";

function App() {
  const allPhotos = [
    "https://picsum.photos/id/1011/200/200",
    "https://picsum.photos/id/1012/200/200",
    "https://picsum.photos/id/1013/200/200",
    "https://picsum.photos/id/1014/200/200"
  ];
  
  const [query, setQuery] = useState("");

  const filteredPhotos = allPhotos.filter((photo) =>
    photo.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Photo Gallery</h1>
      <SearchBar setQuery={setQuery} />
      <Gallery photos={filteredPhotos} />
    </div>
  );
}

export default App;
