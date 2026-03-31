import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { StoreProvider } from "@/lib/store";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "PalmX: Buy Bitcoin & Crypto — Fast, Secure, Low Fees",
  description:
    "Faster, better, stronger than your average crypto exchange. Get started with PalmX today and benefit from low fees and top-notch security.",
  icons: { icon: "/seo/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        <StoreProvider><LanguageProvider>{children}</LanguageProvider></StoreProvider>
      </body>
    </html>
  );
}
