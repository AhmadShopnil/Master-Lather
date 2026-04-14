import ProductDetailsClient from "@/app/components/product/ProductDetailsClient"
import { ChevronRight, Home } from 'lucide-react'
import SimilarProducts from "@/app/components/ProductDetails/SimilarProducts"
import Link from "next/link"
import { getSingleProduct, getSingleProductBreadCrumb } from "@/lib/fetchApis"
import Container from "@/app/components/Common/Container"

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const productDetails = await getSingleProduct(slug);
  return {
    title: `${productDetails?.name || 'Product'} | Master Lather`,
    description: `Premium handcrafted ${productDetails?.name} at Master Lather. Experience the finest leather goods.`,
  };
}

export default async function ProductDetailsPage({ params }) {
  const { slug } = await params;
  const productDetails = await getSingleProduct(slug);
  const productBreadCrumb = await getSingleProductBreadCrumb(slug);

  const filterBreadCrumb = productBreadCrumb?.filter((item) => item?.type == "category");

  return (
    <div className="min-h-screen bg-[var(--ml-bg)] pb-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <Container>
          <nav className="flex items-center gap-2 text-[10px] md:text-sm text-gray-500 py-4 overflow-x-auto whitespace-nowrap scrollbar-hide uppercase tracking-widest font-bold">
            <Link href="/" className="hover:text-[var(--ml-orange)] flex items-center gap-1 transition-colors">
              <Home size={14} />
              <span>Home</span>
            </Link>
            {filterBreadCrumb?.map((item, index) => (
              <span key={index} className="flex items-center gap-2">
                <ChevronRight size={12} className="text-gray-300" />
                <Link href={`/products/${item?.slug}`} className="hover:text-[var(--ml-orange)] transition-colors">
                  {item?.label}
                </Link>
              </span>
            ))}
            <ChevronRight size={12} className="text-gray-300" />
            <span className="text-[var(--ml-brown-dark)] truncate max-w-[200px]">{productDetails?.name}</span>
          </nav>
        </Container>
      </div>

      <Container className="pt-8 md:pt-12">
        {/* Product Gallery + Info (Client Component with variant state) */}
        <ProductDetailsClient productDetails={productDetails} />

        {/* Product Sections Tabbed or List */}
        <div className="mt-20 space-y-20">
          {/* Reviews Section */}
          {/* <div>
            <RatingAndReviews />
          </div> */}

          {/* QA Section */}
          {/* <div>
            <ProductQA />
          </div> */}

          {/* Related Products */}
          <div className="pt-12 border-t border-gray-100">
            <SimilarProducts productDetails={productDetails} />
          </div>
        </div>
      </Container>
    </div>
  )
}
