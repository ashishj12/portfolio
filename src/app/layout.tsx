import type { Metadata } from "next";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";
import { profile as p } from "@/content/profile";
const title = p.name + " — " + p.role + " | " + p.specialty;
export const metadata: Metadata = {
  metadataBase: new URL(p.site),
  title,
  description: p.summary,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: p.summary,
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
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: p.name,
              jobTitle: p.role,
              url: p.site,
              sameAs: [p.github, p.linkedin].filter(Boolean),
            }).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
