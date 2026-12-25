import React from "react";
import { DoorOpen, Armchair, LayoutGrid, Home, Building2, Layers, Sparkles } from "lucide-react";

const APPLICATIONS = [
  { icon: DoorOpen, title: "Wooden Doors" },
  { icon: Armchair, title: "Furniture" },
  { icon: LayoutGrid, title: "Timber Panels" },
  { icon: Layers, title: "Wooden Ceilings" },
  { icon: Home, title: "Wooden Walls" },
  { icon: Building2, title: "Timber Structures" },
  { icon: Sparkles, title: "Wooden Interior Elements" },
];

export default function Applications() {
  return (
    <section className="bg-[#F5EBDD] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.18em] text-[#F05A28] uppercase">
              Applications
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#321B12] sm:text-4xl">
              Where IGNITE Is Considered
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#321B12]/80 sm:text-base">
              Common wooden surface categories for fire-retardant planning.
              Always confirm surface suitability against the product&apos;s
              official specifications before application.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {APPLICATIONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3.5 rounded-2xl border border-[#D8C2A5] bg-white/60 p-4 transition-colors hover:border-[#F05A28]/60"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#321B12] text-[#F05A28]">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-display text-sm font-bold text-[#321B12]">
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
