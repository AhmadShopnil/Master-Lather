"use client";
import React, { useMemo, useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useGetProductsByCategoryQuery } from "@/lib/redux/services/productsApi";
import ProductCardMain from "../Common/Cards/ProductCard/ProductCardMain";

import "swiper/css";
import "swiper/css/navigation";

export default function SimilarProducts({ productDetails }) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [init, setInit] = useState(false);

  const categorySlug = useMemo(() => {
    if (!productDetails) return "";
    if (Array.isArray(productDetails.categories) && productDetails.categories[0]?.slug) {
      return productDetails.categories[0].slug;
    }
    if (Array.isArray(productDetails.terms)) {
      const cat = productDetails.terms.find(t => t.taxonomy === "category" || t.taxonomy === "product_categories");
      if (cat?.slug) return cat.slug;
    }
    return "";
  }, [productDetails]);

  const { data, isLoading, isError } = useGetProductsByCategoryQuery(categorySlug, {
    skip: !categorySlug
  });

  useEffect(() => {
    setInit(true);
  }, []);

  if (isLoading) {
    return (
      <div className="animate-pulse">
        <div className="h-6 w-48 bg-gray-200 rounded mb-4"></div>
        <div className="flex gap-4">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="w-48 h-[280px] bg-gray-100 shrink-0"></div>
          ))}
        </div>
      </div>
    );
  }

  if (isError || !data?.data?.length) return null;

  const products = data.data
    .filter(item => item.id !== productDetails?.id)
    .slice(0, 10);

  if (products.length === 0) return null;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-secondary">
          Related Products
        </h2>
        <Link
          href={`/products/${categorySlug}`}
          className="text-sm font-semibold text-primary hover:text-primary-hover transition-colors uppercase tracking-wider"
        >
          View All →
        </Link>
      </div>

      {/* Slider */}
      <div className="relative w-full">
        <Swiper
          modules={[Navigation]}
          spaceBetween={16}
          slidesPerView="auto"
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
          }}
          className="py-2 px-1"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id} className="!w-[180px] md:!w-[220px] h-auto flex">
              <ProductCardMain item={product} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Buttons */}
        <button
          ref={prevRef}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-all text-gray-500 hover:text-primary z-10 hidden md:flex cursor-pointer"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          ref={nextRef}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-all text-gray-500 hover:text-primary z-10 hidden md:flex cursor-pointer"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
