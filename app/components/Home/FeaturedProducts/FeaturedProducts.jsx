import React from 'react'
import ProductGridViewMain from '../ProductSections/ProductGridViewMain'
import { getFeaturedProducts } from '@/lib/fetchApis'


export default async function FeaturedProducts() {
  const products = await getFeaturedProducts();

  return (
    <div>
      <ProductGridViewMain section_title={"Bestseller Products"} products={products} showViewAll viewAllLink="/products" />
    </div>
  )
}
