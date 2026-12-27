import type { Metadata, Viewport } from "next";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/playfair-display";
import "@fontsource/cinzel-decorative/700.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://yagmurerol-portfolio.vercel.app"),
};

export const viewport: Viewport = { colorScheme: "light dark" };

const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
