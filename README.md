# The Unseen Architecture

Ashish Kumar’s software engineering portfolio. The homepage follows a request through five software layers and links to case studies for MockMate, Relay CX, GeoSense and EduTrack.

## Local development

Use Node.js 24 and npm. No API keys or external services are required.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Production checks

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm start
```

Build before testing. Playwright starts a temporary production server and uses installed Chrome by default. Tests cover navigation, responsive layouts, the résumé, security headers, image loading, WebGL interaction and recovery, reduced motion and browsing without JavaScript.

Set `BROWSER` to `msedge` or `chromium` for the full suite. Firefox and WebKit run the fallback suite only. Install Playwright engines with `npx playwright install chromium firefox webkit`.

## Architecture

- Next.js App Router statically renders the homepage and `/work/[slug]` pages using React and TypeScript. Routes, metadata and responsive CSS live in `src/app`.
- Edit profile details and project content in `src/content`. The résumé and images live in `public`. Fontsource supplies local fonts through `next/font`.
- `src/sections` composes the homepage. `src/ui` contains navigation and shared project artwork.
- `src/scenes/Sculpture.tsx` uses React Three Fiber and Three.js. The model loads in view on supported desktops and touch devices. Drag to rotate it or select a layer by number. Reduced motion and browsers without WebGL use an SVG with the same layer controls.

Project illustrations support dragging, swiping and keyboard controls to reveal the system flow. The contribution notes expand independently. Scroll-linked effects use native CSS timelines where supported.

## Deploy to Vercel

Import the repository root using the Next.js preset, Node.js 24 and the default output directory. Set `NEXT_PUBLIC_SITE_URL` to the public HTTPS origin before building. It defaults to `https://portfolio-cqkl.vercel.app/`. Rebuild after changing it to update canonical URLs, structured data, robots.txt and the sitemap.

GitHub Actions runs checks without deploying. Production headers in `next.config.ts` permit inline scripts and styles for static rendering and hydration. Review this policy before adding third-party scripts or user-generated HTML.

## Sources and licensing

The rotating sculpture, AK monogram, swinging spider and architectural model use original geometry. The supplied résumé and the [MockMate screenshot](https://github.com/ashishj12/mockmate/blob/main/mockmate.png) remain with their respective owners.

The two GeoSense images are stills from [Ashish Kumar’s project walkthrough](https://github.com/ashishj12/GeoSense/blob/HEAD/media/GeoSense.mp4) at 03:47 and 04:23. Contains modified Copernicus Sentinel data (2025). See [GeoSense data credits](https://github.com/ashishj12/GeoSense/blob/HEAD/docs/DATA_AND_LICENSES.md) for the underlying sources and terms.

Manrope, Instrument Serif and IBM Plex Mono are self-hosted via Fontsource under SIL OFL 1.1. Lucide uses ISC with MIT notices for Feather-derived icons. Three.js is distributed under the [MIT license](THREE-LICENSE.txt).
