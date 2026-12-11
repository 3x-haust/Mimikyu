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

- `node site/scripts/share-images.mjs`: redraws `public/og/home.png` and `home-en.png`, the PNG icons and the card shots. The card shots come from the running dev server (`SITE_URL`, default http://localhost:4180).
- `node site/scripts/measure-hero.mjs`: the hero (`src/Studio.tsx`) shows a sample checkout design next to a drifted build for three runs. This script screenshots both boards at 390x844 for each run and scores them with `scripts/compare.py`; the match and region numbers in `Studio.tsx` are its output (`LANG_CODE=ko|en`, `PYTHON` with Pillow). The off-value list is computed from the drift itself with `verify.ts`'s tolerances. Rerun it when the sample or the drift changes.
- Headline face: IBM Plex Sans KR, renamed "Mimikyu Head" (OFL, `public/fonts/OFL.txt`). `bash site/scripts/font.sh` (settings in `site/scripts/font.env`) rebuilds it with every character used in `src/` and `project.json`. Rerun it after changing copy.

A push to `main` that touches `site/` runs `.github/workflows/site.yml`. It writes this commit into axolotl's `projects.json`, and that commit deploys axolotl.zip.
