/**
 * Photography registry. Files live in /public/images and are licensed stock photos
 * (Unsplash License — free for commercial use; `credit` holds the Unsplash photo id). Replace any of them with SOSICO's own project photos by dropping a
 * file with the same name into /public/images — no code changes needed.
 */
export type Photo = { src: string; alt: string; credit: string };

const p = (file: string, alt: string, credit: string): Photo => ({ src: `/images/${file}`, alt, credit });

export const media = {
  hero: p("hero-court.jpg", "Aerial view of a terracotta-coloured hard tennis court", "Unsplash photo-1554068865-24cecd4e34b8"),
  tennis: p("tennis.jpg", "Player hitting a forehand on an outdoor acrylic tennis court", "Unsplash photo-1622279457486-62dcc4a431d6"),
  pickleball: p("pickleball.jpg", "Pickleball net and balls on a blue acrylic court", "Unsplash photo-1686721135030-e2ab79e27b16"),
  basketball: p("basketball.jpg", "Basketball resting on an outdoor hard court", "Unsplash photo-1519861531473-9200262188bf"),
  athletics: p("athletics.jpg", "Sprinters racing on a synthetic running track", "Unsplash photo-1532444458054-01a7dd3e9fca"),
  indoor: p("indoor.jpg", "Badminton player smashing in an indoor sports hall", "Unsplash photo-1626224583764-f87db24ac4ea"),
  playground: p("playground.jpg", "Children's playground with safety surfacing", "Unsplash photo-1575783970733-1aaedde1db74"),
  texture: p("texture.jpg", "Tennis racket, ball and shoes on a textured red court surface", "Unsplash photo-1599586120429-48281b6f0ece"),
  granules: p("granules.jpg", "Athlete in starting blocks on a polyurethane running track", "Unsplash photo-1461896836934-ffe607ba8211"),
  install: p("install.jpg", "Roller applying blue coating", "Unsplash photo-1562259949-e8e7689d7828"),
  lab: p("lab.jpg", "Chemists working in a quality-control laboratory", "Unsplash photo-1581093450021-4a7360e9a6b5"),
  factory: p("factory.jpg", "Stainless-steel process plant with pumps and pipework", "Unsplash photo-1513828583688-c52646db42da"),
} satisfies Record<string, Photo>;

export type MediaKey = keyof typeof media;
