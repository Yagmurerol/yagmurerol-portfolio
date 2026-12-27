import type { Metadata } from "next";
import Portfolio from "../portfolio";

const title = "Yağmur Erol | Backend Developer and Application Security";
const description = "Projects, internships and contact details of Yağmur Erol, a software engineering student focused on backend and application security.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/en", languages: { tr: "/", en: "/en" } },
  openGraph: { title, description, url: "/en", locale: "en_US", type: "website", images: [{ url: "/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <Portfolio lang="en" />;
}
