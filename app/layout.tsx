import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ProVision | Stanley Black & Decker Support",
  description: "AI-powered product and service support across the Stanley Black & Decker family of brands.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
