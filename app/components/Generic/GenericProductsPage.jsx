'use client';

import { useState, useMemo } from 'react';
import { useGetProductsByGenericQuery } from '@/lib/redux/services/productsApi';
import ProductCardMain from '../Common/Cards/ProductCard/ProductCardMain';
import Container from '../Common/Container';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, SlidersHorizontal, Bookmark, PackageSearch, Home } from 'lucide-react';

export default function GenericProductsPage({ genericSlug }) {
    const [page, setPage] = useState(1);
    const [sort, setSort] = useState('name:asc');
    const [perPage, setPerPage] = useState(15);

    const genericName = decodeURIComponent(genericSlug);
    const displayName = genericName
        .split(/[\s-]+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');

    const { data, isLoading, isError, isFetching } = useGetProductsByGenericQuery({
        genericName,
        perPage,
        page,
        sort,
    });

    const products = data?.data || [];
    const meta = data?.meta || {};
    const totalProducts = meta?.total || 0;
    const lastPage = meta?.last_page || 1;
    const apiGenericName = data?.generic_name || displayName;

    const pageNumbers = useMemo(() => {
        const pages = [];
        const maxVisible = 5;
        let start = Math.max(1, page - Math.floor(maxVisible / 2));
        let end = Math.min(lastPage, start + maxVisible - 1);
        start = Math.max(1, end - maxVisible + 1);
        for (let i = start; i <= end; i++) {
            pages.push(i);
        }
        return pages;
    }, [page, lastPage]);

    return (
        <div className="pb-12 min-h-screen bg-[var(--ml-bg)]">
            {/* Breadcrumb */}
            <div className="border-b bg-white py-4">
                <Container className="flex items-center gap-2 text-sm text-gray-500">
                    <Link href="/" className="hover:text-primary flex items-center gap-1 transition-colors">
                        <Home size={14} />
                        <span>Home</span>
                    </Link>
                    <ChevronRight size={12} className="text-gray-300" />
                    <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
                    <ChevronRight size={12} className="text-gray-300" />
                    <span className="font-semibold text-secondary">{apiGenericName}</span>
                </Container>
            </div>

            {/* Header Section */}
            <div className="bg-white border-b">
                <Container className="py-8 md:py-12 text-center md:text-left flex flex-col md:flex-row items-center gap-6">
                    <div className="w-20 h-20 rounded-full bg-cream flex items-center justify-center text-primary shadow-sm">
                        <Bookmark className="w-10 h-10" />
                    </div>
                    <div className="flex-1">
                        <h1 className="text-3xl md:text-5xl font-bold text-secondary leading-tight mb-2">
                            {apiGenericName}
                        </h1>
                        <p className="text-gray-500 text-sm md:text-lg max-w-2xl">
                            {isLoading
                                ? 'Fetching collection...'
                                : `Browse our exclusive ${apiGenericName} collection featuring ${totalProducts} premium leather pieces.`
                            }
                        </p>
                    </div>
                </Container>
            </div>

            <Container className="mt-8">
                {/* Controls Bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-white p-4 border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <SlidersHorizontal className="w-5 h-5 text-primary" />
                        <span className="font-medium">
                            Displaying <strong>{products.length > 0 ? (page - 1) * perPage + 1 : 0} – {Math.min(page * perPage, totalProducts)}</strong> of <strong>{totalProducts}</strong> quality items
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        <select
                            value={sort}
                            onChange={(e) => { setSort(e.target.value); setPage(1); }}
                            className="bg-white border border-gray-200 rounded-none px-4 py-2.5 text-xs font-bold uppercase tracking-widest focus:border-primary outline-none transition cursor-pointer"
                        >
                            <option value="name:asc">Name: A-Z</option>
                            <option value="name:desc">Name: Z-A</option>
                            <option value="sale_price:asc">Price: Low to High</option>
                            <option value="sale_price:desc">Price: High to Low</option>
                            <option value="created_at:desc">Newest First</option>
                            <option value="created_at:asc">Oldest First</option>
                        </select>
                    </div>
                </div>

                {/* Loading State */}
                {isLoading && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {[...Array(10)].map((_, i) => (
                            <div key={i} className="aspect-[3/5] bg-white animate-pulse border border-gray-100"></div>
                        ))}
                    </div>
                )}

                {/* Error State */}
                {isError && (
                    <div className="flex flex-col items-center justify-center py-24 bg-white border border-gray-100 italic rounded-none">
                        <PackageSearch className="w-20 h-20 text-gray-100 mb-6" />
                        <h2 className="text-2xl font-bold text-secondary">Technical Difficulty</h2>
                        <p className="text-gray-500 mt-2">Our collection failed to load. Please refresh the page or return home.</p>
                        <Link
                            href="/"
                            className="mt-8 px-10 py-3.5 bg-secondary text-white font-black text-xs uppercase tracking-[0.2em] hover:bg-primary transition-all"
                        >
                            Back to Store
                        </Link>
                    </div>
                )}

                {/* Empty State */}
                {!isLoading && !isError && products.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-24 bg-white border border-gray-100">
                        <PackageSearch className="w-16 h-16 text-gray-200 mb-4" />
                        <h2 className="text-2xl font-bold text-secondary">No Products Found</h2>
                        <p className="text-gray-500 mt-2 text-sm text-center px-4">The {apiGenericName} collection is currently unavailable. Check back soon for new arrivals.</p>
                        <Link
                            href="/products"
                            className="mt-8 px-8 py-3 bg-secondary text-white font-bold text-sm hover:bg-primary transition-all uppercase tracking-widest"
                        >
                            Browse All Products
                        </Link>
                    </div>
                )}

                {/* Product Grid */}
                {!isLoading && !isError && products.length > 0 && (
                    <div className={`transition-opacity duration-300 ${isFetching ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                            {products.map((item) => (
                                <ProductCardMain key={item.id} item={item} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Pagination */}
                {lastPage > 1 && !isLoading && !isError && (
                    <div className="mt-20 flex justify-center">
                        <div className="flex items-center gap-1 bg-white p-1 border border-gray-100">
                            {/* Prev */}
                            <button
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1 || isFetching}
                                className="w-12 h-12 flex items-center justify-center transition-all disabled:opacity-20 hover:text-primary cursor-pointer"
                            >
                                <ChevronLeft size={20} />
                            </button>

                            {pageNumbers.map(p => (
                                <button
                                    key={p}
                                    onClick={() => setPage(p)}
                                    disabled={isFetching}
                                    className={`w-12 h-12 text-sm font-black transition-colors ${p === page
                                        ? 'text-primary border-b-2 border-primary'
                                        : 'text-gray-400 hover:text-gray-900 border-b-2 border-transparent'
                                        }`}
                                >
                                    {p < 10 ? `0${p}` : p}
                                </button>
                            ))}

                            {/* Next */}
                            <button
                                onClick={() => setPage(p => Math.min(lastPage, p + 1))}
                                disabled={page === lastPage || isFetching}
                                className="w-12 h-12 flex items-center justify-center transition-all disabled:opacity-20 hover:text-primary cursor-pointer"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>
                )}
            </Container>
        </div>
    );
}
