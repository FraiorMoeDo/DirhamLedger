import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "DirhamLedger - Blockchain-Powered Personal Finance for Morocco",
  description: "The most secure and intuitive personal finance platform for Moroccan Dirhams. Built with blockchain technology for complete transparency and security.",
  keywords: ["personal finance", "moroccan dirham", "blockchain", "financial management", "morocco", "mad", "د.م"],
  authors: [{ name: "DirhamLedger Team" }],
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#f97316",
  openGraph: {
    title: "DirhamLedger - Master Your Dirham Journey",
    description: "Blockchain-secured personal finance ledger designed specifically for Moroccan Dirhams",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "DirhamLedger - Master Your Dirham Journey",
    description: "Blockchain-secured personal finance ledger designed specifically for Moroccan Dirhams",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-screen text-white`}>
        <div className="min-h-screen flex flex-col relative overflow-hidden">
          {/* Background gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-pink-500/5 to-orange-500/10"></div>

          {/* Navigation */}
          <Navigation />

          {/* Main content */}
          <main className="flex-1 relative z-10">
            {children}
          </main>

          {/* Footer */}
          <Footer />
        </div>
      </body>
    </html>
  );
}
