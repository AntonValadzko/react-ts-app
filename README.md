# Movie Browser

A movie search and browse UI built with React and TypeScript.

## Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) — dev server and bundler
- [Montserrat](https://fonts.google.com/specimen/Montserrat) — via Google Fonts
- Plain CSS with custom properties (no CSS framework)

## Project structure

```
src/
├── assets/              # Static images (hero-bg.png, hero.png)
├── components/
│   ├── Header/          # Logo and "Add Movie" button
│   ├── SearchForm/      # Search input and submit button
│   ├── GenreList/       # Horizontal genre filter tabs
│   ├── SortControl/     # Sort by dropdown label
│   └── CounterLegacy/   # Legacy counter component
├── data/                # Static movie/genre data
├── App.tsx
├── App.css
└── index.css            # Global reset, CSS custom properties (colors, fonts)
```

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
