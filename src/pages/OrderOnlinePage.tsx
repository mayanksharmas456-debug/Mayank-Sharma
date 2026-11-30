import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/bakeryData';
import { MenuCategory } from '../types';
import { useCart } from '../context/CartContext';
import { Button } from '../components/Button';
import { ProductCard } from '../components/ProductCard';

interface OrderOnlinePageProps {
  onProceedToCheckout: () => void;
}

export function OrderOnlinePage({ onProceedToCheckout }: OrderOnlinePageProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All Items');
  const [search, setSearch] = useState('');

  const {
    items,
    updateQuantity,
    removeFromCart,
    subtotal,
    gst,
    deliveryFee,
    totalAmount,
    freeDeliveryThreshold,
  } = useCart();

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const catMatch =
        activeCategory === 'All Items' || item.category === activeCategory;
      const qMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [activeCategory, search]);

  const remainingFree = Math.max(0, freeDeliveryThreshold - subtotal);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F5EBDD] border-b border-[#70452F]/10 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold mb-1.5">
              Fresh Delivery &amp; Express Pickup
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-[#29221E] mb-2">
              Order Online from Tosty
            </h1>
            <p className="text-sm sm:text-base text-[#29221E]/75 max-w-xl">
              Select quantities below and build your box. Delivered warm in 30–40 minutes or ready for express counter pickup in 15 minutes.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#70452F]/60 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Find croissants, coffee..."
              aria-label="Search items to order"
              className="w-full rounded-full bg-[#FAF7F1] border border-[#70452F]/20 pl-10 pr-4 py-2.5 text-sm text-[#29221E] placeholder:text-[#29221E]/45 focus:bg-white focus:border-[#70452F] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Main Split: Products Left + Sticky Order Summary Right */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Category Bar & Product Grid */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {MENU_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#70452F] text-[#FAF7F1]'
                        : 'bg-[#F5EBDD]/75 text-[#29221E]/80 hover:bg-[#F5EBDD]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  showQuantityPicker
                />
              ))}
            </div>
          </div>

          {/* Right: Sticky Order Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-36 bg-white rounded-3xl border border-[#70452F]/12 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-[#70452F]/10 mb-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#70452F]" />
                <h2 className="text-lg font-semibold text-[#29221E]">
                  Order Summary
                </h2>
              </div>
              <span className="text-xs font-medium text-[#70452F] tabular-nums">
                {items.reduce((s, i) => s + i.quantity, 0)} items
              </span>
            </div>

            {items.length === 0 ? (
              <div className="py-10 text-center space-y-3">
                <p className="text-sm font-medium text-[#29221E]">
                  Your order box is empty
                </p>
                <p className="text-xs text-[#29221E]/60 max-w-xs mx-auto">
                  Choose any freshly baked bread, pastry, or coffee on the left to start your order.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {remainingFree > 0 ? (
                  <div className="rounded-2xl bg-[#F5EBDD]/70 px-4 py-2.5 text-xs text-[#29221E]/80">
                    Add <strong className="tabular-nums">₹{remainingFree}</strong> more for free delivery
                  </div>
                ) : (
                  <div className="rounded-2xl bg-[#F5EBDD]/70 px-4 py-2.5 text-xs font-medium text-[#70452F]">
                    Complimentary local delivery unlocked!
                  </div>
                )}

                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {items.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between gap-3 py-2 border-b border-[#70452F]/8 last:border-b-0"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-[#29221E] truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#29221E]/60 tabular-nums">
                          ₹{product.price} × {quantity}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="inline-flex items-center rounded-full border border-[#70452F]/20 bg-[#FAF7F1] p-0.5">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            aria-label={`Decrease ${product.name}`}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-[#70452F] hover:bg-[#F5EBDD] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            aria-label={`Increase ${product.name}`}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-[#70452F] hover:bg-[#F5EBDD] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#29221E]/35 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5 pt-3 border-t border-[#70452F]/12 text-sm">
                  <div className="flex justify-between text-[#29221E]/75">
                    <span>Subtotal</span>
                    <span className="tabular-nums">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[#29221E]/75">
                    <span>GST &amp; Packaging (5%)</span>
                    <span className="tabular-nums">₹{gst}</span>
                  </div>
                  <div className="flex justify-between text-[#29221E]/75">
                    <span>Delivery Fee</span>
                    <span className="tabular-nums">
                      {deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-[#A66B43] font-medium pt-1">
                    <span>Crumb Club Points Earned</span>
                    <span className="tabular-nums">+{Math.floor((subtotal / 100) * 10)} pts</span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-[#29221E] pt-2 border-t border-[#70452F]/10">
                    <span>Total Payable</span>
                    <span className="tabular-nums text-[#70452F]">
                      ₹{totalAmount}
                    </span>
                  </div>
                </div>

                <Button
                  variant="primary"
                  fullWidth
                  size="lg"
                  onClick={onProceedToCheckout}
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
