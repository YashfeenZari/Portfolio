# Portfolio-V1

Personal portfolio for **Yashfeen Makbul Zari** — typography-led layout (clean white canvas, bold hero, slash-style section labels, marquee strip). Visual direction inspired by high-end personal sites such as [nikolaradeski.com](https://nikolaradeski.com/).

## Stack

- [Vite](https://vitejs.dev/) + [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- [Framer Motion](https://www.framer.com/motion/) (hero + project cards; respects `prefers-reduced-motion`)

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Hero photo (optional)

**You don’t have to** add a photo — the site shows initials in the frame until you do. For a more personal, “this is me” feel (similar to portfolios like [nikolaradeski.com](https://nikolaradeski.com/)), use a clear portrait: **`public/profile.jpg`** or **`public/profile.png`**, roughly **4:5** or **3:4**.

## Background

The page uses a **subtle animated** (“live”) gradient wash behind the content ([`src/components/LiveBackground.tsx`](src/components/LiveBackground.tsx)). It turns **static** automatically when the user has **prefers-reduced-motion** enabled.

## Content updates

- **Profile:** [`src/data/profile.ts`](src/data/profile.ts)
- **Projects:** [`src/data/projects.ts`](src/data/projects.ts)

## Deploy

**Vercel:** Framework **Vite**, output **`dist`**. Root **`Portfolio-V1`** if the repo has multiple folders.

**Netlify:** Build `npm run build`, publish `dist`.

## License

Private / personal use.
