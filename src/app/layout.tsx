import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sintu Kumar — Portfolio | Software & Web Developer",
  description:
    "Portfolio of Sintu Kumar — Software Developer, Web Developer, and B.Tech CSE Undergraduate at Government Engineering College, Kishanganj.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Caveat:wght@500;600&family=JetBrains+Mono:wght@400;500;600&family=Playfair+Display:wght@700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#F3EFE6] text-[#1A1918] font-sans antialiased selection:bg-[#8B121C] selection:text-[#FAF8F3]">
        {children}
      </body>
    </html>
  );
}
