'use client';

import ProductCardMain from "../Common/Cards/ProductCard/ProductCardMain";
import { useGetProductsByCategoryQuery } from "@/lib/redux/services/productsApi";

export default function ProductGrid({ categorySlug }) {
  const { data, isLoading, isError } = useGetProductsByCategoryQuery(categorySlug?.toLowerCase());

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="bg-gray-50 animate-pulse aspect-[3/4]"></div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-lg font-semibold mb-1">Something went wrong</p>
        <p className="text-sm">Failed to load products. Please try again later.</p>
      </div>
    );
  }

  const products = data?.data || [];

  if (products.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-lg font-semibold mb-1">No products found</p>
        <p className="text-sm">There are no products matching this category yet.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
      {products.map((item) => (
        <ProductCardMain key={item?.id} item={item} />
      ))}
    </div>
  );
}
