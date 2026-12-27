import type { Metadata } from "next";
import localFont from "next/font/local";
import { profile } from "@/content/profile";
import SilkSpider from "@/ui/SilkSpider";
import ChapterMotion from "@/ui/ChapterMotion";
import "./globals.css";
import "./motion.css";

const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--manrope",
});
const instrument = localFont({
  src: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
  weight: "400",
  style: "italic",
  variable: "--instrument",
  adjustFontFallback: "Times New Roman",
});
const plex = localFont({
  src: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",
  weight: "400",
  variable: "--plex",
  adjustFontFallback: false,
});
const title = profile.name + " — Backend Developer | Java & Spring Boot";
const description =
  "Ashish Kumar’s backend engineering portfolio. Explore Java and Spring Boot APIs, database design, four project case studies, internship experience and résumé.";
export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title,
  description,
  authors: [{ name: profile.name, url: profile.site }],
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/share.png"],
  },
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    siteName: profile.name,
    type: "website",
    url: "/",
    images: [
      {
        url: "/share.png",
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={[manrope.variable, instrument.variable, plex.variable].join(
        " ",
      )}
    >
      <body>
        {children}
        <ChapterMotion />
        <SilkSpider />
      </body>
    </html>
  );
}
