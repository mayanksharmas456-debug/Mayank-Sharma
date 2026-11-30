import React from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from './Button';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  onCheckout: () => void;
  onBrowseMenu: () => void;
}

export function CartDrawer({ onCheckout, onBrowseMenu }: CartDrawerProps) {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
    subtotal,
    gst,
    deliveryFee,
    totalAmount,
    freeDeliveryThreshold,
  } = useCart();

  if (!isDrawerOpen) return null;

  const remainingForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);
  const progressPct = Math.min(100, (subtotal / freeDeliveryThreshold) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#29221E]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="fixed inset-0" onClick={closeDrawer} />

      <aside className="relative z-10 w-full max-w-md bg-[#FAF7F1] h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#70452F]/12 bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#70452F]" />
            <h2 className="text-lg font-semibold text-[#29221E]">Your Order Bag</h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#29221E]/70 hover:bg-[#F5EBDD] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {items.length > 0 && (
          <div className="px-6 py-3 bg-[#F5EBDD]/65 border-b border-[#70452F]/10">
            <p className="text-xs text-[#29221E]/80 mb-2">
              {remainingForFreeDelivery === 0 ? (
                <span className="font-medium text-[#70452F]">
                  You have unlocked complimentary local delivery!
                </span>
              ) : (
                <>
                  Add <span className="font-semibold tabular-nums">₹{remainingForFreeDelivery}</span> more for complimentary delivery
                </>
              )}
            </p>
            <div className="h-1.5 w-full rounded-full bg-[#70452F]/15 overflow-hidden">
              <div
                className="h-full bg-[#70452F] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#F5EBDD] flex items-center justify-center text-[#70452F] mb-4">
                <ShoppingBag className="w-7 h-7 stroke-[1.5]" />
              </div>
              <h3 className="text-base font-semibold text-[#29221E] mb-1">
                Your bag is currently empty
              </h3>
              <p className="text-sm text-[#29221E]/65 max-w-xs mb-6">
                Explore freshly baked sourdough loaves, flaky butter croissants, and handcrafted coffee.
              </p>
              <Button
                variant="primary"
                onClick={() => {
                  closeDrawer();
                  onBrowseMenu();
                }}
              >
                Explore Menu
              </Button>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-3.5 bg-white p-3.5 rounded-2xl border border-[#70452F]/10"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#F5EBDD] shrink-0">
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-[#29221E] truncate">
                        {product.name}
                      </h4>
                      <p className="text-xs text-[#29221E]/60">
                        ₹{product.price} each
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="text-[#29221E]/40 hover:text-red-700 p-1 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="inline-flex items-center rounded-full border border-[#70452F]/20 bg-[#FAF7F1] p-0.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="w-7 h-7 rounded-full flex items-center justify-center text-[#70452F] hover:bg-[#F5EBDD] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-xs font-semibold tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="w-7 h-7 rounded-full flex items-center justify-center text-[#70452F] hover:bg-[#F5EBDD] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-sm font-semibold text-[#70452F] tabular-nums">
                      ₹{product.price * quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#70452F]/12 bg-white px-6 py-5 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#29221E]/75">
                <span>Subtotal</span>
                <span className="tabular-nums">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-[#29221E]/75">
                <span>Taxes &amp; Packaging (5% GST)</span>
                <span className="tabular-nums">₹{gst}</span>
              </div>
              <div className="flex justify-between text-[#29221E]/75">
                <span>Delivery</span>
                <span className="tabular-nums">
                  {deliveryFee === 0 ? 'Complimentary' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#29221E] pt-2 border-t border-[#70452F]/10">
                <span>Total</span>
                <span className="tabular-nums text-[#70452F]">₹{totalAmount}</span>
              </div>
            </div>

            <Button
              variant="primary"
              fullWidth
              size="lg"
              onClick={() => {
                closeDrawer();
                onCheckout();
              }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </aside>
    </div>
  );
}
