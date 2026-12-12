# Boateng

Portfolio site for **Mary Boateng**, a social media creative and editor based in West Africa.

The site tells the story behind the work: three case studies with real numbers, the content formats she uses, her services, and a full-screen reel player for the video samples.

## Pages

| Page | Path | What it does |
| --- | --- | --- |
| Home | `/` | Hero, about, case studies, craft, reels teaser, services, toolkit, why me, contact |
| Reels | `/reels` | Full-screen vertical video player. Swipe or scroll up for the next clip |

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- Motion for animation
- Lenis for smooth scrolling

## Run it

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # typecheck and production build
npm run preview  # serve the build
```

## Structure

```
src/
  assets/          case study images and reel videos
  components/      page sections and shared pieces
  lib/
    data.ts        bio, case studies, services, skills, contact
    reels.ts       reel list: video, poster, title, format, note
    router.ts      small route helper for / and /reels
  App.tsx          page switch and scroll setup
```

## Add or replace a reel

1. Put the video and a poster image in `src/assets/reels/`.
2. Add an entry to `src/lib/reels.ts`:

```ts
{
  id: "new-clip",
  video: newClip,
  poster: newClipPoster,
  title: "Short title",
  format: "Format name",
  note: "One line about what this clip does.",
}
```

Vertical clips work best (9:16). Keep each file under about 5MB, 720px wide, H.264.

## Hosting note

The reel player is a real page at `/reels`. Your host must send unknown paths to `index.html` (an SPA fallback), or the link will show a 404.

## Contact

- Email: themaryboat@gmail.com
- WhatsApp: +234 708 480 7465
- Portfolio: https://dynamicsocial.my.canva.site/portfolio
