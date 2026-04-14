'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { addItem, selectCartItemById } from '@/lib/redux/features/cart/cartSlice';
import { toggleWishlist, selectIsInWishlist } from '@/lib/redux/features/wishlist/wishlistSlice';
import { Heart, ShoppingBag } from 'lucide-react';

export default function ProductCardMain({ item }) {
  const dispatch = useAppDispatch();
  const [isAdding, setIsAdding] = useState(false);
  const cartItem = useAppSelector(selectCartItemById(item?.id));
  const isInWishlist = useAppSelector(selectIsInWishlist(item?.id));

  // extract product info
  const varrientInfo = item?.packages?.variations[0]
  let sale_price = varrientInfo?.sale_price
  const display_price = varrientInfo?.display_price
  const stock_status = varrientInfo?.stock_status
  const featured_image = varrientInfo?.featured_image?.file_url || varrientInfo?.gallery_images[0]?.file_url || item?.featured_image || "/images/placeholder-product.webp"
  const discount = (parseFloat(display_price) || 0) - (parseFloat(sale_price) || 0)

  // Apply offer discounts if available
  if (item?.offer_details) {
    if (item?.offer_details?.discount_type == "flat") {
      const offerDiscount = item?.offer_details?.discount_value;
      sale_price = sale_price - offerDiscount
    } else {
      const dicount_percentage = Number(item?.offer_details?.discount_value);
      const offerDiscount = sale_price * dicount_percentage / 100;
      sale_price = sale_price - offerDiscount
    }
  }

  const hasDiscount = display_price && Number(display_price) > Number(sale_price);
  const discountPercent = hasDiscount ? Math.round(((Number(display_price) - Number(sale_price)) / Number(display_price)) * 100) : 0;

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist({
      id: item.id,
      title: item?.name,
      price: typeof sale_price === 'string' ? parseFloat(sale_price.replace(/[^0-9.-]+/g, '')) : (parseFloat(sale_price)),
      img: featured_image,
      discount: discount || 0,
    }));
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);

    dispatch(addItem({
      id: item.id,
      title: item?.name,
      price: typeof sale_price === 'string' ? parseFloat(sale_price.replace(/[^0-9.-]+/g, '')) : (parseFloat(sale_price)),
      img: featured_image,
      discount: discount || 0,
      quantity: 1,
      slug: item?.slug || "",
      size: varrientInfo?.size || "",
      color: varrientInfo?.color || "",
    }));

    setTimeout(() => {
      setIsAdding(false);
    }, 800);
  };

  return (
    <div className="group bg-white border border-[#F4F4F4] hover:border-gray-200 transition-all duration-300 hover:shadow-lg relative flex flex-col product-card-hover">
      {/* Sale Badge */}
      {hasDiscount && discountPercent > 0 && (
        <div className="absolute top-3 left-3 z-10 bg-primary text-white text-[11px] font-bold px-2.5 py-1 rounded">
          -{discountPercent}%
        </div>
      )}

      {/* Wishlist Button */}
      <button
        onClick={handleToggleWishlist}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 ${isInWishlist ? 'opacity-100 bg-red-50 text-red-500' : 'bg-white/90 text-gray-400 hover:text-red-500 hover:bg-white shadow-sm'}`}
      >
        <Heart className={`w-6 h-6 ${isInWishlist ? 'fill-current' : ''}`} />
      </button>

      {/* Image */}
      <Link
        href={`/product/${item?.slug}`}
        className="relative w-full aspect-square overflow-hidden bg-cream"
      >
        <Image
          src={featured_image || "/images/placeholder-product.webp"}
          alt={item?.name || "product image"}
          fill
          className="object-cover product-image transition-transform duration-500"
        />
      </Link>

      {/* Content */}
      <div className='flex flex-col flex-1 justify-between p-3 md:p-4'>
        <div className='text-center'>
          {/* Title */}
          <Link
            href={`/product/${item?.slug}`}
            className="text-sm font-semibold text-gray-800 mb-1.5 block line-clamp-2 hover:text-primary transition-colors leading-snug">
            {item?.name}
          </Link>

          {/* Pricing */}
          <div className="mb-3 text-center">
            {hasDiscount && (
              <span className="line-through mr-2 text-gray-400 text-sm">
                ৳{display_price}
              </span>
            )}
            <span className="font-bold text-primary text-base">
              ৳{Math.round(sale_price)}
            </span>
          </div>
        </div>

        {/* Add to Cart Button */}
        <div className='w-full flex justify-center'>
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`w-full py-2 text-sm font-semibold transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 ${isAdding
              ? 'bg-green-600 text-white'
              : 'bg-secondary text-white hover:bg-primary'
              }`}
          >
            {isAdding ? (
              '✓ Added!'
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                {cartItem ? `Add More (${cartItem.quantity})` : 'Add to Cart'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
