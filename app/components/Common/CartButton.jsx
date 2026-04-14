'use client';

import React from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { toggleCartDrawer } from '@/lib/redux/features/ui/uiSlice';
import { selectCartItemsCount } from '@/lib/redux/features/cart/cartSlice';
import { ShoppingBag } from 'lucide-react';

export default function CartButton() {
    const dispatch = useAppDispatch();
    const cartCount = useAppSelector(selectCartItemsCount);

    const handleClick = () => {
        dispatch(toggleCartDrawer());
    };

    return (
        <button
            onClick={handleClick}
            className="relative p-2 hover:bg-gray-50 rounded-full transition cursor-pointer text-gray-700"
            aria-label="Shopping Bag"
        >
            <ShoppingBag className="w-5 h-5" />

            {/* Cart Count Badge */}
            {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[var(--ml-orange)] text-white text-[10px] font-bold rounded-full h-[18px] w-[18px] flex items-center justify-center">
                    {cartCount > 99 ? '99+' : cartCount}
                </span>
            )}
        </button>
    );
}
