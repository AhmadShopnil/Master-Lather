"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function JourneySection({ data }) {
    if (!data) return null;

    return (
        <section className="py-24 md:py-32 bg-white overflow-hidden">
            <div className="">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 lg:gap-4 items-stretch">

                    {/* Workshop Story Section */}
                    <div className="group relative aspect-[16/10] overflow-hidden  shadow-2xl bg-[#D6C1B1]">
                        <Image
                            src={data.workshop.image}
                            alt="Leather Artisan Workshop"
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-[8s] ease-in-out"
                        />

                        {/* Text Overlay */}
                        <div className="absolute inset-x-8 bottom-8 p-10 bg-white/70 backdrop-blur-md rounded-2xl shadow-xl flex flex-col justify-center items-start border-l-8 border-primary">
                            <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-2 block">{data.workshop.subtitle}</span>
                            <h3 className="text-3xl md:text-4xl font-black text-secondary mb-4 leading-none uppercase tracking-tight whitespace-pre-line">
                                {data.workshop.title}
                            </h3>
                            <Link href={data.workshop.link} className="mt-4 bg-primary text-white px-8 py-3 text-xs font-black uppercase tracking-widest hover:bg-secondary transition-all shadow-md group-hover:scale-105 active:scale-95 duration-300">
                                {data.workshop.buttonText}
                            </Link>
                        </div>
                    </div>

                    {/* Store Locator Section */}
                    <div className="group relative aspect-[16/10] overflow-hidden  shadow-2xl bg-gray-200">
                        <Image
                            src={data.store.image}
                            alt="Premium Store Location"
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-[8s] ease-in-out"
                        />

                        {/* Text Overlay */}
                        <div className="absolute inset-x-8 bottom-8 p-10 bg-white/70 backdrop-blur-md rounded-2xl shadow-xl flex flex-col justify-center items-start border-l-8 border-secondary">
                            <span className="text-[10px] font-black text-secondary uppercase tracking-[0.4em] mb-2 block">{data.store.subtitle}</span>
                            <h3 className="text-3xl md:text-4xl font-black text-secondary mb-4 leading-none uppercase tracking-tight whitespace-pre-line">
                                {data.store.title}
                            </h3>
                            <Link href={data.store.link} className="mt-4 bg-secondary text-white px-8 py-3 text-xs font-black uppercase tracking-widest hover:bg-primary transition-all shadow-md group-hover:scale-105 active:scale-95 duration-300">
                                {data.store.buttonText}
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
