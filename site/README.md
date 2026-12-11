# Mimikyu web

The Mimikyu page at https://axolotl.zip/mimikyu. It is not a site of its own: the [axolotl](https://github.com/3x-haust/axolotl) site pulls this folder at build time and mounts it at `mount`. The installer (`install.sh`) only copies `skill/` and `scripts/`, so nothing here ships with the skill.

## Contract

- `project.json`: name, mount path, colours, icons, the card on the company page, and the page's title, description and share image (ko, en).
- `src/index.tsx`: exports `routes`, a map from the path under the mount (`""` for the first page) to a React component.
- `public/`: files served at `/projects/mimikyu/` (icons, share image, card shots).
- Code imports shared pieces only from `@axolotl/kit`. React, styled-components and motion come from the axolotl site.
- Mimikyu's own design tokens are in `src/design.ts`.

## Working on it

Keep `Mimikyu` and `axolotl` side by side (`~/Personal/Mimikyu`, `~/Personal/axolotl`). `npm run dev` in axolotl links this folder, so edits show up live at http://localhost:4180/mimikyu.

- `node site/scripts/share-images.mjs`: redraws `public/og/home.png`, the PNG icons and the card shots. The card shots come from the running dev server (`SITE_URL`, default http://localhost:4180).

The numbers on the page come from `example/portfolio/diffs/` (the hero's v1, v2, v9 overall match and run 9's region scores). Change them only if those files change. The hero slider (`src/Compare.tsx`) only ever shows those three recorded scores; `?p=0..1` pins the handle for screenshots.

A push to `main` that touches `site/` runs `.github/workflows/site.yml`. It writes this commit into axolotl's `projects.json`, and that commit deploys axolotl.zip.
