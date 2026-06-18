# AI Agent Instructions

This repository is a React + Vite animation playground for prototyping motion and graphics ideas.

## Key workflows

- Run locally with `npm install` then `npm run dev`.
- Build with `npm run build`.
- Lint with `npm run lint`.
- The project is a sandbox, not a production app.

## Primary project structure

- `src/sketches/` — each sketch is a self-contained `.tsx` file and default-exported React component.
- `src/sketches/registry.ts` — manifest of sketches shown in the gallery. Add a new entry here for every sketch.
- `src/components/Gallery.tsx` — the gallery home page.
- `src/components/SketchFrame.tsx` — fullscreen sketch viewer and keyboard navigation wrapper.
- `src/scratchpad/Scratchpad.tsx` — live JSX editor and export-to-sketch feature.
- `src/sketches/blank-template.tsx` — starter template for new sketches.

## What to do when editing or extending

- To add a sketch: copy `src/sketches/blank-template.tsx`, create a new file, then register it in `src/sketches/registry.ts` with a unique `slug`, `title`, `description`, `tags`, and `component`.
- `SketchFrame` depends on the registry `slug` and uses `react-router-dom` routes.
- The app expects each sketch component to render full-screen-friendly content inside the viewer container.

## Important conventions

- This is a Vite + React + TypeScript project using `jsx: react-jsx`.
- ESLint config covers `@eslint/js`, `typescript-eslint`, `react-hooks`, and Vite refresh rules.
- Tailwind-style utility classes are used directly in JSX.
- The scratchpad uses `react-live` and exports sketch code as a `.tsx` file.

## Available animation libraries

The following sketch libraries are already installed and available for new ideas:

- `framer-motion`
- `gsap`
- `three`, `@react-three/fiber`, `@react-three/drei`
- `@use-gesture/react`
- `leva`
- `simplex-noise`
- `zustand`

## Notes for AI agents

- Prefer editing existing sketches or adding new ones via the registry.
- Do not change the core routing or gallery structure unless the task explicitly requires it.
- Keep modifications small and self-contained; this repo is intended for rapid experimentation.
- If adding new functionality, mention the playground nature and whether the change should be portable to a real app.

## Reference

See `README.md` for the project purpose and sketch authoring process.
