import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import React from "react";
import { LocaleProvider } from "@/lib/locale-context";
import "leaflet/dist/leaflet.css";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ui-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Visit Bantul | Wonderful Bantul Tourism Portal",
  description:
    "Portal destinasi wisata Kabupaten Bantul bergaya Wonderful Indonesia: Pantai Parangtritis, Gumuk Pasir, Hutan Pinus Mangunan, Gerabah Kasongan, Imogiri, dan Sate Klathak.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${lora.variable} ${plusJakarta.variable}`}>
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
