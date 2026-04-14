"use client";

import React, { useState } from "react";
import { ChevronRight, X, ChevronLeft, Menu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function MegaMenu({ formattedCategories }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeMobileCategory, setActiveMobileCategory] = useState(null);
    const [activeMobileSubCategory, setActiveMobileSubCategory] = useState(null);

    const mobileDrawerVariants = {
        closed: { x: "-100%" },
        open: { x: 0 },
    };

    return (
        <>
            {/* MOBILE TRIGGER BUTTON (Floating) */}
            <div className="lg:hidden fixed bottom-6 right-3 z-[50]">
                <button
                    onClick={() => setIsMobileMenuOpen(true)}
                    className="w-13 h-13 bg-[var(--ml-brown-dark)] text-white rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform"
                >
                    <Menu size={25} />
                </button>
            </div>

            {/* MOBILE DRAWER */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] lg:hidden"
                        />
                        <motion.div
                            variants={mobileDrawerVariants}
                            initial="closed"
                            animate="open"
                            exit="closed"
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed top-0 left-0 h-full w-[85%] max-w-sm bg-white z-[70] shadow-sm lg:hidden flex flex-col"
                        >
                            {/* Header */}
                            <div className="bg-[var(--ml-brown-dark)] p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    {(activeMobileCategory || activeMobileSubCategory) && (
                                        <button
                                            onClick={() => {
                                                if (activeMobileSubCategory) setActiveMobileSubCategory(null);
                                                else setActiveMobileCategory(null);
                                            }}
                                            className="p-1.5 bg-white/10 rounded-full text-white active:scale-90 transition-all"
                                        >
                                            <ChevronLeft size={20} />
                                        </button>
                                    )}
                                    <h2 className="font-bold text-white text-sm uppercase tracking-wider">
                                        {!activeMobileCategory ? "Categories" : activeMobileSubCategory ? activeMobileSubCategory.name : activeMobileCategory.name}
                                    </h2>
                                </div>
                                <button
                                    onClick={() => {
                                        setIsMobileMenuOpen(false);
                                        setActiveMobileCategory(null);
                                        setActiveMobileSubCategory(null);
                                    }}
                                    className="p-1.5 bg-white/10 rounded-full text-white active:scale-90 transition-all"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="flex-1 overflow-y-auto">
                                {/* Level 1 */}
                                {!activeMobileCategory && (
                                    <div className="divide-y divide-gray-100">
                                        {formattedCategories?.map((item, i) => (
                                            <div
                                                key={i}
                                                onClick={() => {
                                                    if (item.child?.length > 0) setActiveMobileCategory(item);
                                                    else setIsMobileMenuOpen(false);
                                                }}
                                                className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors relative cursor-pointer"
                                            >
                                                <span className="font-semibold text-sm text-gray-700 uppercase tracking-wide">{item.name}</span>
                                                {item.child?.length > 0 ? (
                                                    <ChevronRight size={16} className="text-gray-400" />
                                                ) : (
                                                    <Link href={`/products/${item.slug}`} onClick={() => setIsMobileMenuOpen(false)} className="absolute inset-0 z-0" />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Level 2 */}
                                {activeMobileCategory && !activeMobileSubCategory && (
                                    <div>
                                        <Link
                                            href={`/products/${activeMobileCategory.slug}`}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="flex items-center justify-between p-4 bg-[var(--ml-orange)] text-white font-bold text-sm uppercase tracking-wider"
                                        >
                                            View All {activeMobileCategory.name}
                                            <ChevronRight size={16} />
                                        </Link>
                                        <div className="divide-y divide-gray-100">
                                            {activeMobileCategory.child?.map((item, i) => (
                                                <div
                                                    key={i}
                                                    onClick={() => {
                                                        if (item.child?.length > 0) setActiveMobileSubCategory(item);
                                                        else setIsMobileMenuOpen(false);
                                                    }}
                                                    className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors relative cursor-pointer"
                                                >
                                                    <span className="font-medium text-sm text-gray-700">{item.name}</span>
                                                    {item.child?.length > 0 ? (
                                                        <ChevronRight size={16} className="text-gray-400" />
                                                    ) : (
                                                        <Link href={`/products/${item.slug}`} onClick={() => setIsMobileMenuOpen(false)} className="absolute inset-0 z-0" />
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Level 3 */}
                                {activeMobileSubCategory && (
                                    <div>
                                        <Link
                                            href={`/products/${activeMobileSubCategory.slug}`}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="flex items-center justify-between p-4 bg-[var(--ml-orange)] text-white font-bold text-sm uppercase tracking-wider"
                                        >
                                            View All {activeMobileSubCategory.name}
                                            <ChevronRight size={16} />
                                        </Link>
                                        <div className="divide-y divide-gray-100">
                                            {activeMobileSubCategory.child?.map((item, i) => (
                                                <Link
                                                    key={i}
                                                    href={`/products/${item.slug}`}
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                    className="flex items-center p-4 hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700"
                                                >
                                                    {item.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
