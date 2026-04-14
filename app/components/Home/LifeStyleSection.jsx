"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import SectionTitle from "./Shared/SectionTitle";

export default function LifeStyleSection({ data }) {
    if (!data) return null;

    return (
        <section className="py-5 md:py-10 ">
            <div className="">
                {/* Section Title */}
            
                <SectionTitle
                    title="Eid Collection"
                    subtitle="Explore All Items"
                    link="/products"
                />

                {/* Life Style Imagery Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 lg:gap-2">
                    {/* Item 1 - Vertical Focus */}
                    <Link href={data.items[0].link} className="group relative aspect-[4/5] overflow-hidden  shadow-xl">
                        <Image
                            src={data.items[0].image}
                            alt={data.items[0].alt}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-[4s] ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                    </Link>

                    {/* Item 2 - Horizontal Focus with spacing */}
                    <div className="flex flex-col gap-8 h-full">
                        <Link href={data.items[1].link} className="group relative flex-1 min-h-[400px] overflow-hidden  shadow-xl">
                            <Image
                                src={data.items[1].image}
                                alt={data.items[1].alt}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-[4s] ease-out"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                        </Link>

                        {/* Third smaller block for balance if needed, or text content */}
                        {/* <div className="bg-white p-10 flex flex-col justify-center items-center text-center border-l-4 border-primary h-[200px] shadow-sm">
                            <h3 className="text-2xl font-black text-secondary mb-2 uppercase tracking-[0.2em]">
                                {data.featuredBox.title}
                            </h3>
                            <p className="text-gray-400 text-xs italic font-medium leading-relaxed max-w-xs">
                                {data.featuredBox.text}
                            </p>
                        </div> */}
                    </div>
                </div>
            </div>
        </section>
    );
}
