# Kitinun Khonson — Portfolio

My personal portfolio and resume. Full Stack Developer at Suranaree University of Technology, based in Nakhon Ratchasima, Thailand.

**Live:** [kitinun-me.vercel.app](https://kitinun-me.vercel.app/)

![Kitinun Khonson — Full Stack Developer](public/og.jpg)

## About the site

A quiet, editorial design with warm film tones taken from the portrait photo: cream paper in light mode, deep moss in dark mode, and one rust accent. It has no particles, glow effects or 3D tilt. The type, spacing and speed carry the design.

| Lighthouse | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Mobile | 98 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

## Features

- **Prerendered HTML.** The page is rendered to static HTML at build time with critical CSS inlined, then hydrated on the client. Text and the portrait appear before any JavaScript runs.
- **English and Thai.** You can switch languages instantly, and the choice is saved. Thai visitors never see a flash of English on first load.
- **Light and dark themes.** The site follows the OS theme until you pick one, and never flashes the wrong theme on load.
- **Command palette.** Press `⌘K` / `Ctrl+K` to jump to any section, switch language or theme, or open the resume.
- **Resume viewer.** View the CV in a modal or download it.
- **Selected work.** Projects I've built, linked to the live sites where they are public.
- **Life gallery.** Photos from running, cycling and weddings, with filters and a keyboard-friendly lightbox.
- **Now playing.** Shows the song currently playing on Spotify, via a serverless function.
- **Accessible.** Skip link, focus management in dialogs, Esc to close, and support for reduced motion.
- **Fast images.** Responsive WebP at 480/960/1600 px with `srcset`. Fonts are self-hosted, and an offline cache is provided by a small service worker.

## Tech stack

| | |
|---|---|
| Framework | React 18, Vite 6 |
| Styling | Tailwind CSS 3 with CSS-variable color tokens |
| Motion | Framer Motion (`LazyMotion`, respects reduced motion) |
| Type | Geist, Geist Mono, IBM Plex Sans Thai (self-hosted via Fontsource) |
| UI | cmdk, Lucide icons |
| Images | sharp |
| Hosting | Vercel (static site + `api/now-playing.js` serverless function) |
| Releases | semantic-release on push to `main` |

## Getting started

Requires Node.js 20 or later.

```bash
git clone https://github.com/Kitinun/Resume-Gun.git
cd Resume-Gun
npm install
npm run dev
```

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build the client and the SSR bundle, then prerender `dist/index.html` with inlined CSS and gzip/brotli copies |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run images` | Generate responsive WebP variants into `public/image/opt/` |

### Now playing (optional)

The Spotify widget calls `/api/now-playing`, which needs these environment variables in Vercel. Without them, the widget simply stays hidden.

```
SPOTIFY_CLIENT_ID=
SPOTIFY_CLIENT_SECRET=
SPOTIFY_REFRESH_TOKEN=
```

`get-spotify-token.mjs` helps you get a refresh token once.

## Project structure

```
api/now-playing.js        Spotify serverless function
prerender.mjs             Injects the server-rendered HTML and inlines CSS after build
optimize-images.mjs       Builds the responsive WebP variants
public/                   Images, icons, OG image, manifest, service worker, sitemap
src/
  main.jsx                Client entry: hydrates the prerendered page
  entry-server.jsx        Server entry used at build time
  Root.jsx, App.jsx       Providers and page layout
  components/sections/    Hero, About, Experience, Education, Projects, Hobbies, Contact
  components/ui/          Navbar, CommandPalette, ThemeToggle, Section, TimelineRow, NowPlaying
  contexts/               LanguageContext
  hooks/                  useTheme, useClientDate
  lib/                    Durations, image helpers, socials, safe storage
  locales/                en.js, th.js
```

### Updating content

- Text in both languages lives in `src/locales/en.js` and `src/locales/th.js`.
- Projects are listed in `src/components/sections/Projects.jsx`, and their images go in `public/image/project/`.
- For gallery photos, add the file under `public/image/hobby/` or `public/image/wedding/`, run `npm run images`, then add it to `Hobbies.jsx`.
- To update the resume, replace `public/image/resume/Kitinun Khonson.pdf`.

## License

The code is free to use as inspiration. The photos, resume and personal content belong to me and may not be reused.
