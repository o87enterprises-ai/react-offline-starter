# React offline starter

Vite + React + react-three-fiber + drei + framer-motion + Tailwind starter, with CC0 textures and OFL fonts. The big downloads (npm cache, HDRIs, 3D models) are not in this repo; fetch them while online:

- Offline npm cache: `npm install --cache ./npm-cache` in `starter/`, then `--offline` later.
- HDRIs: polyhaven.com (CC0). Models: github.com/KhronosGroup/glTF-Sample-Assets (check each licence).

# Offline React toolkit

Made 2026-12-09. Lets you build React / 3D sites with no internet.

## Contents
- `starter/`: a working Vite + React + R3F + drei + framer-motion page, already installed (`node_modules`).
- `starter/package.json`: the library list. Versions are the "latest" at download time; `package-lock.json` pins them.

## Use it for a new site (offline)
```powershell
Copy-Item -Recurse C:\Users\there\o87DevMobile\gittools\react\starter C:\path\to\mysite   # includes node_modules
cd C:\path\to\mysite
npm run dev
```
Add a library that is already in the list: `npm install <name> --offline --cache C:\Users\there\o87DevMobile\gittools\react\npm-cache`
Fresh install without node_modules: `npm install --offline --legacy-peer-deps --cache <npm-cache path>`

## Libraries included
3D: three, @react-three/fiber, drei, postprocessing, rapier, @react-spring/three, leva, zustand, maath, postprocessing, @types/three
Motion: framer-motion, gsap (+@gsap/react), lenis, @react-spring/web, @use-gesture/react
UI: tailwindcss (+@tailwindcss/vite), radix-ui, @headlessui/react, lucide-react, cva, clsx, tailwind-merge, sonner, cmdk, vaul, embla-carousel-react, swiper
Data/charts: @tanstack/react-query, @tanstack/react-table, recharts, d3
Maps: maplibre-gl, react-map-gl
Forms/other: react-router, react-hook-form, zod, react-use, tsparticles (+@tsparticles/react)

## Refresh while online
`cd starter; npm update --cache ..\npm-cache --legacy-peer-deps`

## Not included
3D models, textures, HDRI environments (drei's `<Environment preset>` and `useGLTF` fetch from a CDN; use local files offline), web fonts, map tiles.


