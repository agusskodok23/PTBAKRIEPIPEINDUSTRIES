import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PT Bakrie Pipe Industries - Solusi Pipa Industri Terpercaya",
  description: "Produsen pipa industri terkemuka di Indonesia dengan standar kualitas internasional. Pipa baja karbon, stainless steel, dan seamless untuk berbagai aplikasi industri.",
  keywords: ["PT Bakrie Pipe Industries", "pipa industri", "pipa baja", "pipa seamless", "pipa stainless steel", "manufacturer Indonesia", "industrial pipes"],
  authors: [{ name: "PT Bakrie Pipe Industries" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "PT Bakrie Pipe Industries - Solusi Pipa Industri Terpercaya",
    description: "Produsen pipa industri terkemuka di Indonesia dengan standar kualitas internasional",
    url: "https://bakriepipe.com",
    siteName: "PT Bakrie Pipe Industries",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PT Bakrie Pipe Industries",
    description: "Produsen pipa industri terkemuka di Indonesia dengan standar kualitas internasional",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta name="facebook-domain-verification" content="byatatktgxpnze4l7vnhhz8dny3l3i" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
