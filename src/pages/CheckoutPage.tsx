import React, { useState } from 'react';
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CreditCard,
  MapPin,
  Smartphone,
  Store,
  Truck,
} from 'lucide-react';
import { CAFE_CONTACT } from '../data/bakeryData';
import { submitOrder } from '../lib/api';
import { useCart } from '../context/CartContext';
import { Button } from '../components/Button';
import { InputField, TextareaField } from '../components/InputField';
import { SafeImage } from '../components/SafeImage';

interface CheckoutPageProps {
  onBackToOrder: () => void;
  onBackHome: () => void;
}

export function CheckoutPage({
  onBackToOrder,
  onBackHome,
}: CheckoutPageProps) {
  const {
    items,
    subtotal,
    gst,
    deliveryFee,
    clearCart,
    lastOrder,
    setLastOrder,
  } = useCart();

  const [fulfilment, setFulfilment] = useState<'delivery' | 'takeaway'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderError, setOrderError] = useState('');
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    pincode: '',
    notes: '',
  });

  const effectiveDeliveryFee = fulfilment === 'takeaway' ? 0 : deliveryFee;
  const effectiveTotal = subtotal + gst + effectiveDeliveryFee;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setIsSubmitting(true);
    setOrderError('');

    try {
      const { receipt } = await submitOrder({
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
        pincode: form.pincode.trim(),
        notes: form.notes.trim(),
        fulfilment,
        paymentMethod,
        items,
      });
      setLastOrder(receipt);
      clearCart();
    } catch (err) {
      setOrderError(
        err instanceof Error ? err.message : 'Unable to place your order right now.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (lastOrder && items.length === 0) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="bg-white rounded-3xl border border-[#70452F]/12 p-8 sm:p-12 shadow-sm">
          <div className="text-center space-y-3 pb-8 border-b border-[#70452F]/10">
            <div className="w-16 h-16 rounded-full bg-[#F5EBDD] text-[#70452F] flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold">
              Order Confirmed · {lastOrder.orderId}
            </p>
            <h1 className="text-3xl font-semibold text-[#29221E]">
              Thank you, {lastOrder.customerName}!
            </h1>
            <p className="text-sm text-[#29221E]/75 max-w-md mx-auto">
              Our bakers and baristas have started preparing your order. Estimated{' '}
              {lastOrder.fulfilmentType === 'delivery' ? 'delivery' : 'counter pickup'}:{' '}
              <strong className="text-[#70452F]">{lastOrder.estimatedTime}</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-[#70452F]/10 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A66B43] mb-1">
                {lastOrder.fulfilmentType === 'delivery'
                  ? 'Delivery Address'
                  : 'Pickup Counter'}
              </p>
              <p className="text-[#29221E]">{lastOrder.address}</p>
              <p className="text-xs text-[#29221E]/65 mt-1">
                {lastOrder.phone} · {lastOrder.email}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A66B43] mb-1">
                Payment Method
              </p>
              <p className="text-[#29221E]">
                {lastOrder.paymentMethod === 'upi'
                  ? 'UPI Instant Pay'
                  : lastOrder.paymentMethod === 'card'
                  ? 'Credit / Debit Card'
                  : 'Cash on Delivery'}
              </p>
              <p className="text-xs text-[#29221E]/65 mt-1">
                Placed at {lastOrder.placedAt}
              </p>
            </div>
          </div>

          <div className="py-6 space-y-3">
            <h2 className="text-sm font-semibold text-[#29221E]">
              Receipt Summary
            </h2>
            {lastOrder.items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex justify-between text-sm text-[#29221E]/80"
              >
                <span>
                  {quantity} × {product.name}
                </span>
                <span className="tabular-nums font-medium">
                  ₹{product.price * quantity}
                </span>
              </div>
            ))}
            <div className="pt-3 border-t border-[#70452F]/10 space-y-1 text-sm">
              <div className="flex justify-between text-[#29221E]/65">
                <span>Subtotal</span>
                <span className="tabular-nums">₹{lastOrder.subtotal}</span>
              </div>
              <div className="flex justify-between text-[#29221E]/65">
                <span>GST (5%)</span>
                <span className="tabular-nums">₹{lastOrder.gst}</span>
              </div>
              <div className="flex justify-between text-[#29221E]/65">
                <span>Delivery</span>
                <span className="tabular-nums">
                  {lastOrder.deliveryFee === 0 ? 'Free' : `₹${lastOrder.deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#70452F] pt-2">
                <span>Total</span>
                <span className="tabular-nums">₹{lastOrder.total}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <Button variant="primary" onClick={onBackHome}>
              Return to Home
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setLastOrder(null);
                onBackToOrder();
              }}
            >
              Order More Treats
            </Button>
          </div>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-3xl font-semibold text-[#29221E]">
          Your bag is empty
        </h1>
        <p className="text-sm text-[#29221E]/70">
          Add freshly baked breads, pastries, or coffee before checking out.
        </p>
        <Button variant="primary" onClick={onBackToOrder}>
          Browse Order Online Menu
        </Button>
      </section>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <button
        type="button"
        onClick={onBackToOrder}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#70452F] hover:underline mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Order Online</span>
      </button>

      <h1 className="text-3xl sm:text-4xl font-semibold text-[#29221E] mb-8">
        Checkout &amp; Delivery Details
      </h1>

      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left: Delivery & Payment Details */}
        <div className="lg:col-span-7 space-y-6">
          {/* Fulfilment Mode */}
          <div className="bg-white rounded-3xl border border-[#70452F]/10 p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-[#29221E] mb-4">
              1. Fulfilment Option
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFulfilment('delivery')}
                className={`flex items-start gap-3 p-4 rounded-2xl border text-left transition-colors cursor-pointer ${
                  fulfilment === 'delivery'
                    ? 'border-[#70452F] bg-[#F5EBDD]/60'
                    : 'border-[#70452F]/15 hover:bg-[#FAF7F1]'
                }`}
              >
                <Truck className="w-5 h-5 text-[#70452F] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#29221E]">
                    Home Delivery
                  </p>
                  <p className="text-xs text-[#29221E]/65 mt-0.5">
                    Delivered warm in 30–40 mins
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setFulfilment('takeaway')}
                className={`flex items-start gap-3 p-4 rounded-2xl border text-left transition-colors cursor-pointer ${
                  fulfilment === 'takeaway'
                    ? 'border-[#70452F] bg-[#F5EBDD]/60'
                    : 'border-[#70452F]/15 hover:bg-[#FAF7F1]'
                }`}
              >
                <Store className="w-5 h-5 text-[#70452F] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#29221E]">
                    Café Takeaway Pickup
                  </p>
                  <p className="text-xs text-[#29221E]/65 mt-0.5">
                    Ready in 15 mins · No delivery fee
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Customer Information */}
          <div className="bg-white rounded-3xl border border-[#70452F]/10 p-6 sm:p-8 space-y-5">
            <h2 className="text-lg font-semibold text-[#29221E]">
              2. Customer Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="Full Name"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Vikramaditya Rao"
              />
              <InputField
                label="Mobile Number"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98200 12345"
              />
            </div>

            <InputField
              label="Email Address"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="vikram@example.com"
            />

            {fulfilment === 'delivery' ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <InputField
                    label="Street Address &amp; Apartment"
                    required
                    value={form.address}
                    onChange={(e) =>
                      setForm({ ...form, address: e.target.value })
                    }
                    placeholder="Flat 402, Pali Hill Residences, Bandra West"
                  />
                </div>
                <InputField
                  label="PIN Code"
                  required
                  value={form.pincode}
                  onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                  placeholder="400050"
                />
              </div>
            ) : (
              <div className="flex items-start gap-3 rounded-2xl bg-[#F5EBDD]/65 p-4 text-xs text-[#29221E]/80">
                <MapPin className="w-4 h-4 text-[#70452F] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#29221E]">
                    Pickup from Tosty Bakery Counter
                  </p>
                  <p>
                    {CAFE_CONTACT.addressLine1}, {CAFE_CONTACT.addressLine2}
                  </p>
                </div>
              </div>
            )}

            <TextareaField
              label="Kitchen or Delivery Notes (Optional)"
              rows={2}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="E.g. Slice the sourdough loaf, oat milk flat white, ring bell once..."
            />
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-3xl border border-[#70452F]/10 p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-semibold text-[#29221E]">
              3. Payment Method
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {[
                {
                  id: 'upi' as const,
                  title: 'UPI / QR',
                  desc: 'GPay, PhonePe, Paytm',
                  icon: Smartphone,
                },
                {
                  id: 'card' as const,
                  title: 'Debit / Credit Card',
                  desc: 'Visa, Mastercard, RuPay',
                  icon: CreditCard,
                },
                {
                  id: 'cod' as const,
                  title: 'Cash on Delivery',
                  desc: 'Pay at doorstep / counter',
                  icon: Banknote,
                },
              ].map((method) => {
                const Icon = method.icon;
                const active = paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={`flex flex-col gap-1.5 p-4 rounded-2xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#70452F] bg-[#F5EBDD]/60'
                        : 'border-[#70452F]/15 hover:bg-[#FAF7F1]'
                    }`}
                  >
                    <Icon className="w-5 h-5 text-[#70452F]" />
                    <span className="text-sm font-semibold text-[#29221E]">
                      {method.title}
                    </span>
                    <span className="text-xs text-[#29221E]/65">
                      {method.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Order Total Card */}
        <aside className="lg:col-span-5 bg-white rounded-3xl border border-[#70452F]/12 p-6 sm:p-8 lg:sticky lg:top-36 shadow-sm space-y-5">
          <h2 className="text-lg font-semibold text-[#29221E] pb-3 border-b border-[#70452F]/10">
            Your Order Items
          </h2>

          <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F5EBDD] shrink-0">
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#29221E] truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#29221E]/60 tabular-nums">
                      Qty: {quantity} × ₹{product.price}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-[#29221E] tabular-nums shrink-0">
                  ₹{product.price * quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-4 border-t border-[#70452F]/12 text-sm">
            <div className="flex justify-between text-[#29221E]/75">
              <span>Item Subtotal</span>
              <span className="tabular-nums">₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-[#29221E]/75">
              <span>GST &amp; Eco Packaging (5%)</span>
              <span className="tabular-nums">₹{gst}</span>
            </div>
            <div className="flex justify-between text-[#29221E]/75">
              <span>
                {fulfilment === 'takeaway' ? 'Pickup Fee' : 'Delivery Fee'}
              </span>
              <span className="tabular-nums">
                {effectiveDeliveryFee === 0 ? 'Free' : `₹${effectiveDeliveryFee}`}
              </span>
            </div>
            <div className="flex justify-between text-lg font-semibold text-[#29221E] pt-3 border-t border-[#70452F]/10">
              <span>Total Amount</span>
              <span className="tabular-nums text-[#70452F]">
                ₹{effectiveTotal}
              </span>
            </div>
          </div>

          {orderError && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
              {orderError}
            </p>
          )}

          <Button
            type="submit"
            variant="primary"
            fullWidth
            size="lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Confirming Order...' : `Place Order · ₹${effectiveTotal}`}
          </Button>

          <p className="text-xs text-center text-[#29221E]/55">
            Freshly packed in breathable Kraft boxes · Secure order confirmation
          </p>
        </aside>
      </form>
    </div>
  );
}
