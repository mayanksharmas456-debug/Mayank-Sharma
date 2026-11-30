import React from 'react';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  showQuantityPicker?: boolean;
}

export function ProductCard({
  product,
  showQuantityPicker = false,
}: ProductCardProps) {
  const { addToCart, getItemQuantity, updateQuantity } = useCart();
  const qtyInCart = getItemQuantity(product.id);
  const [pendingQty, setPendingQty] = React.useState(1);

  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-[#70452F]/10 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#70452F]/8">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5EBDD]">
        <SafeImage
          src={product.image}
          alt={product.name}
          fallbackTitle={product.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-[#70452F]/75 mb-1.5">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span>{product.dietary}</span>
          {product.prepNote && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#A66B43] font-medium">{product.prepNote}</span>
            </>
          )}
        </div>

        <div className="flex items-baseline justify-between gap-3 mb-2">
          <h3 className="text-base font-semibold text-[#29221E] leading-snug">
            {product.name}
          </h3>
          <span className="text-base font-semibold text-[#70452F] tabular-nums shrink-0">
            ₹{product.price}
          </span>
        </div>

        <p className="text-sm text-[#29221E]/70 leading-relaxed mb-5 flex-1">
          {product.description}
        </p>

        <div className="pt-3 border-t border-[#70452F]/8 flex items-center justify-between gap-3">
          {qtyInCart > 0 ? (
            <div className="flex items-center justify-between w-full gap-3">
              <span className="text-xs font-medium text-[#70452F]">
                In bag ({qtyInCart})
              </span>
              <div className="inline-flex items-center rounded-full border border-[#70452F]/25 bg-[#FAF7F1] p-0.5">
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, qtyInCart - 1)}
                  aria-label={`Decrease quantity of ${product.name}`}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#70452F] hover:bg-[#F5EBDD] transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-semibold tabular-nums text-[#29221E]">
                  {qtyInCart}
                </span>
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, qtyInCart + 1)}
                  aria-label={`Increase quantity of ${product.name}`}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#70452F] hover:bg-[#F5EBDD] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between w-full gap-2">
              {showQuantityPicker && (
                <div className="inline-flex items-center rounded-full border border-[#70452F]/20 bg-[#FAF7F1] px-1 py-0.5">
                  <button
                    type="button"
                    onClick={() => setPendingQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease selection quantity"
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[#70452F] hover:bg-[#F5EBDD] transition-colors cursor-pointer"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-6 text-center text-xs font-semibold tabular-nums">
                    {pendingQty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPendingQty((q) => q + 1)}
                    aria-label="Increase selection quantity"
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[#70452F] hover:bg-[#F5EBDD] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              )}
              <button
                type="button"
                onClick={() => {
                  addToCart(product, showQuantityPicker ? pendingQty : 1);
                  setPendingQty(1);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#F5EBDD] hover:bg-[#70452F] text-[#29221E] hover:text-[#FAF7F1] px-4 py-2.5 text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
