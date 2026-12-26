import type { Metadata, Viewport } from "next";
import "@fontsource/noto-sans/400.css";
import "@fontsource/noto-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/noto-kufi-arabic/400.css";
import "@fontsource/noto-kufi-arabic/600.css";
import "@fontsource/noto-kufi-arabic/700.css";
import "@fontsource/noto-kufi-arabic/800.css";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

const title = "Naif Alsalem | GRC Portfolio";
const description = "GRC portfolio of Naif Alsalem: an NCA ECC-2:2024 compliance program for a fictional company, documented in Arabic and English.";

export const metadata: Metadata = {
  metadataBase: new URL("https://nkmalsalem.github.io"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Naif Alsalem", title, description, locale: "en_GB", alternateLocale: "ar_SA", images: [{ url: "/brand/share.png", width: 1200, height: 630, alt: "Naif Alsalem, governance, risk and compliance portfolio" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/brand/share.png"] },
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
