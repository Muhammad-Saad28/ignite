export const STORE_CONFIG = {
  brandName: "IGNITE",
  tagline: "PROTECT WHAT MATTERS.",
  currency: "Rs.",
  freeDeliveryThreshold: 5000,
  deliveryFee: 250,
  whatsappNumber: "923499395728", // Official IGNITE WhatsApp Business number (+92 349 9395728)
  contactEmail: "hello@igniteprotection.com",
  contactPhone: "+92 349 9395728",
  contactLocation: "Karachi, Pakistan",
  instagramUrl: "https://instagram.com",
  tiktokUrl: "https://tiktok.com",
  facebookUrl: "https://facebook.com",
};

export interface Product {
  id: string;
  name: string;
  baseName: string;
  size: string;
  volume: string;
  category: string;
  price: number;
  coverage: string;
  applicationMethod: string;
  suitableSurfaces: string;
  image: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "ignite-wood-fire-retardant-5-liter",
    name: "IGNITE 5 Liter",
    baseName: "IGNITE Wood Fire Retardant",
    size: "5 Liter",
    volume: "5 Liter",
    category: "Wood Fire Protection Treatment",
    price: 7490, // Configurable placeholder price
    coverage: "[Verified Coverage]",
    applicationMethod: "[Verified Method]",
    suitableSurfaces: "[Verified Surfaces]",
    image: "/images/ignite/ignite-5-liter.png",
    description:
      "Large 5-liter industrial plastic container designed for architectural timber, doors, panels, and commercial wood-protection projects.",
  },
  {
    id: "ignite-wood-fire-retardant-3-liter",
    name: "IGNITE 3 Liter",
    baseName: "IGNITE Wood Fire Retardant",
    size: "3 Liter",
    volume: "3 Liter",
    category: "Wood Fire Protection Treatment",
    price: 4990, // Configurable placeholder price
    coverage: "[Verified Coverage]",
    applicationMethod: "[Verified Method]",
    suitableSurfaces: "[Verified Surfaces]",
    image: "/images/ignite/ignite-3-liter.jpg",
    description:
      "Medium 3-liter ergonomic container suited for mid-sized timber installations, wooden ceilings, and residential interior woodwork.",
  },
  {
    id: "ignite-wood-fire-retardant-1-liter",
    name: "IGNITE 1 Liter",
    baseName: "IGNITE Wood Fire Retardant",
    size: "1 Liter",
    volume: "1 Liter",
    category: "Wood Fire Protection Treatment",
    price: 2490, // Configurable placeholder price
    coverage: "[Verified Coverage]",
    applicationMethod: "[Verified Method]",
    suitableSurfaces: "[Verified Surfaces]",
    image: "/images/ignite/ignite-1-liter.jpg",
    description:
      "Compact 1-liter container ideal for wooden furniture, doors, touch-ups, and targeted timber surface treatment.",
  },
];

export function formatPrice(amount: number): string {
  return `${STORE_CONFIG.currency} ${amount.toLocaleString()}`;
}
