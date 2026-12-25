"use client";

import React, { useState } from "react";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Product", href: "#product" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { totalItems, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim Announcement Bar */}
      <div className="bg-[#111111] px-4 py-2 text-center text-[11px] font-semibold tracking-[0.14em] text-[#F5EBDD] uppercase sm:text-xs">
        PROTECT YOUR WOOD.{" "}
        <span className="text-[#F05A28]">PRIORITIZE SAFETY.</span>
      </div>

      {/* Main Sticky Navigation */}
      <nav
        aria-label="Primary Navigation"
        className="border-b border-[#D8C2A5]/70 bg-[#F5EBDD]/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Brand Wordmark */}
          <a
            href="#home"
            className="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-[#321B12]"
          >
            <img
              src="/logo.png"
              alt="IGNITE official logo"
              className="h-9 w-9 rounded-full object-cover"
            />
            <span>IGNITE</span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-semibold tracking-wide text-[#321B12] transition-colors hover:text-[#F05A28]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={openCart}
              className="relative inline-flex items-center gap-2 rounded-full border border-[#321B12]/20 bg-[#321B12] px-4 py-2 text-xs font-bold tracking-wider text-[#F5EBDD] transition-all hover:border-[#F05A28] hover:bg-[#F05A28]"
              aria-label={`Open cart with ${totalItems} items`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">CART</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#F05A28] px-1.5 text-[11px] font-extrabold text-white">
                {totalItems}
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="rounded-lg p-2 text-[#321B12] transition-colors hover:bg-[#D8C2A5]/40 md:hidden"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-[#D8C2A5] bg-[#F5EBDD] px-4 py-4 md:hidden">
            <ul className="flex flex-col space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#321B12] transition-colors hover:bg-[#D8C2A5]/40 hover:text-[#F05A28]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
