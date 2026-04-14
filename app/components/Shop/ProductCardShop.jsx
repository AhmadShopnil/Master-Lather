'use client';

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import { addItem, selectCartItemById } from "@/lib/redux/features/cart/cartSlice";
import { Heart, ShoppingBag } from "lucide-react";
import { toggleWishlist, selectIsInWishlist } from "@/lib/redux/features/wishlist/wishlistSlice";

export default function ProductCardShop({ item }) {
  const dispatch = useAppDispatch();
  const [isAdding, setIsAdding] = useState(false);
  const cartItem = useAppSelector(selectCartItemById(item?.id));
  const isInWishlist = useAppSelector(selectIsInWishlist(item?.id));

  const varrientInfo = item?.packages?.variations?.[0];
  let sale_price = varrientInfo?.sale_price;
  const display_price = varrientInfo?.display_price;
  const featured_image = varrientInfo?.featured_image?.file_url || varrientInfo?.gallery_images?.[0]?.file_url || "/images/placeholder-product.webp";
  const discount = (parseFloat(display_price) || 0) - (parseFloat(sale_price) || 0);

  if (item?.offer_details) {
    if (item?.offer_details?.discount_type == "flat") {
      sale_price = sale_price - item?.offer_details?.discount_value;
    } else {
      const dicount_percentage = Number(item?.offer_details?.discount_value);
      sale_price = sale_price - (sale_price * dicount_percentage / 100);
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
      price: parseFloat(sale_price),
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
      price: typeof sale_price === 'string' ? parseFloat(sale_price.replace(/[^0-9.-]+/g, '')) : parseFloat(sale_price),
      img: featured_image,
      discount: discount || 0,
      quantity: 1,
      slug: item?.slug || "",
      size: varrientInfo?.size || "",
      color: varrientInfo?.color || "",
    }));
    setTimeout(() => setIsAdding(false), 800);
  };

  return (
    <div className="group relative bg-white border border-gray-100 hover:border-gray-200 transition-all duration-300 hover:shadow-lg flex flex-col product-card-hover">
      {/* Sale Badge */}
      {hasDiscount && discountPercent > 0 && (
        <div className="absolute top-3 left-3 z-10 bg-[var(--ml-orange)] text-white text-[10px] font-bold px-2 py-1">
          SALE
        </div>
      )}

      {/* Wishlist */}
      <button
        onClick={handleToggleWishlist}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 ${isInWishlist ? 'opacity-100 bg-red-50 text-red-500' : 'bg-white/90 text-gray-400 hover:text-red-500 shadow-sm'}`}
      >
        <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-current' : ''}`} />
      </button>

      {/* Image */}
      <Link
        href={`/product/${item?.slug}`}
        className="relative w-full aspect-square overflow-hidden bg-[var(--ml-cream)]"
      >
        <Image
          src={featured_image}
          alt={item?.name || "product"}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover product-image transition-transform duration-500"
        />
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3 md:p-4">
        <Link
          href={`/product/${item?.slug}`}
          className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2 hover:text-[var(--ml-orange)] transition-colors text-center leading-snug">
          {item?.name}
        </Link>

        <div className="mb-3 text-center mt-auto">
          {hasDiscount && (
            <span className="line-through mr-2 text-gray-400 text-xs">
              ৳{display_price}
            </span>
          )}
          <span className="font-bold text-[var(--ml-orange)]">
            ৳{Math.round(sale_price)}
          </span>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={isAdding}
          className={`w-full py-2 text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 uppercase tracking-wider ${isAdding
            ? 'bg-green-600 text-white'
            : 'bg-[var(--ml-brown-dark)] text-white hover:bg-[var(--ml-orange)]'
            }`}
        >
          {isAdding ? '✓ Added!' : (
            <>
              <ShoppingBag className="w-3.5 h-3.5" />
              Add to Bag
            </>
          )}
        </button>
      </div>
    </div>
  );
}
