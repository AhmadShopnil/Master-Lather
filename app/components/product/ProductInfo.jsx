'use client';

import { CheckCircle, ShoppingBag, Plus, Minus, Heart, Share2 } from 'lucide-react';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { addItem } from '@/lib/redux/features/cart/cartSlice';
import { toggleWishlist, selectIsInWishlist } from '@/lib/redux/features/wishlist/wishlistSlice';
import { showNotification } from '@/lib/redux/features/ui/uiSlice';

export default function ProductInfo({ productDetails, variations = [], selectedVariation, selectedVariationIndex, onVariationChange }) {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const dispatch = useAppDispatch();
  const isInWishlist = useAppSelector(selectIsInWishlist(productDetails?.id));

  // Use selected variation data (falls back to first variation if no selection system)
  const variantInfo = selectedVariation || productDetails?.packages?.variations?.[0];
  let sale_price = variantInfo?.sale_price;
  const display_price = variantInfo?.display_price;
  const stock_quantity = variantInfo?.stock_quantity;
  const stock_status = variantInfo?.stock_status;
  const gallery_images = variantInfo?.gallery_images;
  const featured_image = variantInfo?.featured_image?.file_url || gallery_images?.[0]?.file_url;
  const sku = variantInfo?.sku;

  const sale = Number(sale_price);
  const mrp = Number(display_price);
  const hasValidPrices = !isNaN(sale) && !isNaN(mrp);
  const showDiscount = hasValidPrices && mrp > sale;
  const discountPercent = showDiscount ? Math.round(((mrp - sale) / mrp) * 100) : 0;

  if (productDetails?.offer_details) {
    if (productDetails?.offer_details?.discount_type === 'flat') {
      const discount = productDetails?.offer_details?.discount_value;
      sale_price = sale_price - discount;
    } else {
      const discount_percentage = Number(productDetails?.offer_details?.discount_value);
      const discount = (sale_price * discount_percentage) / 100;
      sale_price = sale_price - discount;
    }
  }

  const attributes = variantInfo?.attributes || [];

  // Group variations by attribute type for swatch display
  const getAttributeGroups = () => {
    if (!variations.length) return [];

    const groups = {};
    variations.forEach((variation, index) => {
      variation.attributes?.forEach(attr => {
        if (!groups[attr.attribute_name]) {
          groups[attr.attribute_name] = [];
        }
        // Avoid duplicate values
        const exists = groups[attr.attribute_name].find(item => item.value_id === attr.value_id);
        if (!exists) {
          groups[attr.attribute_name].push({
            ...attr,
            variationIndex: index,
          });
        }
      });
    });

    return Object.entries(groups).map(([name, values]) => ({ name, values }));
  };

  const attributeGroups = getAttributeGroups();

  // Check which variation index matches a given attribute value
  const getVariationIndexForValue = (attributeName, valueId) => {
    return variations.findIndex(v =>
      v.attributes?.some(a => a.attribute_name === attributeName && a.value_id === valueId)
    );
  };

  // Check if a particular attribute value is currently selected
  const isValueSelected = (attributeName, valueId) => {
    return selectedVariation?.attributes?.some(
      a => a.attribute_name === attributeName && a.value_id === valueId
    );
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist({
      id: productDetails?.id,
      title: productDetails?.name,
      price: parseFloat(sale_price),
      img: featured_image,
    }));

    dispatch(showNotification({
      message: `${productDetails?.name} ${isInWishlist ? 'removed from' : 'added to'} wishlist!`,
      type: 'success'
    }));
  };

  const handleAddToCart = () => {
    const selectedAttrs = variantInfo?.attributes || [];
    const colorAttr = selectedAttrs.find(a => a.attribute_name === 'Color');
    const sizeAttr = selectedAttrs.find(a => a.attribute_name === 'Size');

    dispatch(addItem({
      id: productDetails?.id,
      variationId: variantInfo?.id,
      title: productDetails?.name,
      price: parseFloat(sale_price),
      img: featured_image,
      quantity: quantity,
      slug: productDetails?.slug || '',
      sku: sku || '',
      size: sizeAttr?.value || '',
      color: colorAttr?.value || '',
    }));

    dispatch(showNotification({
      message: `${productDetails?.name} added to bag!`,
      type: 'success'
    }));
  };

  const increment = () => setQuantity(q => q + 1);
  const decrement = () => setQuantity(q => Math.max(1, q - 1));

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white p-6 md:p-8 border border-gray-100 shadow-sm">
        <h1 className="text-2xl md:text-3xl font-bold text-secondary mb-3">
          {productDetails?.name}
        </h1>

        {productDetails?.sub_title && (
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">{productDetails?.sub_title}</p>
        )}

        <div className="flex items-baseline gap-4 mb-6 pb-6 border-b border-gray-50 font-sans">
          <span className="text-3xl md:text-4xl font-black text-primary">
            ৳{Math.round(sale_price)}
          </span>
          {showDiscount && (
            <span className="text-lg text-gray-300 line-through font-medium">
              ৳{display_price}
            </span>
          )}
          {showDiscount && discountPercent > 0 && (
            <span className="bg-primary text-white text-[10px] font-black px-2 py-0.5 uppercase tracking-tighter">
              SAVE {discountPercent}%
            </span>
          )}
        </div>

        {/* Variation Selectors (Color Swatches, etc.) */}
        {attributeGroups.length > 0 && (
          <div className="mb-8 space-y-5">
            {attributeGroups.map((group) => (
              <div key={group.name}>
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-3 block">
                  {group.name}:{' '}
                  <span className="text-secondary">
                    {selectedVariation?.attributes?.find(a => a.attribute_name === group.name)?.value || ''}
                  </span>
                </label>

                <div className="flex flex-wrap gap-3">
                  {group.values.map((val) => {
                    const variationIdx = getVariationIndexForValue(group.name, val.value_id);
                    const isSelected = isValueSelected(group.name, val.value_id);
                    const variation = variations[variationIdx];
                    const isOutOfStock = variation && !variation.is_in_stock;

                    // If the attribute has a color_code, render color swatch
                    if (val.color_code) {
                      return (
                        <button
                          key={val.value_id}
                          onClick={() => onVariationChange?.(variationIdx)}
                          disabled={isOutOfStock}
                          title={`${val.value}${isOutOfStock ? ' (Out of Stock)' : ''}`}
                          className={`
                            relative w-10 h-10 rounded-full transition-all duration-200 cursor-pointer
                            ${isSelected
                              ? 'ring-2 ring-[var(--ml-orange)] ring-offset-2 scale-110'
                              : 'ring-1 ring-gray-200 hover:ring-gray-400 hover:scale-105'
                            }
                            ${isOutOfStock ? 'opacity-40 cursor-not-allowed' : ''}
                          `}
                          style={{ backgroundColor: val.color_code }}
                        >
                          {isSelected && (
                            <span className="absolute inset-0 flex items-center justify-center">
                              <CheckCircle size={16} className="text-white drop-shadow-md" />
                            </span>
                          )}
                          {isOutOfStock && (
                            <span className="absolute inset-0 flex items-center justify-center">
                              <div className="w-full h-[2px] bg-gray-500 rotate-45 absolute" />
                            </span>
                          )}
                        </button>
                      );
                    }

                    // Text-based variant selector (e.g., Size)
                    return (
                      <button
                        key={val.value_id}
                        onClick={() => onVariationChange?.(variationIdx)}
                        disabled={isOutOfStock}
                        className={`
                          px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 border cursor-pointer
                          ${isSelected
                            ? 'bg-secondary text-white border-secondary shadow-md'
                            : 'bg-white text-gray-600 border-gray-200 hover:border-secondary hover:text-secondary'
                          }
                          ${isOutOfStock ? 'opacity-40 cursor-not-allowed line-through' : ''}
                        `}
                      >
                        {val.value}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3 mb-8">
          {stock_status === 'in_stock' || stock_quantity > 0 ? (
            <div className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full">
              <CheckCircle size={14} />
              <span>{stock_quantity > 0 ? `${stock_quantity} Ready to Ship` : 'In Stock'}</span>
            </div>
          ) : (
            <span className="text-xs font-bold text-red-500 bg-red-50 px-3 py-1 uppercase tracking-wider rounded-full">Unavailable</span>
          )}
          {sku && (
            <span className="text-[10px] font-bold text-gray-300 uppercase tracking-wider">
              SKU: {sku}
            </span>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex items-center border border-gray-200 bg-white">
            <button
              onClick={decrement}
              className="w-12 h-12 flex items-center justify-center text-gray-400 hover:text-primary transition-colors cursor-pointer"
            >
              <Minus size={14} />
            </button>
            <div className="w-12 h-12 flex items-center justify-center text-sm font-black text-secondary border-x border-gray-100">
              {quantity}
            </div>
            <button
              onClick={increment}
              className="w-12 h-12 flex items-center justify-center text-gray-400 hover:text-primary transition-colors cursor-pointer"
            >
              <Plus size={14} />
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            className="flex-1 bg-secondary text-white h-12 flex items-center justify-center gap-3 font-black text-xs uppercase tracking-[0.2em] hover:bg-primary transition-all cursor-pointer"
          >
            <ShoppingBag size={18} />
            Add To Bag
          </button>

          <button
            onClick={handleToggleWishlist}
            className={`w-12 h-12 border flex items-center justify-center transition-all cursor-pointer ${isInWishlist ? 'border-red-100 bg-red-50 text-red-500' : 'border-gray-100 text-gray-300 hover:text-red-500 hover:border-red-100'}`}
          >
            <Heart size={20} className={isInWishlist ? 'fill-current' : ''} />
          </button>
        </div>

        {/* <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-gray-300 pt-6 border-t border-gray-50">
          <span>Spread the Craft:</span>
          <button className="hover:text-primary transition-colors cursor-pointer">
            <Share2 size={16} />
          </button>
        </div> */}
      </div>

      <div className="bg-white border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-50">
          <button
            onClick={() => setActiveTab('description')}
            className={`flex-1 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all cursor-pointer ${activeTab === 'description' ? 'bg-cream text-secondary border-b-2 border-primary' : 'text-gray-400 hover:bg-gray-50'}`}
          >
            Story & Care
          </button>
          <button
            onClick={() => setActiveTab('details')}
            className={`flex-1 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all cursor-pointer ${activeTab === 'details' ? 'bg-cream text-secondary border-b-2 border-primary' : 'text-gray-400 hover:bg-gray-50'}`}
          >
            Technical Details
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'description' ? (
            <div className="prose prose-sm max-w-none text-gray-600 leading-[1.8] font-medium">
              {productDetails?.description ? (
                <div dangerouslySetInnerHTML={{ __html: productDetails?.description }} />
              ) : (
                <p className="text-gray-400 italic">No artisan notes available for this piece.</p>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {attributes?.length > 0 ? (
                attributes.map((attr, idx) => (
                  <div key={idx} className="flex justify-between items-center py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 px-2 transition-colors">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{attr?.attribute_name || attr?.name}</span>
                    <span className="text-xs font-bold text-secondary">{attr?.value}</span>
                  </div>
                ))
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-50">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400"> SKU</span>
                    <span className="text-xs font-bold text-[var(--ml-brown-dark)]">{productDetails?.id}</span>
                  </div>
                  {productDetails?.categories?.length > 0 && (
                    <div className="flex justify-between items-center py-3 border-b border-gray-50">
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Collections</span>
                      <span className="text-xs font-bold text-[var(--ml-brown-dark)]">
                        {productDetails.categories.map(c => c.name).join(', ')}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
