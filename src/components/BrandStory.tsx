import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function BrandStory() {
  return (
    <section id="about" className="bg-[#D8C2A5]/30 py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Editorial Image */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-[#D8C2A5] shadow-md">
            <img
              src="/images/ignite/ignite-about.webp"
              alt="Architectural wooden beams in a sunlit wood-treatment studio"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>

        {/* Story Copy */}
        <div className="lg:col-span-6">
          <span className="text-xs font-bold tracking-[0.18em] text-[#F05A28] uppercase">
            About Us
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#321B12] sm:text-4xl lg:text-5xl">
            BUILT AROUND PROTECTION. INSPIRED BY STRENGTH.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#321B12]/85">
            IGNITE is focused on helping homeowners, builders, and property
            managers take a more proactive approach to wood fire safety. Timber
            brings warmth and character to every space, and deserves thoughtful
            protection.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#321B12]/85">
            We believe fire-protection planning should be clear, accessible, and
            grounded in verified product instructions, helping you protect what
            matters most.
          </p>

          <div className="mt-8">
            <a
              href="#product"
              className="inline-flex items-center gap-2 rounded-full bg-[#321B12] px-7 py-3.5 text-sm font-bold tracking-wider text-[#F5EBDD] transition-all hover:bg-[#F05A28] hover:text-white"
            >
              EXPLORE THE PRODUCT
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
