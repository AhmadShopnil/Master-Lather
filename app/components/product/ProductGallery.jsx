'use client';

import { useState, useRef, useMemo, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import Image from 'next/image';

export default function ProductGallery({ gallery_images = [] }) {
  const images = useMemo(
    () => gallery_images?.map(img => img?.file_url),
    [gallery_images]
  );

  const [activeIndex, setActiveIndex] = useState(0);

  // Reset to first image when gallery images change (e.g., variant switch)
  useEffect(() => {
    setActiveIndex(0);
  }, [gallery_images]);
  const [isZooming, setIsZooming] = useState(false);
  const [zoomStyle, setZoomStyle] = useState({});
  const containerRef = useRef(null);

  const activeImage = images[activeIndex];

  const handleMouseMove = (e) => {
    if (!containerRef.current || !activeImage) return;

    const { left, top, width, height } = containerRef.current.getBoundingClientRect();

    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomStyle({
      backgroundPosition: `${x}% ${y}%`,
      backgroundImage: `url(${activeImage})`,
      backgroundSize: '250%',
    });
  };

  const selectImage = (index) => {
    setActiveIndex(index);
  };

  const next = () => {
    if (!images.length) return;
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    if (!images.length) return;
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  if (!images.length) return null;

  return (
    <div className="flex flex-col gap-5 w-full">
      <div className="relative flex flex-col md:flex-row gap-5">

        {/* Desktop Thumbnails (Vertical) */}
        <div className="hidden md:flex flex-col gap-3 min-w-[100px]">
          {images.map((img, i) => (
            <button
              key={i}
              onMouseEnter={() => selectImage(i)}
              className={`relative w-[100px] h-[125px] border transition-all duration-300 bg-white p-1 overflow-hidden cursor-pointer ${activeIndex === i
                ? 'border-[var(--ml-orange)] ring-1 ring-orange-50 outline-none shadow-md'
                : 'border-gray-100 opacity-60 hover:opacity-100 hover:border-gray-300'
                }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {/* Main Image View */}
        <div
          ref={containerRef}
          onMouseEnter={() => setIsZooming(true)}
          onMouseLeave={() => setIsZooming(false)}
          onMouseMove={handleMouseMove}
          className="relative flex-1 flex items-center justify-center overflow-hidden bg-[var(--ml-cream)] cursor-zoom-in w-full 
          aspect-[1/1]  border border-gray-50 shadow-sm"
        >
          <Image
            src={activeImage}
            alt="Master Lather Premium Piece"
            fill
            className={`object-contain transition-opacity duration-700 ease-in-out ${isZooming ? 'opacity-0' : 'opacity-100'
              }`}
          />

          {/* Zoom Overlay (Magnifying glass effect) */}
          {isZooming && (
            <div
              className="absolute inset-0 z-10 pointer-events-none bg-no-repeat transition-opacity duration-300 opacity-100"
              style={zoomStyle}
            />
          )}

          {/* Action Overlay */}
          <div className="absolute inset-0 flex items-center justify-between p-4 pointer-events-none">
            <button
              onClick={prev}
              className="pointer-events-auto p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-md hover:bg-[var(--ml-orange)] hover:text-white transition-all transform active:scale-95 text-gray-400"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="pointer-events-auto p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-md hover:bg-[var(--ml-orange)] hover:text-white transition-all transform active:scale-95 text-gray-400"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Zoom Icon Hint */}
          <div className="absolute bottom-6 right-6 p-3 bg-white/90 backdrop-blur-sm rounded-full text-[var(--ml-brown)] z-20 shadow-sm flex items-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
            <ZoomIn size={14} />
            <span className="text-[10px] font-black uppercase tracking-widest hidden md:block">Zoom In</span>
          </div>
        </div>

        {/* Mobile View Thumbnails (Horizontal) */}
        <div className="flex md:hidden gap-3 overflow-x-auto pb-4 scrollbar-hide px-0.5">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => selectImage(i)}
              className={`min-w-[85px] h-[105px] border-2 bg-white transition-all p-1 flex-shrink-0 ${activeIndex === i
                ? 'border-[var(--ml-orange)]'
                : 'border-gray-100'
                }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}