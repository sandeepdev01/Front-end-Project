// src/components/ImageSlider.jsx

import { useState, useEffect } from "react";
import { aktu1, aktu2, aktu3 } from "./Images";

function ImageSlider() {
  const images = [aktu1, aktu2, aktu3];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const slide = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(slide);
  }, []); 

  return (
    <img
      src={images[currentIndex]}
      className="w-full h-full object-cover transition-all duration-700"
    />
  );
}

export default ImageSlider;
