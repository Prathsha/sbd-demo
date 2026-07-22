import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Support Demo | Stanley Black & Decker",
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
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <div id="root" suppressHydrationWarning />
        {children}
      </body>
    </html>
  );
}
