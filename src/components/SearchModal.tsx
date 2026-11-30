import React, { useMemo, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { MENU_ITEMS } from '../data/bakeryData';
import { useCart } from '../context/CartContext';
import { SafeImage } from './SafeImage';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewMenuSearch: (query: string) => void;
}

export function SearchModal({
  isOpen,
  onClose,
  onViewMenuSearch,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const { addToCart } = useCart();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MENU_ITEMS.slice(0, 6);
    return MENU_ITEMS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#29221E]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Search Bakery Menu"
    >
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl bg-[#FAF7F1] rounded-3xl shadow-2xl border border-[#70452F]/15 overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 bg-white border-b border-[#70452F]/12">
          <Search className="w-5 h-5 text-[#70452F] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search croissants, sourdough, cold brew, cakes..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#29221E] placeholder:text-[#29221E]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#29221E]/70 hover:bg-[#F5EBDD] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5 space-y-2.5">
          <div className="flex items-center justify-between px-1 pb-1">
            <span className="text-xs font-medium text-[#70452F]/80">
              {query.trim() ? `${matches.length} matching treats` : 'Popular at Tosty'}
            </span>
            <button
              type="button"
              onClick={() => {
                onViewMenuSearch(query);
                onClose();
              }}
              className="text-xs font-medium text-[#70452F] hover:underline cursor-pointer"
            >
              View all in Menu →
            </button>
          </div>

          {matches.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#29221E]/65">
              No bakes or beverages matched “{query}”. Try searching “croissant”, “latte”, or “cake”.
            </div>
          ) : (
            matches.slice(0, 8).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-[#70452F]/10"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#F5EBDD] shrink-0">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#A66B43]">{item.category}</p>
                    <h4 className="text-sm font-semibold text-[#29221E] truncate">
                      {item.name}
                    </h4>
                    <p className="text-xs font-semibold text-[#70452F] tabular-nums">
                      ₹{item.price}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(item, 1)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EBDD] hover:bg-[#70452F] text-[#29221E] hover:text-[#FAF7F1] px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
