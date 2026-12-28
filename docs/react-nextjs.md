# React and Next.js

## Components

- One component per file. File name equals component name (PascalCase).
- Props: local `interface Props`.
- UI components only render. State goes in hooks, pure logic in `utils`.
- Do not write `useMemo`, `useCallback` or `memo` by hand (React Compiler is
  on).
- Stable `key`s from ids, never the index.

## Hooks

- `useName.ts`, one per file, called at the top of the component.

## Routes and exports

- `src/app` holds only routes. A page renders one component on NextJS
- Named exports only. Default exports only for `page.tsx`, `layout.tsx` and
  other Next.js route files.