# The Unseen Architecture

Ashish Kumar’s software engineering portfolio presents four case studies, an interactive backend diagram, a résumé and contact links. Next.js statically renders six chapters and four project detail routes. A scroll-driven architectural model illustrates the layers behind an interface.

## Setup

Use Node.js 24 LTS, npm and Google Chrome for local tests.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. No API key, database or external asset host is required.

## Checks and production preview

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm start
```

Run the build before the browser tests. Playwright starts and stops a production server on a free loopback port. Tests exercise navigation, layout, case studies, image loading and the version without JavaScript.

The default Chrome suite exercises WebGL, context recovery, keyboard navigation, reduced motion, project details and the static fallback. Set `BROWSER` to `msedge` for Edge, or `chromium` for the Playwright browser installed by CI. Firefox and WebKit run the fallback suite with `BROWSER=firefox` or `BROWSER=webkit`. Install those engines with `npx playwright install firefox webkit`.

## Structure and content

- `src/app` contains App Router pages, metadata, error handling and responsive styles.
- `src/content/profile.ts` contains contact links, experience, skills and diagram text. Replace `public/Ashish-Resume.pdf` to update the résumé.
- `src/content/projects.ts` pairs each case study with its diagram, repository and optional demo or video. The slug determines the route and illustration.
- `src/sections` and `src/ui` contain server-rendered content and interactive controls.
- `src/scenes/Sculpture.tsx` renders the five-layer model with React Three Fiber and Three.js. The About chapter shows an SVG diagram on small screens, for reduced motion and without WebGL.
- `legacy/` preserves the independent static site outside the Vercel build.

## Deployment

Import the project root into Vercel with the Next.js preset, Node.js 24 and the default output directory. Set `NEXT_PUBLIC_SITE_URL` to the public HTTPS origin before building. It defaults to the portfolio address listed on the résumé. Rebuild after changing it so the canonical link, sitemap, robots directives and structured data agree. Review personal contact details and the public PDF before publishing.

The GitHub Actions workflow runs checks without deploying. Production headers are defined in `next.config.ts`. The static build allows inline hydration scripts and styles. Revisit that policy before introducing user-generated HTML or third-party scripts.

## Sources and licensing

The opening print and architectural model use original geometry. The supplied résumé and the [MockMate screenshot](https://github.com/ashishj12/mockmate/blob/main/mockmate.png) remain with their respective owners.

The two GeoSense images are stills from [Ashish Kumar’s project walkthrough](https://github.com/ashishj12/GeoSense/blob/HEAD/media/GeoSense.mp4) at 03:47 and 04:23. Contains modified Copernicus Sentinel data (2025). See [GeoSense data credits](https://github.com/ashishj12/GeoSense/blob/HEAD/docs/DATA_AND_LICENSES.md) for the underlying sources and terms.

Manrope, Instrument Serif and IBM Plex Mono are self-hosted via Fontsource under SIL OFL 1.1. Lucide uses ISC with MIT notices for Feather-derived icons. Three.js uses MIT. Retain package license files and the standalone site's Three.js notice.
