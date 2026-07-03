import { Inter, Playfair_Display, Dancing_Script, Lora } from "next/font/google";
import "./globals.scss";
import Script from "next/script";
import { CartProvider } from "@/components/CartProvider";
import CartDrawer from "@/components/CartDrawer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
});

export const metadata = {
  title: "La Pasha Lounge | Mediterranean & Persian Cuisine | Hookah Lounge",
  description: "Experience the best Mediterranean and Persian cuisine in Texas. Visit La Pasha Lounge in Houston or Dallas for exquisite dining and premium hookah.",
  keywords: ["Mediterranean restaurant", "Persian food", "Hookah lounge", "Texas", "Houston", "Dallas", "La Pasha"],
  openGraph: {
    title: "La Pasha Lounge & Grill",
    description: "Premium Mediterranean dining and hookah experience.",
    url: "https://lapashalounge.com",
    siteName: "La Pasha Lounge",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "La Pasha Lounge & Grill",
    "image": "https://lapashalounge.com/logo.png",
    "servesCuisine": ["Mediterranean", "Persian", "Middle Eastern"],
    "address": [
      {
        "@type": "PostalAddress",
        "streetAddress": "2475 S Kirkwood Rd",
        "addressLocality": "Houston",
        "addressRegion": "TX",
        "postalCode": "77077",
        "addressCountry": "US"
      },
      {
        "@type": "PostalAddress",
        "streetAddress": "3855 Belt Line Rd",
        "addressLocality": "Addison",
        "addressRegion": "TX",
        "postalCode": "75001",
        "addressCountry": "US"
      }
    ]
  };

  return (
    <html lang="en">
      <head>
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} ${dancingScript.variable} ${lora.variable} text-light bg-dark`}>
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
