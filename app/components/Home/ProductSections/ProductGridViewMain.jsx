import ProductCardMain from "../../Common/Cards/ProductCard/ProductCardMain";
import Link from "next/link";

export default function ProductGridViewMain({ section_title, products, showViewAll = false, viewAllLink = "/products" }) {
  return (
    <section className="py-6 md:py-8 lg:py-10">
      <div className="">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-secondary" >
            {section_title}
          </h3>
          {showViewAll && (
            <Link href={viewAllLink} className="text-sm font-semibold text-primary hover:text-primary-hover transition-colors uppercase tracking-wider flex items-center gap-1">
              View All →
            </Link>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
          {products?.map((item) => (
            <ProductCardMain key={item?.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
