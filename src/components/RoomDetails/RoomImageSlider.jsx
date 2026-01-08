import React, { useState } from "react";


const BASE_URL = "http://127.0.0.1:8000";

const RoomImageSlider = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) {
    return <div className="no-image">No images available</div>;
  }

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const currentImage = images[currentIndex];

  return (
    <div className="image-slider">
      <button onClick={handlePrev}>&#10094;</button>

      <img
        src={`${BASE_URL}${currentImage.image}`}
        alt={currentImage.caption || "Room"}
        className="slider-image"
        onError={(e) => {
          e.target.src = "/placeholder.jpg";
        }}
      />

      <button onClick={handleNext}>&#10095;</button>
    </div>
  );
};

export default RoomImageSlider;
