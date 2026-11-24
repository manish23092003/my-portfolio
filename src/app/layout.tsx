import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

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
  title: "Manish — Software Engineer & Full Stack Developer",
  description:
    "Building thoughtful digital products and scalable web applications. Focused on architectural simplicity, micro-typography, and high-throughput systems.",
  keywords: [
    "Software Engineer",
    "Full Stack Developer",
    "Manish",
    "React",
    "Node.js",
    "Java",
    "Distributed Systems",
    "Portfolio",
  ],
  authors: [{ name: "Manish" }],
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
