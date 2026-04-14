import React from "react";
import Container from "../Common/Container";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { getSingleCategory } from "@/lib/fetchApis";

export default async function Topsection({ slug }) {

    const category = await getSingleCategory(slug)
    return (
        <div className="bg-white border-b border-gray-100">
            <Container className="py-4">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <Link href="/" className="hover:text-primary flex items-center gap-1 transition-colors">
                        <Home size={14} />
                        <span>Home</span>
                    </Link>
                    <ChevronRight size={12} className="text-gray-300" />
                    <span className="text-secondary font-semibold">{category?.name || slug}</span>
                </nav>

                {/* Page Title */}
                <h1 className="text-2xl md:text-3xl font-bold text-secondary">
                    {category?.name || "Products"}
                </h1>
            </Container>
        </div>
    );
}
