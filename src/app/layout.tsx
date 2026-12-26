import type { Metadata } from "next";
import localFont from "next/font/local";
import { profile } from "@/content/profile";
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
const title = profile.name + " — " + profile.role + " | " + profile.specialty;
export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title,
  description: profile.summary,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: profile.summary,
    type: "website",
    url: "/",
    images: [
      {
        url: "/section.webp",
        alt: "Concrete stairs and overlapping planes against a crimson sun",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.name,
              jobTitle: profile.role,
              url: profile.site,
              sameAs: [profile.github, profile.linkedin],
            }).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <ChapterMotion />
      </body>
    </html>
  );
}
