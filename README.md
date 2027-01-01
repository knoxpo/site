# Knoxpo corporate website

Static corporate website built with JoinBud Router and Delta, React, Vite, Tailwind CSS, and Bun.

```sh
bun install --frozen-lockfile --ignore-scripts
bun run dev
bun run check
bun run build
bun run preview
```

The build writes one HTML document per route to `dist/`. For a local build and preview at the GitHub Pages project path, run both commands with `SITE_BASE=/site/`. Set `SITE_ORIGIN` to the public origin to generate the corresponding canonical URLs and sitemap.

Edit the homepage in `src/pages/home.tsx`, the three division homepages in `src/pages/division-pages.tsx`, Careers in `src/pages/careers.tsx`, and office locations in `src/pages/contact.tsx`. The shared header and footer live in `src/components/layout/`, shared content in `src/data/content.ts`, and article bodies in `src/content/`. Update `src/data/routes.ts` when adding a route or moving a legacy URL.

## Layout, routing and state

`src/app/` holds the entry points and the page shell, `src/pages/` one module per page, `src/components/` shared pieces, `src/demos/` the interactive examples, `src/art/` the illustrations, `src/data/` content and routes, and `src/styles/` the stylesheets.

JoinBud Router matches every URL, loads the page and renders it, both in the static build and in the browser. Link to another page with `Link` from `src/components/link.tsx`; a plain `<a>` reloads the document. Component state is a JoinBud Delta signal: `useDeltaSignal` to create it and `useDeltaValue` to read it.

`patches/` fixes one import in `@joinbud/react` 0.4.1 that fails against production React. Remove it once a release includes the fix.

Project names, parent divisions, URLs and summaries live in `src/data/projects.ts`. Each entry is a static route with its own description, breadcrumb data and preview card. The page copy and documentation links live in `src/pages/project-pages.tsx`. [Project marks](docs/project-marks.md) lists the original brand assets and their sources.

The Engineering catalogue in `src/data/engineering-catalog.ts` supplies both the Engineering page and site search. Each solution, service and industry has a drawing in `src/art/solution-art.ts`, `src/art/service-art.ts` or `src/art/industry-art.ts`. The same shapes render as static SVG and Lottie animations. See [technology logo sources and licences](docs/technology-marks.md) when updating the marquee.

The AI overview and its five service pages share `src/pages/ai.tsx`. Edit their copy, sample runs and contact briefs in `src/data/ai-services.ts`, the rest of the overview in `src/data/ai-overview.ts` and the drawings in `src/art/ai-art.tsx`. `src/art/art-motion.ts` holds the animation sequences for these drawings and for the three division drawings in `src/art/division-art.tsx`: heroes play them in random order, and cards and the home page tabs play them on hover or keyboard focus. Each sequence must end on the pose it started from. The sample runs use invented data.

The four upcoming products in `src/data/projects.ts` have internal Ventures pages. The artwork in `src/components/upcoming.tsx` and sample interfaces in `src/demos/finopser-preview.tsx`, `src/demos/planner-preview.tsx` and `src/demos/document-previews.tsx` are illustrative concepts. They use fictional data and run entirely in the browser.

## GitHub Pages

The Website workflow validates and builds pull requests. It deploys pushes to `main` using the repository's Pages settings. Set **Settings → Pages → Source** to **GitHub Actions**. After Knoxpo maps the custom domain in Pages and DNS, run the Website workflow on `main` to rebuild URLs for the new origin and base path.

## Assets and dependencies

- `public/knoxpo.png` is the original light-background wordmark from the previous corporate website.
- The tab icon in `public/knoxpo-x.svg` uses the same X as the opening animation. The ICO fallback contains 16, 32, 48 and 64px versions. The 180px touch icon has a solid white background for the device’s icon mask.
- The 1200 × 630 previews in `public/art/share-*.jpg` use the actual project page artwork. To refresh them, run `node scripts/project-cards.mjs http://localhost:4173/` against a running production preview, including the trailing slash and any base path. This optional command uses Node 24, Chrome and `playwright-core`. Set `PLAYWRIGHT_PATH` to its absolute module entry point if installed elsewhere. Rebuild to include the updated previews.
- `public/art/planes-*.webp` are responsive exports of an original ImageGen illustration. The built-in ImageGen [prompt](#hero-artwork-prompt) is recorded below.

### Hero artwork prompt

> Use case: stylized-concept. Asset type: finished corporate website hero artwork, landscape 3:2. Create a high-end macro architectural study of two intersecting arrays of thin precision-machined carbon and graphite planes, overlapping across the image and converging into a single strong diagonal from lower left to upper right. Along the intersection a single sharp luminous signal-orange (#FF6B1E) seam, no other colored light. A deep near-black background. Fine parallel linework, tactile satin black metal, restrained edge lighting, quiet shadows, very slight warm ambient reflection, exceptional geometric clarity. Strong legibility at thumbnail scale with full-bleed cropping, no text, typography, branding, logos, product, circuit board, landscape, frames, or UI. Sophisticated black architectural photography meets a precision industrial design rendering.

## Interaction checks

The project uses shadcn/ui Base Nova components in `src/components/ui` with Base UI, Tailwind CSS and the aliases in `components.json`. Run `bunx shadcn@latest add <component>` to add a building block. Preserve the existing theme and local component changes on upgrades.

The icons in `src/components/motion-mark.tsx` share paths between static SVG and Lottie. The light SVG player loads on demand when a mark comes into view and motion is enabled.

- Open any page in a fresh tab with motion enabled. The X and “Knowledge into power.” should appear on arrival; on Research, Engineering and Ventures it is that division’s mark and line. It replays each time you refresh the homepage or a division page. A key press, tap or scroll dismisses it. Internal links, the logo, other subpage reloads, browser history and direct section links should skip the intro. Reduced motion always skips it.
- The intro uses a per-tab session flag scoped to the site’s base path. Homepage and division refreshes bypass that flag. If the browser blocks storage, navigation type and referrer still distinguish refreshes from history and ordinary internal links.
- In the footer, verify that the CIN appears in muted 12px text below the copyright.
- Check the header at the top, after scrolling 10px, and again at the top on a light page, a dark page and a product page. The frosted bar should appear only after scrolling. Confirm a direct link to a section opens with the bar visible.
- Check that division and project headers show only their own navigation. Confirm the Company menu remains on corporate pages, the footer lists projects as text, and external project links open in new tabs.
- Check the active link on desktop and in the mobile menu. On Ventures, check that each product link leads to its own page and only that product is highlighted. Footer links should stay neutral. Follow a section link on Engineering and scroll to another section to check the highlight moves.
- Open the Company menu on Insights and Resources on Publications. The selected tab keeps just its short underline, including on hover. The active menu item has a tinted background with no side stripe.
- Follow links between pages and use Back and Forward. The page should change without a full reload, the address should keep its trailing slash and Back should return to the previous scroll position, including after a `#section` link.
- Open Search with Ctrl+K or ⌘K. Search for “GST” or “Kanban”, check the highlighted text and use the arrow keys and Enter to follow a result. Escape should close Search. Verify the [product marks](docs/project-marks.md) match the Ventures listing and each preview.
- The viewport tag requests a fixed 1× mobile scale. Browsers can override this for accessibility. Where enforced, the setting prevents pinch zoom and triggers the axe `meta-viewport` check. Verify text and controls still fit at 320px.
- Expand individual Engineering solutions and services, then use each list’s Expand all and Collapse all controls. Search for a technology and an upcoming product and follow the results.
- In Finopser, switch from March to January and verify that all three payments match. In Planner, move a task to Done and reset the sprint. In eContract, change the number of pages and toggle the prototype to update the draft and delivery date. In eSign, show and hide the sample signature.
- On a phone, scroll down and open the menu. Check for one Contact action and one arrow per division. Close the menu and verify that the page keeps its position. Repeat in landscape and check that the last link is reachable.
- Pause and resume the homepage project strip. Verify all eight project and product links are reachable by touch and keyboard. With reduced motion, all eight should appear in a static grid.
- Switch through the edge-to-edge homepage division tabs and the Bidancer sample conversation using touch and the keyboard. The content below each panel should stay still, and only the selected panel should accept focus.
- Select an example in Engineering’s project planner. Start a brief and verify that Contact opens with the matching draft. Switch topics and back to check that edits survive.
- Check both map queries against the displayed addresses. On Careers, check that the editor draws on first load and remains visible with reduced motion.
- Open each project from Search. In Auris, wake the pump, put it to sleep and advance 10 ms to see the screen take over from the sensor. Increase the notebook quantity in JoinBud and check for ₹420, preview and reset the SQL in Unified DB, and try both supplier responses on Bidancer.
- Open the privacy policy or terms on a narrow screen. Change the reading size and follow a section link from Contents. The selected section should remain visible below the header.
