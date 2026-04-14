"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import ProductCardMain from "../Common/Cards/ProductCard/ProductCardMain";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import SectionTitle from "./Shared/SectionTitle";

export default function BestsellerSlider({ products = [] }) {
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    const dummyProducts = Array(10).fill({
        id: 1,
        name: "Classic Brown Leather Tote",
        price: 4500,
        display_price: 5200,
        slug: "classic-leather-tote",
        packages: {
            variations: [
                {
                    featured_image: {
                        file_url:
                            "https://images.unsplash.com/photo-1590156221122-c41b8341b441?auto=format&fit=crop&q=80&w=800",
                    },
                },
            ],
        },
    });

    const displayProducts = products?.length ? products : dummyProducts;

    return (
        <section className="py-12 md:py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-4">

                {/* Header */}
                <SectionTitle
                    title="Bestseller Products"
                    subtitle="Explore All Items"
                    link="/products"
                />


                <div className="relative group">

                    <Swiper
                        modules={[Navigation, Autoplay]}
                        spaceBetween={16}
                        slidesPerView={2}
                        autoplay={{
                            delay: 5000,
                            disableOnInteraction: false,
                        }}
                        onBeforeInit={(swiper) => {
                            swiper.params.navigation.prevEl = prevRef.current;
                            swiper.params.navigation.nextEl = nextRef.current;
                        }}
                        navigation
                        breakpoints={{
                            640: { slidesPerView: 3, spaceBetween: 20 },
                            1024: { slidesPerView: 4, spaceBetween: 24 },
                            1280: { slidesPerView: 5, spaceBetween: 30 },
                        }}
                        className="w-full"
                    >
                        {displayProducts.map((item, index) => (
                            <SwiperSlide key={index}>
                                <ProductCardMain item={item} />
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <button
                        ref={prevRef}
                        className="absolute -left-3 md:-left-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-500 opacity-0 group-hover:opacity-100 transition-all hover:bg-[var(--ml-orange)] hover:text-white cursor-pointer"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    <button
                        ref={nextRef}
                        className="absolute -right-3 md:-right-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-500 opacity-0 group-hover:opacity-100 transition-all hover:bg-[var(--ml-orange)] hover:text-white cursor-pointer"
                    >
                        <ChevronRight size={20} />
                    </button>

                </div>
            </div>
        </section>
    );
}