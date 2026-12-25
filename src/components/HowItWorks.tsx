import React from "react";
import { Layers, Paintbrush, ShieldCheck } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "PREPARE",
    icon: Layers,
    description:
      "Prepare the wooden surface according to the product instructions.",
  },
  {
    step: "02",
    title: "APPLY",
    icon: Paintbrush,
    description:
      "Apply IGNITE using the specified application method and quantity.",
  },
  {
    step: "03",
    title: "PROTECT",
    icon: ShieldCheck,
    description:
      "Allow the treatment to dry or cure as directed before use.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-[#321B12] py-16 text-[#F5EBDD] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold tracking-[0.18em] text-[#F05A28] uppercase">
            Application Process
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#F5EBDD] sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#D8C2A5] sm:text-base">
            Three clear steps to treat wooden surfaces according to product
            specifications.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-2xl border border-[#D8C2A5]/20 bg-[#111111]/45 p-8 transition-colors hover:border-[#F05A28]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-extrabold text-[#F05A28]">
                    {item.step}
                  </span>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#321B12] text-[#D8C2A5]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="font-display mt-5 text-xl font-bold text-[#F5EBDD]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D8C2A5]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
