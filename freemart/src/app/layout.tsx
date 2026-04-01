import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SpotlightProvider } from "@/components/SpotlightProvider";
import { DynamicIsland } from "@/components/DynamicIsland";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FREEMART — The Freelance Command Center",
  description:
    "A streamlined freelance marketplace engineered for speed, affordability, and precision. Find verified talent, manage projects, and collaborate — all in one premium interface.",
  keywords: [
    "freelance",
    "marketplace",
    "hire freelancers",
    "remote work",
    "project management",
  ],
  openGraph: {
    title: "FREEMART — The Freelance Command Center",
    description:
      "Find verified talent and manage projects with unrivaled speed and precision.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative">
        <SpotlightProvider />
        <DynamicIsland />
        {children}
      </body>
    </html>
  );
}
