import { CollapsibleFilter } from "./CollapsibleFilter";

export default function FilterSidebar() {
  return (
    <div className="bg-white border border-gray-100 p-4 space-y-1">
      <h3 className="font-bold text-sm uppercase tracking-wider text-[var(--ml-brown-dark)] mb-3">Filter by</h3>

      <CollapsibleFilter title="Price Range">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder="Min"
              className="w-full border border-gray-200 px-3 py-2 text-sm focus:border-[var(--ml-orange)] focus:ring-1 focus:ring-[var(--ml-orange)]/20 outline-none transition-all"
            />
            <span className="text-gray-400">—</span>
            <input
              type="number"
              placeholder="Max"
              className="w-full border border-gray-200 px-3 py-2 text-sm focus:border-[var(--ml-orange)] focus:ring-1 focus:ring-[var(--ml-orange)]/20 outline-none transition-all"
            />
          </div>
        </div>
      </CollapsibleFilter>

      <CollapsibleFilter title="Stock Status">
        <div className="space-y-2 text-sm">
          <label className="flex gap-2 items-center cursor-pointer hover:text-[var(--ml-orange)] transition-colors">
            <input type="checkbox" className="accent-[var(--ml-orange)]" /> In Stock
          </label>
          <label className="flex gap-2 items-center cursor-pointer hover:text-[var(--ml-orange)] transition-colors">
            <input type="checkbox" className="accent-[var(--ml-orange)]" /> On Sale
          </label>
        </div>
      </CollapsibleFilter>
    </div>
  );
}
