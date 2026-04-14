'use client';

import React from 'react';
import { useAppSelector } from '@/lib/redux/hooks';
import { selectWishlistItems } from '@/lib/redux/features/wishlist/wishlistSlice';
import { Heart } from 'lucide-react';
import Link from 'next/link';

export default function WishlistButton() {
    const wishlistItems = useAppSelector(selectWishlistItems);
    const count = wishlistItems.length;

    return (
        <Link
            href="/wishlist"
            className="relative p-2 hover:bg-gray-50 rounded-full transition cursor-pointer flex items-center justify-center text-gray-700"
            aria-label="Wishlist"
        >
            <Heart className="w-5 h-5" />

            {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full h-[18px] w-[18px] flex items-center justify-center">
                    {count > 99 ? '99+' : count}
                </span>
            )}
        </Link>
    );
}
