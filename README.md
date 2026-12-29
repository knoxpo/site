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

Edit corporate page copy in `src/site.tsx`, shared content in `src/content.ts`, and article bodies in `src/content/`. Update `src/routes.ts` when adding a route or moving a legacy URL. Contact addresses come from Knoxpo's previous public corporate site.

## GitHub Pages

The Website workflow validates and builds pull requests. It deploys pushes to `main` using the repository's Pages settings. Set **Settings → Pages → Source** to **GitHub Actions**. After Knoxpo maps the custom domain in Pages and DNS, run the Website workflow on `main` to rebuild URLs for the new origin and base path.

## Assets and dependencies

- `public/knoxpo.png` is the original light-background wordmark from the previous corporate website.
- `public/art/planes-*.webp` are responsive exports of an original ImageGen illustration. The built-in ImageGen [prompt](#hero-artwork-prompt) is recorded below.
- The Delta packages in `vendor/` are unchanged packages built from [JoinBud commit 5927b07](https://github.com/knoxpo/joinbud/tree/5927b070a5221adf0197d61ec6850ac5672b836e). They include their upstream licenses. Use the registry packages when both start publishing compatible versions.

### Hero artwork prompt

> Use case: stylized-concept. Asset type: finished corporate website hero artwork, landscape 3:2. Create a high-end macro architectural study of two intersecting arrays of thin precision-machined carbon and graphite planes, overlapping across the image and converging into a single strong diagonal from lower left to upper right. Along the intersection a single sharp luminous signal-orange (#FF6B1E) seam, no other colored light. A deep near-black background. Fine parallel linework, tactile satin black metal, restrained edge lighting, quiet shadows, very slight warm ambient reflection, exceptional geometric clarity. Strong legibility at thumbnail scale with full-bleed cropping, no text, typography, branding, logos, product, circuit board, landscape, frames, or UI. Sophisticated black architectural photography meets a precision industrial design rendering.

## Interactive homepage

The project uses shadcn/ui Base Nova components in `src/components/ui` with Base UI, Tailwind CSS and the aliases in `components.json`. Run `bunx shadcn@latest add <component>` to add a building block. Preserve the existing theme and local component changes on upgrades.

The globe shows an illustrative quote workflow. Its land intervals in `src/land.json` were sampled at integer latitudes from Natural Earth 1:110m land via world-atlas 2.0.2 (public domain). The release simulator runs in the browser and has no access to GitHub Actions.

To check the entrance, open the homepage with motion enabled and refresh twice in the same tab. The X and “Knowledge into power.” should appear each time. A direct link to `#work`, Pause motion or a system preference for reduced motion should skip it.
