import Container from "@/app/components/Common/Container";
import FilterSidebar from "@/app/components/Shop/FilterSidebar";
import ProductGridViewMain from "@/app/components/Home/ProductSections/ProductGridViewMain";
import { getProducts, getCategories } from "@/lib/fetchApis";
import Link from "next/link";
import { Home, ChevronRight } from "lucide-react";

export default async function AllProductsPage() {
  const products = await getProducts();
  const categories = await getCategories("product_categories") || [];

  return (
    <div className="bg-bg pb-10 min-h-screen">
      {/* Top Section */}
      <div className="bg-white border-b border-gray-100">
        <Container className="py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-primary flex items-center gap-1 transition-colors">
              <Home size={14} />
              <span>Home</span>
            </Link>
            <ChevronRight size={12} className="text-gray-300" />
            <span className="text-secondary font-semibold">Products</span>
          </nav>
          <h1 className="text-2xl md:text-3xl font-bold text-secondary">
            All Products
          </h1>
        </Container>
      </div>

      {/* Category Navigation */}
      {categories?.length > 0 && (
        <div className="bg-white border-b border-gray-100">
          <Container>
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-3">
              {categories.map((cat, i) => (
                <Link
                  key={i}
                  href={`/products/${cat?.slug}`}
                  className="whitespace-nowrap px-4 py-1.5 text-xs font-semibold text-gray-600 hover:text-white hover:bg-primary border border-gray-200 hover:border-primary transition-all uppercase tracking-wider"
                >
                  {cat?.name}
                </Link>
              ))}
            </div>
          </Container>
        </div>
      )}

   <Container className="mt-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Sidebar */}
          {/* <div className="hidden lg:block lg:col-span-3">
            <FilterSidebar />
          </div> */}

          {/* Products Grid */}
          <div className="col-span-12 lg:col-span-12">
            <ProductGridViewMain section_title={"Products"} products={products} />
          </div>
        </div>
      </Container>
      {/* <Container className="mt-6">
        <div className="grid grid-cols-12 gap-6">
         
          <div className="hidden lg:block lg:col-span-3">
            <FilterSidebar />
          </div>

          <div className="col-span-12 lg:col-span-9">
            <ProductGridViewMain section_title={"Products"} products={products} />
          </div>
        </div>
      </Container> */}
    </div>
  );
}
