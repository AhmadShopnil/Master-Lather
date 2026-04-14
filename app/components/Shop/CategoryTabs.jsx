import Link from "next/link";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

export default function CategoryTabs({ childCategories }) {
  if (!childCategories?.length) return null;

  return (
    <div className="flex flex-wrap gap-2 md:gap-3 mt-4">
      {childCategories?.map((cat) => (
        <Link
          key={cat.id}
          href={`/products/${cat?.slug}`}
          className="border border-gray-100 hover:border-[var(--ml-orange)] hover:shadow-md transition-all
                     w-[90px] md:w-[180px] overflow-hidden bg-white group"
        >
          {/* Image */}
          <div className="w-full h-[80px] md:h-[160px] relative bg-[var(--ml-cream)] flex items-center justify-center overflow-hidden">
            {cat?.icon ? (
              <Image
                src={cat.icon}
                alt={cat.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="flex flex-col items-center text-gray-300">
                <ImageIcon size={28} />
                <span className="text-[10px] mt-1">No Image</span>
              </div>
            )}
          </div>

          {/* Title */}
          <p className="bg-[var(--ml-brown-dark)] group-hover:bg-[var(--ml-orange)] text-white py-1.5 text-center text-[10px] md:text-xs font-semibold uppercase tracking-wider transition-colors">
            {cat.name}
          </p>
        </Link>
      ))}
    </div>
  );
}