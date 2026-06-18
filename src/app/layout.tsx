import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Visage Salon | Premium Unisex Salon in Kyanja, Uganda",
  description: "Unisex salon in Kyanja offering expert hair styling, nail care, and massage therapies. Your transformation starts here. Book via WhatsApp.",
  keywords: ["salon", "hair stylist", "manicure", "pedicure", "massage", "Kyanja", "Kampala", "Uganda"],
  openGraph: {
    title: "Visage Salon | Premium Beauty in Kyanja",
    description: "Expert hair styling, nail care, and massage therapies in one seamless experience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">{children}</body>
    </html>
  );
}