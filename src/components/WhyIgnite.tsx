import React from "react";
import { Shield, Paintbrush, Sparkles, CheckCircle2 } from "lucide-react";

const FEATURES = [
  {
    icon: Shield,
    title: "Wood Protection",
    description:
      "A treatment developed for wood fire-protection applications.",
  },
  {
    icon: Paintbrush,
    title: "Easy Application",
    description:
      "Follow the product's specified application instructions.",
  },
  {
    icon: Sparkles,
    title: "Preserve Natural Beauty",
    description:
      "Designed to complement wooden surfaces. Verify finish compatibility per product specifications.",
  },
  {
    icon: CheckCircle2,
    title: "Safety-Conscious Choice",
    description:
      "Help customers make informed decisions about wood fire protection.",
  },
];

export default function WhyIgnite() {
  return (
    <section className="bg-[#D8C2A5]/35 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold tracking-[0.18em] text-[#F05A28] uppercase">
            Why Choose IGNITE?
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#321B12] sm:text-4xl">
            Proactive protection for the timber that surrounds you.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-[#D8C2A5] bg-[#F5EBDD] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#321B12]/40 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#321B12] text-[#F05A28] transition-colors group-hover:bg-[#F05A28] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-5 text-lg font-bold text-[#321B12]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#321B12]/80">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
