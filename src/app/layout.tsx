import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "IGNITE | Wood Fire Protection & Fire-Retardant Treatment",
  description:
    "Protect what matters. Discover IGNITE Wood Fire Retardant, a dedicated wood fire-protection treatment designed to help reduce ignition and flame spread when applied as directed.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  keywords: [
    "IGNITE",
    "wood fire retardant",
    "wood fire protection",
    "timber fire treatment",
    "fire retardant coating",
  ],
  openGraph: {
    title: "IGNITE | Protect What Matters",
    description:
      "Dedicated wood fire-retardant treatment designed to help reduce ignition and flame spread when applied according to specified instructions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body suppressHydrationWarning className="antialiased selection:bg-[#F05A28] selection:text-white">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
