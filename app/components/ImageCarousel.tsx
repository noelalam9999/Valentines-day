"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const images = [
  "/image1.svg",
  "/image2.svg",
  "/image3.svg",
  "/image4.svg",
  "/image5.svg",
];

export default function ImageCarousel() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-[20%] relative aspect-square">
      <Image
        src={images[currentImageIndex]}
        alt={`Image ${currentImageIndex + 1}`}
        fill
        className="object-contain"
        priority
      />
    </div>
  );
}
