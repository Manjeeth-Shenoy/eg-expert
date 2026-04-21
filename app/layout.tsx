import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EG Expert",
  description: "AI assistant for EG verticals",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} style={{ height: "100%" }}>
      <body style={{ display: "flex", height: "100vh", overflow: "hidden", background: "var(--bs-surface-container)", margin: 0, fontFamily: "var(--font-geist-sans), sans-serif" }}>
        <Sidebar />
        <main style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
