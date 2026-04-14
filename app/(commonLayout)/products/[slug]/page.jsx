
import Container from "@/app/components/Common/Container";
import FilterSidebar from "@/app/components/Shop/FilterSidebar";
import ProductGrid from "@/app/components/Shop/ProductGrid";
import ShopBanner from "@/app/components/Shop/ShopBanner";
import Topsection from "@/app/components/Shop/Topsection";
import CategoryTabs from "@/app/components/Shop/CategoryTabs";
import { getSingleCategory } from "@/lib/fetchApis";



export default async function ShopPage({ params }) {
  const { slug } = await params
  const category = await getSingleCategory(slug)
  const childCategories = category?.child
  return (
    <div className="bg-[var(--ml-bg)] pb-10 min-h-screen">
      <Topsection slug={slug} />

      <Container className="mt-4 md:mt-6">
        {/* {category?.image && <ShopBanner category={category} />} */}

        <CategoryTabs childCategories={childCategories} />

        <div className="grid grid-cols-12 gap-6 mt-6">
          {/* Sidebar */}
          {/* <div className="hidden lg:block lg:col-span-3">
            <FilterSidebar />
          </div> */}

          {/* Products */}
          <div className="col-span-12 lg:col-span-12">
            <ProductGrid categorySlug={slug} />
          </div>
        </div>
      </Container>
    </div>
  );
}
