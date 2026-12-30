# Pokedex - Claude Code Instructions

## Project Overview

This is a Pokedex web application built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, and [GooseUI](https://gooseui.pro) components.

## Tech Stack

- **Next.js 16.1.1** - React framework with App Router
- **React 19.2.3** - UI library
- **TypeScript 5** - Type safety
- **Tailwind CSS 4** - Utility-first CSS (OKHSL color system)
- **GooseUI** - Component library, installed as source code with the shadcn CLI. Works on native HTML (`dialog`, `details`, `select`, radio buttons), without Radix
- **Zustand 5** - Client-side state management
- **TanStack React Query 5** - Server state and caching
- **Lucide React** - Icons

## Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/pokemon/[id]` | Pokemon detail page with stats, evolution, moves |
| `/pokemon` | List of all Pokemon as an endless draggable wall, with search and type filter (`/wall` and `/pokemon/wall` redirect here) |
| `/pokemon/grid` | The same list as a grid of cards |
| `/api/pokemon/[id]` | Card of one Pokemon for the popup, from the server cache |
| `/quiz` | "Who's That Pokemon?" silhouette guessing game |

## Project Structure

```
app/
  ├── layout.tsx       → Root layout with QueryProvider
  ├── page.tsx         → Landing page
  ├── globals.css      → Global styles + CSS variables
  └── pokemon/
      └── [id]/
          └── page.tsx → Pokemon detail page

components/
  ├── ui/              → GooseUI components
  ├── blocks/          → GooseUI blocks: floating header, list of features
  ├── pokemon/         → Pokemon-specific components
  ├── quiz/            → Quiz game components
  ├── shared/          → Header, HoverLink, ImageStyleToggle
  └── providers/       → QueryProvider

hooks/                 → use-pokemon, use-debounce, use-random-pokemon
lib/
  ├── api/pokeapi.ts   → PokéAPI integration
  ├── types/pokemon.ts → TypeScript types + TYPE_COLORS
  ├── constants/generations.ts → Pokemon generations (Gen 1-9)
  └── utils.ts         → cn() utility

stores/                → filter-store, compare-store, quiz-store (Zustand)
```

## Key Components

| Component | Location | Description |
|-----------|----------|-------------|
| `PokemonListProvider` | `components/pokemon/` | The whole list from the server; `useFoundPokemon()` is what the search and the filter leave of it |
| `PokemonWall`, `PokemonGrid` | `components/pokemon/` | Two views of that list, the wall first, the switch is in `FloatingFilterBar` |
| `CardsInPopup` | `components/pokemon/` | Opens the card of a pressed Pokemon over the list |
| `PokemonCard` | `components/pokemon/` | Card for grid (memoized) |
| `PokemonDetail` | `components/pokemon/` | Full pokemon info page |
| `Popup` | `components/pokemon/` | The only popup of the site, one size for the card and the comparison. Never open one popup over another |
| `PokemonDialog` | `components/pokemon/` | The same card over a wall, in `Popup`. Its address is `/pokemon/[id]` (history API), Back closes it |
| `CompareDialog` | `components/pokemon/` | Side-by-side comparison, in `Popup` |
| `FloatingFilterBar` | `components/pokemon/` | View, search and type filter below the list |
| `Header` | `components/shared/` | GooseUI `HeaderFloating` with the 2D/3D switch and the compare button. It floats and takes no room, so a page leaves the first 5rem for it (`pt-20`, `pt-24`) |
| `QuizGame` | `components/quiz/` | "Who's That Pokemon?" game |
| `PokemonSilhouette` | `components/quiz/` | GooseUI `SilhouetteReveal` |
| `GenerationSelect` | `components/quiz/` | Gen 1-9 filter dropdown |

## Coding Conventions

### Components
- Use functional components with TypeScript
- Prefer named exports for components
- Use `'use client'` directive for client components
- Memoize expensive components with `React.memo`

### Styling
- Use Tailwind CSS classes
- Use `cn()` utility from `@/lib/utils` for conditional classes
- Take controls from GooseUI and do not edit them in `components/ui/`: pass classes and props from outside. No hand-made buttons, inputs, dialogs or tabs
- Type colors: `TYPE_COLORS` in `lib/types/pokemon.ts`. To paint a GooseUI component in the color of a type, put `style={typeTheme(type)}` on it or around it

### State Management
- **Zustand** for client-side state (filters, UI state)
- **React Query** for server data fetching and caching
- Cache Pokemon data for 5-10 minutes

### API
- All API calls go through `lib/api/pokeapi.ts`
- `getPokemon()` and its neighbours keep only the fields the site shows. The full answer of PokeAPI weighs hundreds of kilobytes and would land in the HTML of the page, so add a field there only when a component needs it
- Pokemon data never changes: `staleTime: Infinity` in the browser, a month on the server (`lib/prefetch-pokemon.ts`)
- In grids use `HoverLink`, not `Link`: a plain link loads its page as soon as it is visible
- Use React Query hooks for data fetching
- Handle loading and error states

### File Naming
- Components: `kebab-case.tsx` (e.g., `pokemon-card.tsx`)
- Hooks: `use-kebab-case.ts` (e.g., `use-pokemon.ts`)
- Stores: `kebab-case-store.ts` (e.g., `filter-store.ts`)

## Commands

```bash
npm run dev      # Development server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production
npm run lint     # ESLint check
```

## Build and deploy

GitHub Actions (`.github/workflows/build.yml`) checks types, builds the site and pushes the image to `ghcr.io/gooselabs-x/pokedex` after a push to `main`. Then `ssh goosen /root/pokedex/deploy/deploy.sh` downloads the image and restarts the site; if the new version does not come up, the script puts the previous one back. Resized pictures and answers of PokeAPI live in a Docker volume and survive a deploy.

## Adding GooseUI Components

```bash
npx shadcn@latest add @gooseui/<component-name>
```

The `@gooseui` registry is set in `components.json`. Components go to `components/ui/`, blocks to `components/blocks/`; ESLint skips both. `infinite-grid.tsx` is not in the registry and has options of its own.

## Important Notes

- PokéAPI base URL: `https://pokeapi.co/api/v2`
- Pokemon images: Use `getPokemonImageUrl()` from pokeapi.ts
- Images config: `next.config.ts` allows `raw.githubusercontent.com`
- Path aliases: `@/*` maps to project root

## Common Tasks

### Add new Pokemon feature
1. Add types to `lib/types/pokemon.ts`
2. Add API function to `lib/api/pokeapi.ts`
3. Create hook in `hooks/` if needed
4. Create component in `components/pokemon/`

### Add new route
1. Create folder in `app/` with `page.tsx`
2. Use async params for dynamic routes: `params: Promise<{ id: string }>`

### Modify filters
Edit `stores/filter-store.ts` for new filter options.

If the new GHCR package denies anonymous pulls, run `deploy/from-actions.sh` on the Mac within three days of a successful main build. This copies the same tested image over SSH and runs the normal deploy script. No GitHub credentials are stored on goosen.
