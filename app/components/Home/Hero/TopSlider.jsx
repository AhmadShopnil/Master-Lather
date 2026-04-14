"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

export default function TopSlider({ heroSliders = [] }) {

    const defaultSliders = [
    {
      featured_image: "/images/banner/banner1.jpg",
      name: "Eid Collection 2026",
    }
  ];

  const displaySliders =  defaultSliders;

  return (
    <section className="w-full relative bg-[#E6D5C3]">
      <Swiper
        modules={[Pagination, Autoplay, EffectFade]}
        effect="fade"
        pagination={{ clickable: true }}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        loop
        className="w-full aspect-[16/9] md:aspect-[21/9] lg:aspect-[24/10] overflow-hidden"
      >
        {displaySliders.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full group">
              <Image
                src={item?.featured_image}
                alt={item?.name || "Premium Leather Collection"}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-fit object-center transition-transform duration-[10s] group-hover:scale-105"
              />

              {/* Overlay with subtle gradient to highlight text if needed */}
              <div className="absolute inset-0 bg-black/5 flex items-center justify-center">
                <div className="absolute bottom-8 right-8 md:bottom-16 md:right-16 text-right">
                  <Link
                    href="/products"
                    className="inline-block border-2 border-secondary bg-white/10 backdrop-blur-sm text-secondary px-10 py-3 text-xs md:text-sm font-black uppercase tracking-[0.3em] hover:bg-secondary hover:text-white transition-all duration-500 shadow-lg"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Slide Indicators custom styling could be added in globals.css */}
    </section>
  );
}
