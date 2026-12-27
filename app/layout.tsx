import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://yagmurerol-portfolio.vercel.app"),
  title: "Yağmur Erol | Backend Geliştirici & Uygulama Güvenliği",
  description:
    "Yazılım mühendisliği öğrencisi Yağmur Erol'un projeleri, staj deneyimleri ve iletişim bilgileri.",
  openGraph: {
    title: "Yağmur Erol | Backend Geliştirici & Uygulama Güvenliği",
    description: "Projelerim, staj deneyimlerim ve iletişim bilgilerim.",
    url: "/",
    locale: "tr_TR",
    type: "website",
    images: ["/profile.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
