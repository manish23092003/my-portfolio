import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { siteConfig } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: [
    "Manish Soni",
    "Software Engineer",
    "Java Backend Developer",
    "Full Stack Developer",
    "React",
    "Node.js",
    "Java",
    "REST APIs",
    "SMVIT",
    "Portfolio",
  ],
  authors: [{ name: siteConfig.name }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} h-full antialiased selection:bg-[#eeeeef] selection:text-[#000000]`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#FAFAFA] text-[#1a1c1d]">
        {children}
      </body>
    </html>
  );
}
