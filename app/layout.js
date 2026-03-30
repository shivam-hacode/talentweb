import "./globals.css";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300","400","500","600","700", "800"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background text-white antialiased`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <CookieBanner />
        <Footer />
      </body>
    </html>
  );
}
