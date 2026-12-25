import React from "react";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { STORE_CONFIG } from "@/lib/config";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#111111] text-[#F5EBDD]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display text-2xl font-extrabold tracking-tight text-[#F5EBDD]"
            >
              <img
                src="/logo.png"
                alt="IGNITE official logo"
                className="h-10 w-10 rounded-full object-cover"
              />
              <span>IGNITE</span>
            </a>
            <p className="mt-3 font-display text-xs font-bold tracking-[0.2em] text-[#F05A28] uppercase">
              {STORE_CONFIG.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#D8C2A5]">
              Dedicated wood fire-retardant treatment designed to help protect
              wooden surfaces when applied according to specified instructions.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.18em] text-[#F05A28] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8C2A5]">
              <li>
                <a href="#home" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#product"
                  className="transition-colors hover:text-white"
                >
                  Product
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="transition-colors hover:text-white"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-white">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-bold tracking-[0.18em] text-[#F05A28] uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D8C2A5]">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#F05A28]" />
                <span>{STORE_CONFIG.contactEmail}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#F05A28]" />
                <span>{STORE_CONFIG.contactPhone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 text-[#F05A28]" />
                <a
                  href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp Support
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#F05A28]" />
                <span>{STORE_CONFIG.contactLocation}</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-4 text-xs font-semibold tracking-wider uppercase">
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D8C2A5] transition-colors hover:text-[#F05A28]"
              >
                Instagram
              </a>
              <a
                href={STORE_CONFIG.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D8C2A5] transition-colors hover:text-[#F05A28]"
              >
                TikTok
              </a>
              <a
                href={STORE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D8C2A5] transition-colors hover:text-[#F05A28]"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#D8C2A5]/15 pt-8 text-xs text-[#D8C2A5]/70 sm:flex-row">
          <p>© {new Date().getFullYear()} IGNITE. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#faq" className="transition-colors hover:text-[#F5EBDD]">
              Privacy Policy
            </a>
            <a href="#faq" className="transition-colors hover:text-[#F5EBDD]">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
