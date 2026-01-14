'use client';

import "./globals.css";
import Navbar from "@/components/Navbar";
import { CartProvider } from "@/context/CardContext";

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
