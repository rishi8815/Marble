import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Skyline Global Ventures | Premium Katni Marble Exporter",
  description:
    "Discover premium Katni marble direct from our mines. Beige, Pink, Brown, and Wonder Katni varieties. Mine ownership, in-house production, and direct export worldwide.",
  keywords: [
    "Katni marble",
    "premium marble",
    "marble exporter",
    "Beige Katni",
    "Pink Katni",
    "Brown Katni",
    "Katni Wonder",
    "natural stone",
    "marble supplier India",
    "Skyline Global Ventures",
  ],
  openGraph: {
    title: "Skyline Global Ventures | Premium Katni Marble",
    description:
      "Exceptional natural stone directly from our own mines and factory in India.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
