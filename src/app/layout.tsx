import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Real Estate Marketing Kit",
  description: "AI-powered marketing tools for real estate professionals",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
  <AppProviders>
    <nav className="bg-orange-500 text-white p-4">
      <div className="max-w-6xl mx-auto flex gap-6">
        <a href="/">Home</a>
        <a href="/listings/new">New Listing</a>
        <a href="/listings">Listings</a>
      </div>
    </nav>

    {children}
  </AppProviders>
</body>
    </html>
  );
}
