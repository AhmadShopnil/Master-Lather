'use client';

import { useState, useMemo } from 'react';
import ProductGallery from './ProductGallery';
import ProductInfo from './ProductInfo';

export default function ProductDetailsClient({ productDetails }) {
  const variations = productDetails?.packages?.variations || [];
  const [selectedVariationIndex, setSelectedVariationIndex] = useState(0);

  const selectedVariation = variations[selectedVariationIndex] || null;

  // Build the image list from the selected variation
  const galleryImages = useMemo(() => {
    if (!selectedVariation) return [];
    const featured = selectedVariation?.featured_image;
    const gallery = selectedVariation?.gallery_images || [];
    let images = [...gallery];
    if (featured) {
      images = [featured, ...images];
    }
    return images;
  }, [selectedVariation]);

  const handleVariationChange = (index) => {
    setSelectedVariationIndex(index);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
      {/* Left - Image Gallery */}
      <div className="lg:col-span-7">
        <ProductGallery gallery_images={galleryImages} />
      </div>

      {/* Right - Product Info */}
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-24">
          <ProductInfo
            productDetails={productDetails}
            variations={variations}
            selectedVariation={selectedVariation}
            selectedVariationIndex={selectedVariationIndex}
            onVariationChange={handleVariationChange}
          />
        </div>
      </div>
    </div>
  );
}
