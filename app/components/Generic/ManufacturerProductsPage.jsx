'use client';

import { useState, useMemo } from 'react';
import { useGetProductsByManufacturerQuery } from '@/lib/redux/services/productsApi';
import ProductCardMain from '../Common/Cards/ProductCard/ProductCardMain';
import Container from '../Common/Container';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, SlidersHorizontal, Award, PackageSearch, Home } from 'lucide-react';

export default function ManufacturerProductsPage({ manufacturerSlug }) {
    const [page, setPage] = useState(1);
    const [sortField, setSortField] = useState('created_at:desc');
    const [perPage, setPerPage] = useState(15);

    const [order_by, order_direction] = sortField.split(':');

    const decodedSlug = decodeURIComponent(manufacturerSlug);
    const displayName = decodedSlug
        .split(/[\s-]+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');

    const { data, isLoading, isError, isFetching } = useGetProductsByManufacturerQuery({
        manufacturerSlug: decodedSlug,
        perPage,
        page,
        order_by,
        order_direction,
    });

    const products = data?.data || [];
    const meta = data?.meta || {};
    const totalProducts = meta?.total || 0;
    const lastPage = meta?.last_page || 1;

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
        <div className="pb-12 min-h-screen bg-bg">
            {/* Breadcrumb */}
            <div className="border-b bg-white py-4">
                <Container className="flex items-center gap-2 text-sm text-gray-500">
                    <Link href="/" className="hover:text-primary flex items-center gap-1 transition-colors">
                        <Home size={14} />
                        <span>Home</span>
                    </Link>
                    <ChevronRight size={12} className="text-gray-300" />
                    <span className="font-semibold text-secondary">{displayName}</span>
                </Container>
            </div>

            {/* Header Section */}
            <div className="bg-white border-b">
                <Container className="py-8 md:py-12">
                    <div className="flex items-center gap-5">
                        <div className="hidden sm:flex w-16 h-16 rounded-full bg-cream items-center justify-center text-primary">
                            <Award className="w-8 h-8" />
                        </div>
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-secondary tracking-tight">
                                {displayName} Collection
                            </h1>
                            <p className="text-gray-500 mt-2 text-sm md:text-base">
                                {isLoading
                                    ? 'Discovering collection...'
                                    : `Exploring ${totalProducts} premium handcrafted piece${totalProducts !== 1 ? 's' : ''} from ${displayName}`
                                }
                            </p>
                        </div>
                    </div>
                </Container>
            </div>

            <Container className="mt-8">
                {/* Controls Bar */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 bg-white p-4 border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <SlidersHorizontal className="w-4 h-4 text-primary" />
                        <span>
                            Showing{' '}
                            <span className="font-bold text-secondary">
                                {products.length > 0 ? (page - 1) * perPage + 1 : 0}
                                –
                                {Math.min(page * perPage, totalProducts)}
                            </span>{' '}
                            of <span className="font-bold text-secondary">{totalProducts}</span> items
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <select
                            value={sortField}
                            onChange={(e) => { setSortField(e.target.value); setPage(1); }}
                            className="text-xs font-semibold uppercase tracking-wider border border-gray-200 rounded-none px-4 py-2 bg-white focus:border-primary outline-none transition cursor-pointer"
                        >
                            <option value="created_at:desc">Newest First</option>
                            <option value="created_at:asc">Oldest First</option>
                        </select>
                    </div>
                </div>

                {/* Loading State */}
                {isLoading && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {[...Array(10)].map((_, i) => (
                            <div key={i} className="aspect-[3/4] bg-white animate-pulse border border-gray-100"></div>
                        ))}
                    </div>
                )}

                {/* Error State */}
                {isError && (
                    <div className="flex flex-col items-center justify-center py-24 bg-white border border-gray-100">
                        <PackageSearch className="w-16 h-16 text-gray-200 mb-4" />
                        <p className="text-xl font-bold text-secondary">Collection Unavailable</p>
                        <p className="text-gray-500 mt-2 text-sm">We couldn't load the requested items at this moment.</p>
                        <Link
                            href="/"
                            className="mt-8 px-8 py-3 bg-secondary text-white font-bold text-sm hover:bg-primary transition-all uppercase tracking-widest"
                        >
                            Return to Home
                        </Link>
                    </div>
                )}

                {/* Empty State */}
                {!isLoading && !isError && products.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-24 bg-white border border-gray-100">
                        <PackageSearch className="w-16 h-16 text-gray-200 mb-4" />
                        <p className="text-xl font-bold text-secondary">No Items Found</p>
                        <p className="text-gray-500 mt-2 text-sm">There are no products currently available in the &quot;{displayName}&quot; collection.</p>
                    </div>
                )}

                {/* Product Grid */}
                {!isLoading && !isError && products.length > 0 && (
                    <div className={`transition-opacity duration-300 ${isFetching ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                            {products.map((item) => (
                                <ProductCardMain key={item.id} item={item} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Pagination */}
                {lastPage > 1 && !isLoading && !isError && (
                    <div className="mt-16 flex items-center justify-center">
                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1 || isFetching}
                                className="w-10 h-10 flex items-center justify-center rounded-none border border-gray-200 transition-all disabled:opacity-30 hover:bg-primary hover:text-white hover:border-primary cursor-pointer"
                            >
                                <ChevronLeft size={18} />
                            </button>

                            {pageNumbers.map(p => (
                                <button
                                    key={p}
                                    onClick={() => setPage(p)}
                                    disabled={isFetching}
                                    className={`w-10 h-10 text-sm font-bold transition-all border ${p === page
                                        ? 'bg-primary text-white border-primary shadow-md shadow-orange-100'
                                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                        }`}
                                >
                                    {p}
                                </button>
                            ))}

                            <button
                                onClick={() => setPage(p => Math.min(lastPage, p + 1))}
                                disabled={page === lastPage || isFetching}
                                className="w-10 h-10 flex items-center justify-center rounded-none border border-gray-200 transition-all disabled:opacity-30 hover:bg-primary hover:text-white hover:border-primary cursor-pointer"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>
                )}
            </Container>
        </div>
    );
}
