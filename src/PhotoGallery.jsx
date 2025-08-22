import React, { useState } from "react";

const images = [
  "src/assets/photo1.jpg",
  "src/assets/photo2.png",
  "src/assets/photo3.png",
  "src/assets/photo4.jpg",
  "src/assets/photo5.jpg",
  "src/assets/photo6.jpg",
  "src/assets/photo7.jpg",
  "src/assets/photo8.jpg",
];

export default function PhotoGallery() {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="p-6">
      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6 text-center">📸 Photo Gallery</h1>

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((src, idx) => (
          <div
            key={idx}
            className="relative cursor-pointer group"
            onClick={() => setSelectedImg(src)}
          >
            <img
              src={src}
              alt={`Gallery ${idx}`}
              className="w-full h-60 object-cover rounded-xl shadow-md group-hover:opacity-80 transition"
            />
          </div>
        ))}
      </div>

      {/* Modal (Lightbox) */}
      {selectedImg && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setSelectedImg(null)}
        >
          <div className="relative max-w-4xl w-full p-4">
            <img
              src={selectedImg}
              alt="Selected"
              className="w-full max-h-[80vh] object-contain rounded-xl shadow-lg"
            />
            <button
              onClick={() => setSelectedImg(null)}
              className="absolute top-4 right-4 bg-white text-black px-3 py-1 rounded-lg font-bold shadow-md hover:bg-gray-200"
            >
              ✖
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
