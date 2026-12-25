"use client";

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const SAMPLE_REVIEWS = [
  {
    name: "Tariq M. (Sample)",
    role: "Interior Contractor — Karachi",
    rating: 5,
    quote:
      "Placeholder review: Clear ordering process and straightforward application instructions for our timber paneling project.",
  },
  {
    name: "Sana A. (Sample)",
    role: "Homeowner — Lahore",
    rating: 5,
    quote:
      "Placeholder review: Ordered via WhatsApp Cash on Delivery. Helpful customer support and prompt delivery.",
  },
  {
    name: "Kamran R. (Sample)",
    role: "Woodwork Studio — Islamabad",
    rating: 5,
    quote:
      "Placeholder review: Easy to coordinate quantities for our workshop's wooden door and furniture projects.",
  },
];

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? SAMPLE_REVIEWS.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === SAMPLE_REVIEWS.length - 1 ? 0 : i + 1));

  return (
    <section className="bg-[#F5EBDD] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.18em] text-[#F05A28] uppercase">
              Testimonials
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#321B12] sm:text-4xl">
              Customer Reviews
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full border border-[#321B12]/20 bg-[#D8C2A5]/40 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#321B12]/75 uppercase">
              Sample Placeholders
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                className="rounded-full border border-[#D8C2A5] bg-white p-2 text-[#321B12] transition-colors hover:border-[#F05A28] hover:text-[#F05A28]"
                aria-label="Previous review"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={next}
                className="rounded-full border border-[#D8C2A5] bg-white p-2 text-[#321B12] transition-colors hover:border-[#F05A28] hover:text-[#F05A28]"
                aria-label="Next review"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SAMPLE_REVIEWS.map((review, idx) => (
            <article
              key={review.name}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                idx === activeIndex
                  ? "border-[#F05A28] bg-white shadow-md"
                  : "border-[#D8C2A5] bg-white/60"
              }`}
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#F05A28]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#111111]/90">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-[#D8C2A5]/70 pt-4">
                <p className="font-display text-sm font-bold text-[#321B12]">
                  {review.name}
                </p>
                <p className="text-xs text-[#321B12]/65">{review.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
