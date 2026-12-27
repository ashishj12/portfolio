# The Unseen Architecture

Welcome to Ashish Kumar’s software engineering portfolio. The homepage traces a request through five layers of a software system, alongside case studies featuring MockMate, Relay CX, GeoSense, and EduTrack.

## Run it locally

You’ll need Node.js 24 and npm. There are no API keys or external services to configure.

```sh
npm ci
npm run dev
```

Then open [localhost:3000](http://localhost:3000) in your browser.

## Build and test

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm start
```

Run the build before the tests. Playwright starts a temporary production server and uses Chrome by default. The checks cover navigation, responsive layouts, the résumé, security headers, image loading, WebGL interaction and recovery, reduced motion, and browsing with JavaScript disabled.

To use Edge or Chromium, set `BROWSER` to `msedge` or `chromium`. Firefox and WebKit run the fallback tests only. Install the Playwright browsers with `npx playwright install chromium firefox webkit`.

## How it’s put together

- The site is built with Next.js, React, and TypeScript. The homepage and `/work/[slug]` case studies are statically rendered. Routes, metadata, and responsive styles live in `src/app`.
- Update profile details and project information in `src/content`. The résumé and images are in `public`, and Fontsource provides the locally hosted fonts through `next/font`.
- The homepage is assembled from components in `src/sections`. Shared navigation and project artwork live in `src/ui`.
- `src/scenes/Sculpture.tsx` uses React Three Fiber and Three.js to render the interactive sculpture. On supported devices, it loads when it comes into view. Drag the sculpture to rotate it, or select a layer by number. With reduced motion enabled or WebGL unavailable, an SVG version provides the same layer controls.

The project illustrations also respond to dragging, swiping, and keyboard input to reveal each system’s flow. Contribution notes can be expanded independently. Scroll-linked effects use native CSS timelines in browsers that support them.

## Deploy to Vercel

In Vercel, import the repository root and choose the Next.js preset, Node.js 24, and the default output directory. Before building, set `NEXT_PUBLIC_SITE_URL` to the site’s public HTTPS URL. If you leave it unset, it defaults to `https://portfolio-cqkl.vercel.app/`. Build again after changing it so the canonical URLs, structured data, `robots.txt`, and sitemap are up to date.

GitHub Actions runs the checks but does not deploy the site. The production headers in `next.config.ts` allow inline scripts and styles for static rendering and hydration. Review those settings before adding third-party scripts or user-generated HTML.

## Sources and licensing

The rotating sculpture, AK monogram, and architectural model use original geometry. The résumé and [MockMate screenshot](https://github.com/ashishj12/mockmate/blob/main/mockmate.png) are provided by their respective owners.

The two GeoSense images are stills from [Ashish Kumar’s project walkthrough](https://github.com/ashishj12/GeoSense/blob/HEAD/media/GeoSense.mp4), at 03:47 and 04:23. They include modified Copernicus Sentinel data (2025). See the [GeoSense data credits](https://github.com/ashishj12/GeoSense/blob/HEAD/docs/DATA_AND_LICENSES.md) for source details and terms.

Manrope, Instrument Serif, and IBM Plex Mono are self-hosted through Fontsource under the SIL OFL 1.1. Lucide is licensed under ISC and includes MIT notices for Feather-derived icons. Three.js is distributed under the [MIT license](THREE-LICENSE.txt).
