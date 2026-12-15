import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alfaruqrama.github.io"),
  title: "Rama Al Faruq M, A.Md. Kes. — Portofolio",
  description:
    "Portofolio Rama Al Faruq M — Ahli Teknologi Laboratorium Medis di RS Petrokimia Gresik. Inovator digital di bidang laboratorium klinik.",
  keywords: [
    "ATLM",
    "Laboratorium Medis",
    "RS Petrokimia Gresik",
    "SCANDALS",
    "Inovasi Laboratorium",
    "Rama Al Faruq",
  ],
  authors: [{ name: "Rama Al Faruq M" }],
  openGraph: {
    title: "Rama Al Faruq M, A.Md. Kes. — Portofolio",
    description:
      "Ahli Teknologi Laboratorium Medis & Inovator Digital di RS Petrokimia Gresik.",
    url: "https://alfaruqrama.github.io",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
