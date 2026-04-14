'use client';

import React, { useState } from "react";
import Image from "next/image";
import { Search, User, Menu, X } from "lucide-react";
import SearchSuggestions from "./SearchSuggestions";
import Container from "../Container";
import CartButton from "../CartButton";
import Link from "next/link";
import WishlistButton from "../WishlistButton";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/lib/redux/features/user/userSlice";
import { openAuthModal } from "@/lib/redux/features/ui/uiSlice";

export default function Navbar() {

  const dispatch = useDispatch();
  const { isAuthenticated, profile } = useSelector((state) => state.user);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white sticky top-0 z-50 border-b border-gray-100">
      {/* Top announcement bar */}
      {/* <div className="bg-secondary text-white text-center text-xs py-1.5 tracking-wider font-medium">
        FREE SHIPPING ON ORDERS OVER ৳3,000 | HANDCRAFTED WITH GENUINE LEATHER
      </div> */}

      {/* Main Navbar */}
      <Container className="flex items-center gap-4 md:gap-8 justify-between py-3 md:py-4">
        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-1 text-gray-700"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Logo */}
        <Link
          href='/'
          className="flex items-center gap-2 cursor-pointer select-none shrink-0">
          <span className="text-2xl md:text-3xl font-bold tracking-tight">
            <span className="text-secondary">MASTER</span>
            <span className="text-primary"> LATHER</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-gray-700 uppercase tracking-wide">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Link href="/products" className="hover:text-primary transition-colors">Shop</Link>
          <Link href="/new-arrivals" className="hover:text-primary transition-colors">New Arrivals</Link>
          {/* <Link href="/offers" className="hover:text-primary transition-colors">Offers</Link> */}
          <Link href="/contact-us" className="hover:text-primary transition-colors">Contact</Link>
        </nav>

        {/* Right section */}
        <div className="flex items-center gap-3 md:gap-5">
          {/* Search - Desktop */}
          <div className="hidden lg:flex flex-1 max-w-xs">
            <SearchSuggestions />
          </div>

          {isAuthenticated ? (
            <div className="hidden md:flex items-center gap-3">
              <Link href="/dashboard" className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 font-semibold hover:text-primary transition-colors">
                <User className="w-5 h-5" />
                <div className="leading-tight hidden xl:block">
                  <p className="text-xs text-gray-400">Hello, {profile?.name || "User"}</p>
                  <p className="font-semibold text-sm">My Account</p>
                </div>
              </Link>
              <button
                onClick={() => dispatch(logout())}
                className="text-xs text-red-600 font-semibold hover:text-red-800 transition-colors px-2 py-1 border border-red-200 rounded"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => dispatch(openAuthModal())}
              className="text-gray-700 hover:text-primary transition-colors cursor-pointer"
            >
              <User className="w-5 h-5" />
            </button>
          )}

          {/* Wishlist Button */}
          <WishlistButton />

          {/* Cart Button */}
          <CartButton />
        </div>
      </Container>

      {/* Mobile Search */}
      <div className="px-4 lg:hidden pb-3">
        <SearchSuggestions isMobile />
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 pb-4">
          <nav className="flex flex-col px-4 pt-2 gap-1">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="py-3 text-sm font-semibold text-gray-700 uppercase tracking-wide border-b border-gray-50 hover:text-primary transition-colors">Home</Link>
            <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="py-3 text-sm font-semibold text-gray-700 uppercase tracking-wide border-b border-gray-50 hover:text-primary transition-colors">Shop All</Link>
            <Link href="/new-arrivals" onClick={() => setMobileMenuOpen(false)} className="py-3 text-sm font-semibold text-gray-700 uppercase tracking-wide border-b border-gray-50 hover:text-primary transition-colors">New Arrivals</Link>
            <Link href="/offers" onClick={() => setMobileMenuOpen(false)} className="py-3 text-sm font-semibold text-gray-700 uppercase tracking-wide border-b border-gray-50 hover:text-primary transition-colors">Offers</Link>
            <Link href="/contact-us" onClick={() => setMobileMenuOpen(false)} className="py-3 text-sm font-semibold text-gray-700 uppercase tracking-wide hover:text-primary transition-colors">Contact</Link>

            {isAuthenticated ? (
              <div className="pt-3 flex items-center justify-between">
                <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="text-sm font-semibold text-primary">My Account</Link>
                <button onClick={() => { dispatch(logout()); setMobileMenuOpen(false); }} className="text-xs text-red-600 font-semibold px-3 py-1 border border-red-200 rounded">Logout</button>
              </div>
            ) : (
              <button onClick={() => { dispatch(openAuthModal()); setMobileMenuOpen(false); }} className="mt-3 w-full bg-primary text-white text-sm font-semibold py-3 rounded hover:bg-primary-hover transition-colors">Login / Register</button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
