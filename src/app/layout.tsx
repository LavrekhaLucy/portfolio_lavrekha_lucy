import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import React from "react";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin", "cyrillic"],
// });
//
// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin", "cyrillic"],
// });

export const metadata: Metadata = {
  title: "Liudmyla Lavrekha | Full-Stack Developer",
  description: "Junior Full-Stack Developer specializing in building scalable REST APIs and modular web applications using NestJS, React, and TypeScript.",
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <html lang="uk" className="h-full">
      {/* w-full та min-h-screen гарантують розтягнення на весь екран без зсувів */}
      <body className="w-full min-h-screen flex flex-col m-0 p-0 overflow-x-hidden antialiased">
      {children}
      </body>
      </html>
  );
}