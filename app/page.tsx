import type { Metadata } from "next";
import Portfolio from "./portfolio";

const title = "Yağmur Erol | Backend Geliştirici ve Uygulama Güvenliği";
const description = "Yazılım mühendisliği öğrencisi Yağmur Erol'un projeleri, staj deneyimleri ve iletişim bilgileri.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/", languages: { tr: "/", en: "/en" } },
  openGraph: { title, description, url: "/", locale: "tr_TR", type: "website", images: [{ url: "/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <Portfolio lang="tr" />;
}
