"use client";

import React, { useState } from "react";
import { Minus, Plus, ShoppingBag, Zap, Bell, CheckCircle2, Lock } from "lucide-react";
import { PRODUCTS, Product, formatPrice } from "@/lib/config";
import { useCart } from "@/context/CartContext";

function ProductCard({ product }: { product: Product }) {
  const { addItem, openCart, openCheckout } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addItem(product, quantity);
    openCart();
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    openCheckout();
  };

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D8C2A5] bg-white/75 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div>
        <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden bg-[#F5EBDD] p-6">
          <span className="absolute top-4 left-4 z-10 rounded-full bg-[#321B12] px-3.5 py-1 text-xs font-bold tracking-wider text-[#F5EBDD] uppercase">
            {product.size}
          </span>
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain drop-shadow-[0_18px_24px_rgba(50,27,18,0.28)] transition-transform duration-500 hover:scale-[1.04]"
          />
        </div>

        <div className="p-6">
          <span className="text-[11px] font-bold tracking-[0.16em] text-[#F05A28] uppercase">
            {product.category}
          </span>
          <h3 className="font-display mt-1 text-2xl font-extrabold text-[#321B12]">
            {product.name}
          </h3>
          <p className="mt-1 text-xs font-medium text-[#321B12]/70">
            Volume: {product.volume}
          </p>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="font-display text-2xl font-extrabold text-[#111111]">
              {formatPrice(product.price)}
            </span>
            <span className="text-[11px] font-semibold text-[#321B12]/65 uppercase">
              COD Available
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#321B12]/80">
            {product.description}
          </p>
        </div>
      </div>

      <div className="border-t border-[#D8C2A5]/70 bg-[#F5EBDD]/50 p-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-bold tracking-wider text-[#321B12] uppercase">
            Quantity
          </span>
          <div className="inline-flex items-center rounded-full border border-[#D8C2A5] bg-white px-1.5 py-0.5">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="rounded-full p-1.5 text-[#321B12] transition-colors hover:bg-[#F5EBDD]"
              aria-label={`Decrease quantity for ${product.name}`}
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[28px] text-center text-sm font-bold text-[#111111]">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="rounded-full p-1.5 text-[#321B12] transition-colors hover:bg-[#F5EBDD]"
              aria-label={`Increase quantity for ${product.name}`}
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            onClick={handleAddToCart}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-[#321B12] bg-transparent px-4 py-3 text-xs font-bold tracking-wider text-[#321B12] transition-all hover:bg-[#321B12] hover:text-[#F5EBDD]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            ADD TO CART
          </button>

          <button
            onClick={handleBuyNow}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F05A28] px-4 py-3 text-xs font-bold tracking-wider text-white transition-all hover:bg-[#d94d1e]"
          >
            <Zap className="h-3.5 w-3.5" />
            BUY NOW
          </button>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedProduct() {
  const [activeCategory, setActiveCategory] = useState<"all" | "wood" | "steel">("all");
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notifySubmitted, setNotifySubmitted] = useState(false);

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyEmail.trim()) return;
    setNotifySubmitted(true);
    setNotifyEmail("");
  };

  return (
    <section id="product" className="bg-[#F5EBDD] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Header & Selector */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#D8C2A5] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.18em] text-[#F05A28] uppercase">
              Product Categories
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#321B12] sm:text-4xl">
              Specialized Fire-Protection Solutions
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap gap-2"
            role="tablist"
            aria-label="Product categories"
          >
            <button
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={`rounded-full px-5 py-2 text-xs font-bold tracking-wider uppercase transition-all ${
                activeCategory === "all"
                  ? "bg-[#321B12] text-[#F5EBDD]"
                  : "border border-[#D8C2A5] bg-white/70 text-[#321B12] hover:border-[#321B12]"
              }`}
            >
              All Categories
            </button>
            <button
              role="tab"
              aria-selected={activeCategory === "wood"}
              onClick={() => setActiveCategory("wood")}
              className={`rounded-full px-5 py-2 text-xs font-bold tracking-wider uppercase transition-all ${
                activeCategory === "wood"
                  ? "bg-[#F05A28] text-white"
                  : "border border-[#D8C2A5] bg-white/70 text-[#321B12] hover:border-[#F05A28]"
              }`}
            >
              Wood Protection
            </button>
            <button
              role="tab"
              aria-selected={activeCategory === "steel"}
              onClick={() => setActiveCategory("steel")}
              className={`rounded-full px-5 py-2 text-xs font-bold tracking-wider uppercase transition-all ${
                activeCategory === "steel"
                  ? "bg-[#111111] text-[#F5EBDD]"
                  : "border border-[#D8C2A5] bg-white/70 text-[#321B12] hover:border-[#111111]"
              }`}
            >
              Steel Protection
            </button>
          </div>
        </div>

        {/* CATEGORY 1: WOOD PROTECTION — AVAILABLE NOW */}
        {(activeCategory === "all" || activeCategory === "wood") && (
          <div id="wood-protection" className="mt-12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-[#F05A28] px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                    Available Now
                  </span>
                  <span className="text-xs font-bold tracking-widest text-[#321B12]/70 uppercase">
                    Category 01
                  </span>
                </div>
                <h3 className="font-display mt-2 text-2xl font-extrabold text-[#321B12] sm:text-3xl">
                  WOOD PROTECTION — IGNITE Wood Fire Retardant
                </h3>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}

        {/* CATEGORY 2: STEEL PROTECTION — COMING SOON */}
        {(activeCategory === "all" || activeCategory === "steel") && (
          <div id="steel-protection" className="mt-16">
            <div className="overflow-hidden rounded-3xl border border-[#321B12]/20 bg-[#111111] text-[#F5EBDD] shadow-xl">
              <div className="grid items-center lg:grid-cols-12">
                {/* Steel Image with Transparent Cutout */}
                <div className="relative flex min-h-[340px] w-full items-center justify-center overflow-hidden bg-[#1A0D08] p-8 lg:col-span-6 lg:min-h-[420px]">
                  <img
                    src="/images/ignite/Ignite Steel Fire Retardant Jerry Can.png"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover opacity-35"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute h-64 w-64 rounded-full bg-[#F05A28]/25 blur-3xl"
                  />
                  <img
                    src="/images/ignite/Ignite Steel Fire Retardant Jerry Can.png"
                    alt="IGNITE Steel Fire Retardant container"
                    className="relative z-10 max-h-[320px] w-auto object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.65)]"
                  />
                  <span className="absolute top-4 left-4 z-20 rounded-full bg-[#F05A28] px-3.5 py-1 text-xs font-bold tracking-wider text-white uppercase">
                    Coming Soon
                  </span>
                </div>

                {/* Steel Info */}
                <div className="p-8 sm:p-10 lg:col-span-6">
                  <span className="text-xs font-bold tracking-[0.18em] text-[#F05A28] uppercase">
                    Category 02 • Steel Protection
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-extrabold tracking-tight text-[#F5EBDD] sm:text-3xl">
                    IGNITE STEEL FIRE RETARDANT
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#D8C2A5]">
                    Advanced fire protection for steel. Coming soon.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#D8C2A5]/75">
                    Dedicated steel fire-protection coating designed for
                    structural steel beams, columns, and industrial steel
                    environments.
                  </p>

                  <div className="mt-6">
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-[#D8C2A5]/30 bg-[#321B12]/70 px-6 py-3 text-xs font-bold tracking-wider text-[#D8C2A5] uppercase opacity-80"
                    >
                      <Lock className="h-3.5 w-3.5 text-[#F05A28]" />
                      COMING SOON
                    </button>
                  </div>

                  {/* Notification Signup Form */}
                  <div className="mt-8 border-t border-[#D8C2A5]/15 pt-6">
                    <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#F5EBDD] uppercase">
                      <Bell className="h-3.5 w-3.5 text-[#F05A28]" />
                      Get Notified When Steel Protection Launches
                    </p>
                    {notifySubmitted ? (
                      <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#F05A28]/40 bg-[#321B12]/50 px-4 py-3 text-xs font-medium text-[#F5EBDD]">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F05A28]" />
                        <span>
                          Thank you! We&apos;ll notify you when IGNITE Steel
                          Fire Retardant becomes available.
                        </span>
                      </div>
                    ) : (
                      <form
                        onSubmit={handleNotifySubmit}
                        className="mt-3 flex flex-col gap-2.5 sm:flex-row"
                      >
                        <label htmlFor="steel-notify-email" className="sr-only">
                          Email address for Steel Fire Retardant launch
                        </label>
                        <input
                          id="steel-notify-email"
                          type="email"
                          required
                          value={notifyEmail}
                          onChange={(e) => setNotifyEmail(e.target.value)}
                          placeholder="Enter your email address"
                          className="flex-1 rounded-full border border-[#D8C2A5]/30 bg-[#1E100A] px-4 py-2.5 text-sm text-[#F5EBDD] placeholder-[#D8C2A5]/50 outline-none focus:border-[#F05A28]"
                        />
                        <button
                          type="submit"
                          className="rounded-full bg-[#F05A28] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#d94d1e]"
                        >
                          Notify Me
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
