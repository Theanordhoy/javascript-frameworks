import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "E&T Online Shop",
  description:
    "E&T Online Shop is a online shop  where you can browse and search for products, view product details, add and remove items from cart, checkout-flow and a contact form",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <CartProvider>
        <body className="min-h-screen flex flex-col bg-linear-to-b from-stone-200 via-slate-100 to-blue-50 bg-fixed">
          <Header />
          <main className="mx-auto w-full max-w-7xl px-4 py-8 min-h-screen">
            {children}
          </main>
          <footer className="border-t border-gray-200 p-4 text-center">
            <p>&copy; E&T Online shop</p>
          </footer>
        </body>
      </CartProvider>
    </html>
  );
}
