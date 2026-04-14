"use client";

import React from "react";
import Image from "next/image";

// ✅ Reusable Section Component
function Section({ items = [], reverse = false }) {
  const [bigItem, ...gridItems] = items;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">

      {/* BIG IMAGE */}
      <div
        className={`h-[300px] md:h-[500px] lg:h-[900px] overflow-hidden rounded-xl ${
          reverse ? "md:order-2" : ""
        }`}
      >
        {bigItem && (
          <Image
            src={bigItem?.image || bigItem?.icon || "/placeholder.png"}
            alt={bigItem?.name || "category"}
            width={900}
            height={900}
            className="w-full h-full object-cover hover:scale-105 transition duration-500"
          />
        )}
      </div>

      {/* GRID (MATCH HEIGHT WITH BIG IMAGE) */}
      <div
        className={`grid grid-cols-2 grid-rows-2 gap-4 h-[300px] md:h-[500px] lg:h-[900px] ${
          reverse ? "md:order-1" : ""
        }`}
      >
        {gridItems.slice(0, 4).map((item, i) => (
          <div
            key={i}
            className="w-full h-full overflow-hidden rounded-xl"
          >
            <Image
              src={item?.image || item?.icon || "/placeholder.png"}
              alt={item?.name || "category"}
              width={400}
              height={400}
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MoreCategories({ productCategories = [] }) {
  // ✅ Split into chunks of 5 (dynamic)
  const chunkSize = 5;
  const sections = [];

  for (let i = 0; i < productCategories.length; i += chunkSize) {
    sections.push(productCategories.slice(i, i + chunkSize));
  }

  return (
    <section className="bg-white py-6">

      <div className="space-y-6 md:space-y-10">
        {sections.map((section, index) => (
          <Section
            key={index}
            items={section}
            reverse={index % 2 !== 0} // alternate layout
          />
        ))}
      </div>

    </section>
  );
}