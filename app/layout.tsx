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
  title: "Alat Olahraga Surabaya",
  description: "Toko alat fitness & olahraga terlengkap di Surabaya — treadmill, dumbbells, exercise bikes, dan aksesoris gym.",
  keywords: [
    "alat olahraga",
    "fitness",
    "treadmill",
    "dumbbells",
    "exercise bike",
    "surabaya",
    "gym equipment",
  ],
  openGraph: {
    title: "Alat Olahraga Surabaya",
    description:
      "Toko alat fitness & olahraga terlengkap di Surabaya — treadmill, dumbbells, exercise bikes, dan aksesoris gym.",
    siteName: "Alat Olahraga Surabaya",
    type: "website",
    images: ["/products/alatolahraga.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alat Olahraga Surabaya",
    description: "Toko alat fitness & olahraga terlengkap di Surabaya.",
    images: ["/products/alatolahraga.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
