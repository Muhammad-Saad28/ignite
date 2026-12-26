"use client";

import React, { useState } from "react";
import { X, MessageCircle, ShieldCheck, Info } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice, STORE_CONFIG } from "@/lib/config";

export default function CheckoutModal() {
  const {
    items,
    subtotal,
    deliveryFee,
    total,
    isCheckoutOpen,
    closeCheckout,
  } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [whatsappOpened, setWhatsappOpened] = useState(false);

  if (!isCheckoutOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedCity = city.trim();
    const trimmedAddress = address.trim();

    if (!trimmedName || !trimmedPhone || !trimmedAddress || !trimmedCity) {
      setError("Please fill in all required delivery details.");
      return;
    }

    if (!/^[A-Za-z\s]+$/.test(trimmedName)) {
      setError("Full Name must contain alphabets only.");
      return;
    }

    if (!/^[0-9]{10}$/.test(trimmedPhone)) {
      setError("Phone Number must be exactly 10 digits after +92.");
      return;
    }

    if (!/^[A-Za-z\s]+$/.test(trimmedCity)) {
      setError("City must contain alphabets only.");
      return;
    }

    const productLines = items
      .map(
        (item) =>
          `Product: ${item.product.baseName}\nSize: ${item.product.size}\nQuantity: ${item.quantity}\nPrice: ${formatPrice(
            item.product.price * item.quantity
          )}`
      )
      .join("\n\n");

    const deliveryText =
      deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee);

    const message = `Hello IGNITE! I would like to order:

${productLines}
Delivery: ${deliveryText}
Total: ${formatPrice(total)}

Customer Name: ${name.trim()}
Phone: +92${phone.trim()}
City: ${city.trim()}
Address: ${address.trim()}

Payment: Cash on Delivery.

Please confirm my order.`;

    const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.location.href = url;
    setWhatsappOpened(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="WhatsApp Cash on Delivery Checkout"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#111111]/70 backdrop-blur-xs"
        onClick={closeCheckout}
      />

      {/* Modal */}
      <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#D8C2A5] bg-[#F5EBDD] p-6 text-[#111111] shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#D8C2A5] pb-4">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#F05A28] uppercase">
              Cash on Delivery
            </span>
            <h2 className="font-display mt-1 text-2xl font-extrabold text-[#321B12]">
              Complete Your Order
            </h2>
          </div>
          <button
            onClick={closeCheckout}
            className="rounded-full p-2 text-[#321B12] transition-colors hover:bg-[#D8C2A5]/40"
            aria-label="Close checkout"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Order Summary */}
        <div className="mt-5 rounded-xl border border-[#D8C2A5] bg-white/60 p-4">
          <h3 className="font-display text-xs font-bold tracking-wider text-[#321B12] uppercase">
            Order Summary
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            {items.map(({ product, quantity }) => (
              <li
                key={product.id}
                className="flex items-center justify-between gap-3 text-[#111111]"
              >
                <span>
                  {product.name} ({formatPrice(product.price)} × {quantity})
                </span>
                <span className="shrink-0 font-semibold">
                  {formatPrice(product.price * quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 space-y-1 border-t border-[#D8C2A5]/70 pt-3 text-sm">
            <div className="flex justify-between text-[#321B12]/75">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#321B12]/75">
              <span>Delivery</span>
              <span>{deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}</span>
            </div>
            <div className="flex justify-between pt-1 text-base font-extrabold text-[#321B12]">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="checkout-name"
              className="block text-xs font-bold tracking-wider text-[#321B12] uppercase"
            >
              Full Name *
            </label>
            <input
              id="checkout-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Tariq Mahmood"
              className="mt-1.5 w-full rounded-xl border border-[#D8C2A5] bg-white px-4 py-2.5 text-sm text-[#111111] outline-none transition-colors focus:border-[#F05A28]"
            />
          </div>

          <div>
            <label
              htmlFor="checkout-phone"
              className="block text-xs font-bold tracking-wider text-[#321B12] uppercase"
            >
              Phone Number *
            </label>
            <div className="mt-1.5 flex items-center overflow-hidden rounded-xl border border-[#D8C2A5] bg-white focus-within:border-[#F05A28]">
              <span className="border-r border-[#D8C2A5] bg-[#F5EBDD]/60 px-3.5 py-2.5 text-sm font-bold text-[#321B12] select-none">
                +92
              </span>
              <input
                id="checkout-phone"
                type="tel"
                inputMode="numeric"
                required
                maxLength={10}
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                placeholder="3001234567"
                className="w-full bg-transparent px-3.5 py-2.5 text-sm text-[#111111] outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="checkout-city"
              className="block text-xs font-bold tracking-wider text-[#321B12] uppercase"
            >
              City *
            </label>
            <input
              id="checkout-city"
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Karachi, Lahore, Islamabad"
              className="mt-1.5 w-full rounded-xl border border-[#D8C2A5] bg-white px-4 py-2.5 text-sm text-[#111111] outline-none transition-colors focus:border-[#F05A28]"
            />
          </div>

          <div>
            <label
              htmlFor="checkout-address"
              className="block text-xs font-bold tracking-wider text-[#321B12] uppercase"
            >
              Complete Delivery Address *
            </label>
            <textarea
              id="checkout-address"
              required
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Plot/House no., Street, Sector/Area, Landmark"
              className="mt-1.5 w-full rounded-xl border border-[#D8C2A5] bg-white px-4 py-2.5 text-sm text-[#111111] outline-none transition-colors focus:border-[#F05A28]"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-[#F05A28]/10 px-3 py-2 text-xs font-medium text-[#F05A28]">
              {error}
            </p>
          )}

          {whatsappOpened && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[#321B12]/20 bg-[#D8C2A5]/35 p-3.5 text-xs text-[#321B12]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F05A28]" />
              <p>
                <strong>Almost done:</strong> Please send the prefilled
                message in WhatsApp. Your order is only confirmed once our team
                replies to confirm it.
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={items.length === 0}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F05A28] px-6 py-3.5 text-sm font-bold tracking-wide text-white transition-all hover:bg-[#d94d1e] disabled:opacity-50"
          >
            <MessageCircle className="h-4 w-4" />
            ORDER VIA WHATSAPP (COD)
          </button>

          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#321B12]/70">
            <ShieldCheck className="h-3.5 w-3.5 text-[#321B12]" />
            Pay in cash when your order arrives. Confirmation happens in
            WhatsApp.
          </p>
        </form>
      </div>
    </div>
  );
}
