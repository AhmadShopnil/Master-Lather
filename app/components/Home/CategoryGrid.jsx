"use client"
import React from 'react'
import { Briefcase, ShoppingBag, Luggage, Wallet, Footprints, Heart, User } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const iconMap = {
    Briefcase,
    ShoppingBag,
    Luggage,
    Wallet,
    Footprints,
    Heart,
    User
};

export default function CategoryGrid({ data, productFeaturedCategories }) {
    if (!productFeaturedCategories) return null;

    const firstFeaturedCateory = productFeaturedCategories[0]



    return (
        <section className="py-20 md:py-24 bg-white border-y border-gray-50 overflow-hidden">
            <div className="">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* Left Side: Category Icons Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 category-grid">
                        {productFeaturedCategories?.map((cat, idx) => (
                            <Link
                                key={idx}
                                href="/products"
                                className="group flex flex-col items-center justify-center p-6 bg-white hover:bg-cream transition-all duration-500"
                            >
                                <div className="w-16 h-16 flex items-center justify-center text-primary mb-4">

                                    {
                                        (cat?.icon || cat?.image) && <Image
                                            src={cat?.icon || cat?.image}
                                            alt={cat?.name}
                                            width={64}
                                            height={64}
                                        />

                                    }

                                </div>

                                <h4 className="text-xs lg:text-sm font-black uppercase tracking-[0.1em] text-secondary mb-1
                                 group-hover:text-primary transition-colors">
                                    {cat.name}
                                </h4>

                                {/* <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">
                                    {cat.count} Items
                                </span> */}
                            </Link>
                        ))}
                    </div>
                    {/* Right Side: Large Focus Image with Text Overlay */}
                    <div className="relative aspect-16/14  overflow-hidden group shadow-sm bg-gray-50">
                        <Image
                            src={firstFeaturedCateory?.image}
                            alt={firstFeaturedCateory?.name}
                            fill
                            className="object-fit group-hover:scale-105 transition-transform duration-[6s] ease-in-out"
                        />

                        {/* Floating Text Box */}
                        <div className="absolute top-1/2 left-12 -translate-y-1/2 p-10 bg-white/70 backdrop-blur-md max-w-[300px] border-l-8 border-primary shadow-2xl animate-fade-up">
                            <h3 className="text-3xl md:text-4xl font-black text-primary mb-1 uppercase tracking-tight">
                                {firstFeaturedCateory?.name}
                            </h3>
                            <p className="text-xl md:text-2xl font-bold text-secondary mb-4 uppercase tracking-[0.1em]">
                                Collections
                            </p>
                            <div className="w-10 h-0.5 bg-secondary mb-6 opacity-30"></div>
                            <Link href={`/products/${firstFeaturedCateory?.slug}`} className="text-[10px] md:text-xs font-black uppercase 
                            tracking-[0.3em] text-secondary hover:text-primary transition-colors border-b border-secondary pb-1 hover:border-primary">
                                See More
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
