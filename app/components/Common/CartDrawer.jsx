'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import {
    selectCartItems,
    selectCartTotal,
    selectCartCount,
    removeItem,
    incrementQuantity,
    decrementQuantity,
    clearCart,
} from '@/lib/redux/features/cart/cartSlice';
import {
    toggleCartDrawer,
    selectCartDrawerOpen,
    openAuthModal
} from "../../../lib/redux/features/ui/uiSlice";
import { useCreateOrderMutation } from '@/lib/redux/services/ordersApi';
import toast from 'react-hot-toast';
import {
    X,
    ShoppingBag,
    ChevronRight,
    ArrowLeft,
    Minus,
    Plus,
    Truck,
    MapPin,
    Phone,
    Mail,
    User,
    FileText,
    ShieldCheck
} from 'lucide-react';

export default function CartDrawer() {
    const dispatch = useAppDispatch();
    const cartItems = useAppSelector(selectCartItems);
    const cartTotal = useAppSelector(selectCartTotal);
    const cartCount = useAppSelector(selectCartCount);
    const isOpen = useAppSelector(selectCartDrawerOpen);
    const profile = useAppSelector((state) => state.user?.profile);
    const isAuthenticated = useAppSelector((state) => state.user?.isAuthenticated);

    const [createOrder, { isLoading: isPlacingOrder }] = useCreateOrderMutation();

    const [showCheckout, setShowCheckout] = useState(false);
    const [agreeTerms, setAgreeTerms] = useState(true); // Default to true for smoother experience

    const [shippingForm, setShippingForm] = useState({
        name: '',
        phone: '',
        email: '',
        address: '',
        district: '',
        note: '',
    });

    const handleGoToCheckout = () => {
        // If profile exists, pre-fill
        if (isAuthenticated && profile) {
            setShippingForm(prev => ({
                ...prev,
                name: profile?.name || prev.name,
                email: profile?.email || prev.email,
                phone: profile?.phone || prev.phone,
            }));
        }
        setShowCheckout(true);
    };

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setShippingForm(prev => ({ ...prev, [name]: value }));
    };

    const finalPayable = Math.round(cartTotal);

    const handleClose = () => {
        dispatch(toggleCartDrawer());
        // Don't reset showCheckout here so they don't lose progress if they accidentally close
    };

    const handleRemove = (cartKey) => {
        dispatch(removeItem(cartKey));
    };

    const handleIncrement = (cartKey) => {
        dispatch(incrementQuantity(cartKey));
    };

    const handleDecrement = (cartKey) => {
        dispatch(decrementQuantity(cartKey));
    };

    const handlePlaceOrder = async () => {
        if (!shippingForm.name || !shippingForm.phone || !shippingForm.address) {
            toast.error("Please provide your Name, Phone, and Shipping Address.");
            return;
        }

        if (!agreeTerms) {
            toast.error("Please agree to our terms to proceed.");
            return;
        }

        const orderPayload = {
            shipping: {
                name: shippingForm.name,
                email: shippingForm.email || "",
                phone: shippingForm.phone,
                address: shippingForm.address,
                thana: "",
                district: shippingForm.district || "",
                country: "Bangladesh",
                note: shippingForm.note || ""
            },
            products: cartItems.map(item => ({
                id: item.variationId || item.cartKey,
                name: item.title,
                price: item.price,
                qty: item.quantity,
                original_price: (item.price + (item.discount || 0)),
                brand_id: "",
                vendor_id: "",
                category_id: "",
                icon: item.img || "",
                slug: item.slug || "",
                size: item.size || "",
                color: item.color || ""
            })),
            paymentMethod: "Cash on Delivery",
            promoCode: "",
            promoAmount: 0
        };

        try {
            const res = await createOrder(orderPayload).unwrap();
            if (res) {
                toast.success("Order placed successfully! We'll contact you soon.");
                dispatch(clearCart());
                dispatch(toggleCartDrawer());
                setShowCheckout(false);
                setShippingForm({ name: '', phone: '', email: '', address: '', district: '', note: '' });
            }
        } catch (error) {
            console.error("Order Failure:", error);
            toast.error(error?.data?.message || "Something went wrong. Please check your connection.");
        }
    };

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 z-[60] bg-secondary/40 backdrop-blur-[2px] transition-all"
                onClick={handleClose}
            />

            {/* Drawer */}
            <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] transform transition-transform duration-500 ease-in-out flex flex-col border-l border-gray-100">

                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-50 shrink-0">
                    {showCheckout ? (
                        <button onClick={() => setShowCheckout(false)} className="group flex items-center gap-2 text-gray-400 hover:text-primary transition-all cursor-pointer">
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            <span className="font-black text-[10px] uppercase tracking-[0.2em]">Return to Bag</span>
                        </button>
                    ) : (
                        <div className="flex flex-col">
                            <h2 className="text-xl font-bold flex items-center gap-3 text-secondary">
                                <ShoppingBag className="w-5 h-5 text-primary" />
                                Your Bag
                            </h2>
                            <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest mt-1">
                                {cartCount} Handcrafted item{cartCount !== 1 ? 's' : ''}
                            </p>
                        </div>
                    )}
                    <button
                        onClick={handleClose}
                        className="w-10 h-10 flex items-center justify-center text-gray-300 hover:text-secondary hover:bg-gray-50 transition-all rounded-full cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto scrollbar-hide">
                    {!showCheckout ? (
                        <>
                            {/* Empty State */}
                            {cartItems?.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full px-12 text-center pb-20">
                                    <div className="w-24 h-24 bg-cream rounded-full flex items-center justify-center mb-6">
                                        <ShoppingBag size={40} className="text-orange-200" />
                                    </div>
                                    <h3 className="text-xl font-bold text-secondary mb-2">Bag is Empty</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed mb-8">Your next heirloom piece is waiting to be discovered in our workshop.</p>
                                    <button
                                        onClick={handleClose}
                                        className="px-8 py-3 bg-secondary text-white text-xs font-black uppercase tracking-[0.2em] hover:bg-primary transition-all cursor-pointer"
                                    >
                                        Start Exploring
                                    </button>
                                </div>
                            ) : (
                                <div className="divide-y divide-gray-50 px-2">
                                    {cartItems?.map((item) => (
                                        <div key={item.cartKey} className="flex gap-4 p-4 group">
                                            <div className="relative w-24 h-28 bg-cream overflow-hidden shrink-0 border border-gray-50">
                                                <Image
                                                    src={item?.img}
                                                    alt={item?.title}
                                                    fill
                                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                                />
                                            </div>
                                            <div className="flex-1 flex flex-col justify-between py-1">
                                                <div>
                                                    <div className="flex justify-between items-start">
                                                        <h3 className="font-bold text-sm text-secondary leading-snug line-clamp-2 pr-4">{item.title}</h3>
                                                        <button onClick={() => handleRemove(item.cartKey)} className="text-gray-200 hover:text-red-400 transition cursor-pointer">
                                                            <X className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                    {(item.size || item.color) && (
                                                        <div className="flex items-center gap-2 mt-2">
                                                            {item.color && <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 bg-gray-50 px-2 py-0.5">{item.color}</span>}
                                                            {item.size && <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 bg-gray-50 px-2 py-0.5">{item.size}</span>}
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="font-black text-primary text-sm">৳{item?.price}</span>
                                                    <div className="flex items-center border border-gray-100 bg-white">
                                                        <button onClick={() => handleDecrement(item.cartKey)} className="w-8 h-8 flex items-center justify-center text-gray-300 hover:text-primary transition-colors cursor-pointer">
                                                            <Minus className="w-3 h-3" />
                                                        </button>
                                                        <span className="w-8 text-center text-xs font-black text-secondary">{item.quantity}</span>
                                                        <button onClick={() => handleIncrement(item.cartKey)} className="w-8 h-8 flex items-center justify-center text-gray-300 hover:text-primary transition-colors cursor-pointer">
                                                            <Plus className="w-3 h-3" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        /* Checkout Form */
                        <div className="p-8 space-y-6">
                            <div className="mb-8">
                                <h3 className="text-2xl font-bold text-secondary mb-2">
                                    Shipping Details
                                </h3>
                                <p className="text-xs text-gray-400 font-medium">Please provide your precise delivery information.</p>
                            </div>

                            <div className="space-y-5">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                                        <input
                                            type="text"
                                            name="name"
                                            value={shippingForm.name}
                                            onChange={handleFormChange}
                                            placeholder="Your artisan piece recipient"
                                            className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none outline-none focus:ring-1 focus:ring-primary transition-all text-sm font-bold text-secondary placeholder:text-gray-300 placeholder:font-normal"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Mobile Phone</label>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={shippingForm.phone}
                                            onChange={handleFormChange}
                                            placeholder="01XXXXXXXXX"
                                            className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none outline-none focus:ring-1 focus:ring-primary transition-all text-sm font-bold text-secondary placeholder:text-gray-300 placeholder:font-normal"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Email (Optional)</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                                        <input
                                            type="email"
                                            name="email"
                                            value={shippingForm.email}
                                            onChange={handleFormChange}
                                            placeholder="For artisan updates"
                                            className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none outline-none focus:ring-1 focus:ring-primary transition-all text-sm font-bold text-secondary placeholder:text-gray-300 placeholder:font-normal"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Workshop Address</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-4 top-4 text-gray-300" size={16} />
                                        <textarea
                                            name="address"
                                            value={shippingForm.address}
                                            onChange={handleFormChange}
                                            placeholder="Street, House, Area"
                                            rows={2}
                                            className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none outline-none focus:ring-1 focus:ring-primary transition-all text-sm font-bold text-secondary placeholder:text-gray-300 placeholder:font-normal resize-none"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">District</label>
                                        <input
                                            type="text"
                                            name="district"
                                            value={shippingForm.district}
                                            onChange={handleFormChange}
                                            placeholder="e.g. Dhaka"
                                            className="w-full px-4 py-3.5 bg-gray-50 border-none outline-none focus:ring-1 focus:ring-primary transition-all text-sm font-bold text-secondary"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Order Note</label>
                                        <input
                                            type="text"
                                            name="note"
                                            value={shippingForm.note}
                                            onChange={handleFormChange}
                                            placeholder="Specifics"
                                            className="w-full px-4 py-3.5 bg-gray-50 border-none outline-none focus:ring-1 focus:ring-primary transition-all text-sm font-bold text-secondary"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Trust Seal */}
                            <div className="bg-cream p-4 flex items-center gap-4 border border-orange-50">
                                <Truck className="text-primary" size={24} />
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-secondary">Insured Premium Delivery</p>
                                    <p className="text-[10px] text-gray-500 font-medium">Cash on Delivery - inspecting piece upon arrival.</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                {cartItems?.length > 0 && (
                    <div className="shrink-0">
                        <div className="p-6 bg-gray-50/50 space-y-3">
                            {!showCheckout && (
                                <div className="flex justify-between items-center text-gray-500 text-xs font-bold uppercase tracking-widest">
                                    <span>Subtotal</span>
                                    <span>৳{cartTotal.toFixed(0)}</span>
                                </div>
                            )}
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-black text-secondary uppercase tracking-[0.2em]">Total Amount</span>
                                <span className="text-xl font-black text-primary">৳{finalPayable}</span>
                            </div>
                        </div>

                        {!showCheckout ? (
                            <button
                                onClick={handleGoToCheckout}
                                className="w-full bg-secondary hover:bg-primary text-white font-black py-6 px-8 flex items-center justify-between transition-all group cursor-pointer"
                            >
                                <span className="text-xs uppercase tracking-[0.3em]">Initialize Checkout</span>
                                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        ) : (
                            <button
                                onClick={handlePlaceOrder}
                                disabled={isPlacingOrder}
                                className="w-full bg-primary hover:bg-secondary text-white font-black py-6 px-8 flex items-center justify-center gap-4 transition-all disabled:opacity-50 cursor-pointer shadow-[0_-10px_20px_rgba(0,0,0,0.05)]"
                            >
                                <ShieldCheck size={20} />
                                <span className="text-xs uppercase tracking-[0.3em]">
                                    {isPlacingOrder ? "Crafting Order..." : "Finalize & Place Order"}
                                </span>
                            </button>
                        )}
                    </div>
                )}
            </div>
        </>
    );
}
