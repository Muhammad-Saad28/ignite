"use client";

import React from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice, STORE_CONFIG } from "@/lib/config";

export default function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    deliveryFee,
    total,
    isCartOpen,
    closeCart,
    openCheckout,
    updateQuantity,
    removeItem,
  } = useCart();

  if (!isCartOpen) return null;

  const remainingForFreeDelivery = Math.max(
    0,
    STORE_CONFIG.freeDeliveryThreshold - subtotal
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#111111]/60 backdrop-blur-xs transition-opacity"
        onClick={closeCart}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F5EBDD] text-[#111111] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#D8C2A5] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#321B12]" />
            <h2 className="font-display text-lg font-bold tracking-tight text-[#321B12]">
              YOUR CART ({totalItems})
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="rounded-full p-2 text-[#321B12] transition-colors hover:bg-[#D8C2A5]/40"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {items.length > 0 && (
          <div className="border-b border-[#D8C2A5]/70 bg-[#D8C2A5]/30 px-6 py-3 text-xs font-medium text-[#321B12]">
            {remainingForFreeDelivery === 0 ? (
              <span>You&apos;ve unlocked FREE delivery!</span>
            ) : (
              <span>
                Add{" "}
                <strong className="text-[#F05A28]">
                  {formatPrice(remainingForFreeDelivery)}
                </strong>{" "}
                more for FREE delivery.
              </span>
            )}
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#D8C2A5]/40 text-[#321B12]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="font-display text-lg font-bold text-[#321B12]">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-[#321B12]/70">
                Add IGNITE Wood Fire Retardant to your cart to protect your wooden surfaces.
              </p>
              <a
                href="#shop"
                onClick={closeCart}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F05A28] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Shop Now
              </a>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-4 rounded-xl border border-[#D8C2A5] bg-white/60 p-3.5"
                >
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F5EBDD]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-sm font-bold text-[#111111]">
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#321B12]/70">
                          {product.volume}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(product.id)}
                        className="p-1 text-[#321B12]/50 transition-colors hover:text-[#F05A28]"
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#D8C2A5] bg-[#F5EBDD]">
                        <button
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          className="p-1.5 text-[#321B12] transition-colors hover:text-[#F05A28]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[28px] text-center text-xs font-bold text-[#111111]">
                          {quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          className="p-1.5 text-[#321B12] transition-colors hover:text-[#F05A28]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-[#321B12]">
                        {formatPrice(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && (
          <div className="border-t border-[#D8C2A5] bg-[#F5EBDD] px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#321B12]/80">
                <span>Subtotal</span>
                <span className="font-medium text-[#111111]">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#321B12]/80">
                <span>Delivery</span>
                <span className="font-medium text-[#111111]">
                  {deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#D8C2A5] pt-2 text-base font-bold text-[#321B12]">
                <span>Total (COD)</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <button
              onClick={openCheckout}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#F05A28] px-6 py-3.5 text-sm font-bold tracking-wide text-white transition-all hover:bg-[#d94d1e] active:scale-[0.99]"
            >
              PROCEED TO WHATSAPP CHECKOUT
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
