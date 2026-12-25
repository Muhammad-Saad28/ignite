"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    question: "What is IGNITE Wood Fire Retardant?",
    answer:
      "IGNITE Wood Fire Retardant is a wood fire-protection treatment designed to help reduce ignition and flame spread on wooden surfaces when applied according to its specified instructions.",
  },
  {
    question: "How does a wood fire-retardant treatment work?",
    answer:
      "When applied as directed, a wood fire-retardant treatment forms a protective layer on or within the timber surface to help slow down ignition and flame spread. Refer to the official product documentation for technical details.",
  },
  {
    question: "How do I apply the product?",
    answer:
      "[Editable Placeholder: Specify verified surface preparation, application method (brush, roller, or sprayer), number of coats, and drying/curing time from the official product datasheet.]",
  },
  {
    question: "Which types of wood can be treated?",
    answer:
      "[Editable Placeholder: List verified timber and wood-based surfaces confirmed in the official product specifications.]",
  },
  {
    question: "Is the product suitable for indoor and outdoor use?",
    answer:
      "[Editable Placeholder: Confirm whether the treatment is rated for interior use only or both interior and exterior exposure per product documentation.]",
  },
  {
    question: "Does it change the natural appearance of wood?",
    answer:
      "[Editable Placeholder: State whether the formula dries clear or alters sheen/color based on verified testing on sample wood.]",
  },
  {
    question: "How much area does one container cover?",
    answer:
      "[Editable Placeholder: Insert verified coverage rate (e.g., sq. ft. or sq. m. per container) from the official product label.]",
  },
  {
    question: "How can I order?",
    answer:
      "Select your desired quantity in the Product section, click Add to Cart or Buy Now, fill in your delivery details, and tap 'Order via WhatsApp (COD)'. Send the prefilled message in WhatsApp and our team will confirm your order.",
  },
  {
    question: "Do you offer Cash on Delivery?",
    answer:
      "Yes, we offer Cash on Delivery (COD). You pay in cash upon delivery once your order has been confirmed by our team via WhatsApp.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#D8C2A5]/25 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold tracking-[0.18em] text-[#F05A28] uppercase">
            Questions
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#321B12] sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[#D8C2A5] bg-[#F5EBDD] transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-bold text-[#321B12]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#F05A28] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#D8C2A5]/60 px-6 py-4 text-sm leading-relaxed text-[#321B12]/85">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
