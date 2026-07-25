import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "./providers";
import { LayoutShell } from "@/components/layout/LayoutShell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Afya Pharmacy Kenya | Your Trusted Online Pharmacy",
  description:
    "Quality medicines delivered to your doorstep across all 47 counties in Kenya. Shop prescription drugs, vitamins, supplements, and personal care products online.",
  keywords: [
    "pharmacy Kenya",
    "online pharmacy",
    "buy medicine online Kenya",
    "Afya Pharmacy",
    "M-Pesa pharmacy",
    "delivery pharmacy Nairobi",
    "prescription drugs Kenya",
    "vitamins Kenya",
  ],
  authors: [{ name: "Afya Pharmacy Kenya" }],
  icons: {
    icon: "/afya-logo.png",
  },
  openGraph: {
    title: "Afya Pharmacy Kenya - Your Trusted Online Pharmacy",
    description:
      "Quality medicines delivered to your doorstep across all 47 counties in Kenya.",
    type: "website",
    siteName: "Afya Pharmacy Kenya",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Providers>
          <LayoutShell>{children}</LayoutShell>
          <Toaster position="top-right" richColors closeButton />
        </Providers>
      </body>
    </html>
  );
}
