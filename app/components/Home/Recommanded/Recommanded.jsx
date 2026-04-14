import React from 'react'
import ProductGridViewMain from '../ProductSections/ProductGridViewMain'
import { getProducts } from '@/lib/fetchApis'


export default async function Recommanded() {
  const products = await getProducts();
  return (
    <div>
      <ProductGridViewMain section_title={"Recommended For You"} products={products} showViewAll viewAllLink="/products" />
    </div>
  )
}
