import React from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#20100A] text-[#F5EBDD]"
    >
      {/* Architectural Timber Backdrop */}
      <img
        src="/images/ignite/ignite-about.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A0D08]/95 via-[#24130C]/90 to-[#321B12]/75" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D8C2A5]/30 bg-[#111111]/60 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-[#D8C2A5] uppercase">
            <ShieldCheck className="h-3.5 w-3.5 text-[#F05A28]" />
            Wood Fire Protection Treatment
          </div>

          <h1 className="font-display mt-5 text-3xl leading-[1.08] font-extrabold tracking-tight text-[#F5EBDD] sm:mt-6 sm:text-5xl lg:text-6xl">
            WOOD DESERVES MORE THAN JUST{" "}
            <span className="text-[#F05A28]">PROTECTION.</span>
          </h1>

          <p className="mt-4 font-display text-lg font-semibold text-[#F5EBDD]/90">
            Give your wooden surfaces an added layer of fire protection with
            IGNITE.
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#D8C2A5]">
            Discover a dedicated wood fire-retardant treatment designed to help
            reduce ignition and flame spread when applied according to its
            specified instructions.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#product"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F05A28] px-7 py-3.5 text-sm font-bold tracking-wider text-white transition-all hover:bg-[#d94d1e] hover:shadow-lg active:scale-[0.98] sm:w-auto"
            >
              EXPLORE PRODUCT
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D8C2A5]/50 bg-[#111111]/30 px-7 py-3.5 text-sm font-bold tracking-wider text-[#F5EBDD] transition-all hover:border-[#F5EBDD] hover:bg-[#F5EBDD]/10 sm:w-auto"
            >
              HOW IT WORKS
            </a>
          </div>
        </div>

        {/* Right Product Cutout with Subtle Orange Ambient Lighting & Contact Shadow */}
        <div className="relative flex items-center justify-center lg:col-span-6">
          <div
            aria-hidden="true"
            className="absolute h-72 w-72 rounded-full bg-[#F05A28]/25 blur-3xl sm:h-96 sm:w-96"
          />
          <div className="relative flex flex-col items-center">
            <img
              src="/images/ignite/hero.png"
              alt="IGNITE Wood Fire Retardant 5 Liter container"
              className="relative z-10 max-h-[420px] w-auto object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.65)] sm:max-h-[480px]"
            />
            <div
              aria-hidden="true"
              className="-mt-4 h-6 w-56 rounded-full bg-black/60 blur-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
