import React from 'react'
import ProductGridViewMain from '../ProductSections/ProductGridViewMain'
import { getProducts } from '@/lib/fetchApis'


export default async function BestSelling() {
  const products = await getProducts();

  return (
    <div>
      <ProductGridViewMain section_title={"New Arrivals"} products={products} showViewAll viewAllLink="/new-arrivals" />
    </div>
  )
}
