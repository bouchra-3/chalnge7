import React from "react";

function Gallery({ photos }) {
  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {photos.map((photo, index) => (
        <img key={index} src={photo} alt={`img-${index}`} className="rounded-lg shadow" />
      ))}
    </div>
  );
}

export default Gallery;
