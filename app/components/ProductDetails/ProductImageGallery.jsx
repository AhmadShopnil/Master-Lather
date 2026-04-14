'use client';

import { useState } from 'react';
import { Heart } from 'lucide-react';

export default function ProductImageGallery() {
  const [mainImage, setMainImage] = useState(0);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [isZooming, setIsZooming] = useState(false);

  // Fallback images since real ones are handled in props usually, but keeping this component structure
  const images = [
    '/images/items/13.jpg',
    '/images/items/14.jpg',
    '/images/items/15.jpg',
    '/images/items/16.jpg',
  ];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setZoomPosition({ x, y });
    setIsZooming(true);
  };

  const handleMouseLeave = () => {
    setIsZooming(false);
  };

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4">
      {/* Thumbnail Gallery */}
      <div className="flex md:flex-col gap-3">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setMainImage(idx)}
            className={`relative w-20 h-24 cursor-pointer border-2 transition-all p-1 bg-white ${mainImage === idx ? 'border-[var(--ml-orange)]' : 'border-gray-100 hover:border-gray-300'
              }`}
          >
            <img
              src={img || '/placeholder-product.webp'}
              alt={`Master Lather Item ${idx + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main Image with Zoom */}
      <div className="flex-1 relative">
        <div
          className="relative w-full h-[500px] bg-[var(--ml-cream)] border border-gray-100 overflow-hidden cursor-zoom-in"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <img
            src={images[mainImage] || '/placeholder-product.webp'}
            alt="Premium Leather Product"
            className={`w-full h-full object-contain transition-transform duration-500 ease-out ${isZooming ? 'scale-[2.5]' : 'scale-100'
              }`}
            style={
              isZooming
                ? {
                  transformOrigin: `${(zoomPosition.x / 500) * 100}% ${(zoomPosition.y / 500) * 100}%`,
                }
                : {}
            }
          />

          {/* Wishlist Button Overlay */}
          <button className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-sm hover:bg-[var(--ml-orange)] hover:text-white transition-all group">
            <Heart size={20} className="group-active:scale-90 transition-transform" />
          </button>

          {/* Discount Badge Placeholder if needed */}
          <div className="absolute top-6 left-6 bg-[var(--ml-orange)] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 shadow-lg">
            New Arrival
          </div>
        </div>
      </div>
    </div>
  );
}
