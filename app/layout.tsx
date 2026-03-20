import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { business } from "@/lib/site-data";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: business.shortName,
    template: `%s | ${business.shortName}`,
  },
  description: business.description,
  keywords: [
    "Agege laundry",
    "dry cleaning Agege Lagos",
    "laundry service Ijaiye Road",
    "pressing and ironing Agege",
    "dry cleaner near Ogba Ifako",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NG" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-background text-foreground antialiased">
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </div>
      </body>
    </html>
  );
}
