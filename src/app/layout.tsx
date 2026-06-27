import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import PageTransitions from "@/components/layout/PageTransitions";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Cyber Portfolio | Software Engineer",
  description: "A professional portfolio showcasing engineering and design projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-cyber-black min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-grow pt-20">
          <PageTransitions>
            {children}
          </PageTransitions>
        </main>
        <Footer />
      </body>
    </html>
  );
}
