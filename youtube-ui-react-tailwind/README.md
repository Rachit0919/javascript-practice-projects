# YouTube UI Clone — React + Vite + Tailwind

A clean, responsive YouTube-like front page scaffold built with **React 18**, **Vite 5**, and **TailwindCSS 3**. Dark mode included.

## Quickstart

```bash
npm create vite@latest youtube-ui-react-tailwind -- --template react
cd youtube-ui-react-tailwind
# replace the generated files with the contents of this zip
npm i
npm run dev
```

Or extract this project into a folder, then:

```bash
npm i
npm run dev
```

## Features
- Header with search, mic, notifications, theme switch
- Sidebar with sections (Home, You, Explore)
- Category chips row
- Responsive video grid and cards
- Dark mode via a class toggle

## Where to customise
- Colours, typography: `tailwind.config.js`
- Categories: `src/data/categories.js`
- Mock videos: `src/data/videos.js`
- Components: `src/components/*`

## Notes
- Icons: [lucide-react]
- Images: placeholder thumbnails via picsum
- Routing/state management intentionally minimal to keep the scaffold focused on visuals.
