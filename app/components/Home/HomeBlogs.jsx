"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import SectionTitle from "./Shared/SectionTitle";

export default function HomeBlogs({ blogs }) {


    if (blogs?.length === 0) return null;

    return (
        <section className="py-20 md:py-24 bg-bg-base">
            <div className="container mx-auto px-4">
                {/* Section Title */}

                <SectionTitle
                    title=" Our Blogs"
                    subtitle="Explore All Blogs"
                    link="/"
                />

                {/* Blogs Layout Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-6 h-full">
                    {/* Main Large Blog Item */}
                    {blogs[0] && (
                        <div className="lg:col-span-8 group relative overflow-hidden bg-white shadow-sm min-h-[500px] flex flex-col cursor-pointer">
                            <div className="relative flex-1 overflow-hidden h-[350px]">
                                <Image
                                    src={blogs[0]?.featured_image}
                                    alt={blogs[0]?.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-[6s] ease-out"
                                />
                                {/* <div className="absolute top-6 left-6 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 shadow-lg">
                                    {blogs[0]?.category}
                                </div> */}
                            </div>

                            {/* Content for Main Blog */}
                            <div className="p-3 md:p-6 bg-white flex flex-col justify-between">
                                <div>
                                    {/* <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 block">{blogs[0].date}</span> */}
                                    <h3 className="text-2xl md:text-3xl font-black text-secondary mb-6 leading-tight group-hover:text-primary transition-colors">
                                        {blogs[0]?.name}
                                    </h3>
                                </div>
                                <Link href={`/blogs/${blogs[0]?.slug}`} className="inline-block bg-primary text-white px-8 py-3 text-xs font-black uppercase tracking-widest hover:bg-secondary transition-all self-start">
                                    Read Story
                                </Link>
                            </div>
                        </div>
                    )}

                    {/* Smaller Blogs Column */}
                    <div className="lg:col-span-4 flex flex-col gap-8 h-full">
                        {blogs.slice(1).map((blog, idx) => (
                            <div key={idx} className="group relative bg-white shadow-sm overflow-hidden flex flex-col h-full hover:shadow-md transition-all 
                            duration-500 cursor-pointer">
                                <div className="relative h-[220px] overflow-hidden">
                                    <Image
                                        src={blog?.featured_image}
                                        alt={blog?.name}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-[6s] ease-out"
                                    />
                                    {/* <div className="absolute top-4 left-4 bg-secondary text-white text-xs font-black   px-3 py-1.5 shadow-md group-hover:bg-primary transition-colors">
                                        {blog.category}
                                    </div> */}
                                </div>

                                {/* Content for Side Blogs */}
                                <div className="p-2 md:p-3 flex flex-col flex-1 justify-between">
                                    <h4 className="text-sm md:text-lg font-black text-secondary mb-4 leading-relaxed group-hover:text-primary transition-colors  ">
                                        {blog?.name}
                                    </h4>
                                    <Link
                                        href={`/blogs/${blog?.slug}`}
                                        className="text-sm md:text-base font-black text-primary  hover:text-secondary 
                                    transition-colors self-start border-b border-transparent hover:border-secondary pb-1">
                                        Read More →
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
