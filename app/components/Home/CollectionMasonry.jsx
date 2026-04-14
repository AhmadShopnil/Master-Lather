"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function CollectionMasonry({ data, productCategories }) {
    const sections = data || [];

    const firstItem = data[0] || {};


    const firstCategory = productCategories?.[0] || {};
    const secandCategory = productCategories?.[1] || {};
    const thirdCategory = productCategories?.[2] || {};
    const fourthCategory = productCategories?.[3] || {};
    const fifthCategory = productCategories?.[4] || {};
    const sixthCategory = productCategories?.[5] || {};

    console.log("firstCategory", firstCategory)

    return (
        <section className=" bg-white">

            <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">

                <div className="relative h-[850px]">
                    <h1 className="text-green-500">{firstCategory.name}</h1>
                    <Image
                        src={firstCategory.image || fifthCategory?.icon}
                        alt={firstCategory.name || "category"}
                        fill
                        className="object-cover"
                    />
                </div>
                <div>
                    {/* here need 4 grid with 2 coloum and 2 row */}

                </div>


            </div>
            <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">

                <div>
                    {/* here need 4 grid with 2 coloum and 2 row */}

                </div>
                <div className="relative h-[850px]">
                    <h1 className="text-green-500">{firstCategory.name}</h1>
                    <Image
                        src={firstCategory.image || fifthCategory?.icon}
                        alt={firstCategory.name || "category"}
                        fill
                        className="object-cover"
                    />
                </div>



            </div>
        </section>
    );
}
