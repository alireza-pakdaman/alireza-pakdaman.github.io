---
title: 'This Website'
tagline: 'Astro portfolio with view transitions, a command palette and a live code playground'
year: '2026'
role: 'Design + build'
stack: ['Astro', 'TypeScript', 'React', 'View Transitions API', 'GitHub Actions']
featured: true
order: 7
repo: 'https://github.com/alireza-pakdaman/alireza-pakdaman.github.io'
link: 'https://alirezapakdaman.com'
hue: 222
poster: '../../assets/images/this-website.webp'
posterAlt: 'The home page of this site, halfway through switching from light to dark'
cardImage: '../../assets/images/this-website-card.webp'
---

The rule for this site: some playful features, and a page that still loads
fast.

## Under the hood

- **Astro islands architecture:** the homepage ships about 10 kB of
  JavaScript (gzipped); React loads only on the [playground](/playground/) for the live code sandbox.
- **Native View Transitions:** project cards morph into their detail pages
  with the browser's View Transitions API. No animation library.
- **Hand-rolled interaction:** the spring-physics cursor, ⌘K command palette,
  and the terminal (type `>` anywhere) are small vanilla TypeScript modules,
  written from scratch.
- **Theatrical dark mode:** the theme toggle sweeps a `clip-path` circle from
  your click point using the same View Transitions API.
- **Accessibility as a feature:** full keyboard navigation, visible focus
  rings, `aria-live` announcements, and every animation gated behind
  `prefers-reduced-motion`.
- **Build-time data:** the GitHub activity chart is a static SVG rendered at
  deploy time from the GitHub API. Zero runtime requests, zero trackers.

The source is public, so check the repo to see how it's put together.
