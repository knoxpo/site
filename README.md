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
- `public/art/planes-*.webp` are responsive exports of an original ImageGen illustration. The prompt called for intersecting, precision-machined graphite planes and a single orange seam in a dark architectural study.
- The Delta packages in `vendor/` are unchanged packages built from [JoinBud commit 5927b07](https://github.com/knoxpo/joinbud/tree/5927b070a5221adf0197d61ec6850ac5672b836e). They include their upstream licenses. Use the registry packages when both start publishing compatible versions.
