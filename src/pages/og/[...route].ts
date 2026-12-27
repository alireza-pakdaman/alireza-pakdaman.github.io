import { getCollection } from 'astro:content';
import { OGImageRoute } from 'astro-og-canvas';

const projects = await getCollection('projects');

const pages: Record<string, { title: string; description: string }> = {
  playground: {
    title: 'Component Playground',
    description: 'Live, editable code. React components running in your browser',
  },
  // The home page and the projects with a poster have their own pictures in public/og.
  ...Object.fromEntries(
    projects
      .filter((p) => !p.data.poster)
      .map((p) => [`projects/${p.id}`, { title: p.data.title, description: p.data.tagline }])
  ),
};

export const { getStaticPaths, GET } = await OGImageRoute({
  param: 'route',
  pages,
  getImageOptions: (_path, page) => ({
    title: page.title,
    description: page.description,
    bgGradient: [
      [10, 13, 19],
      [16, 20, 29],
    ],
    border: { color: [62, 207, 142], width: 12, side: 'inline-start' },
    padding: 72,
    fonts: ['./node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2'],
    font: {
      title: {
        size: 64,
        weight: 'Bold',
        color: [231, 234, 242],
        lineHeight: 1.15,
        families: ['Space Grotesk'],
      },
      description: {
        size: 30,
        color: [154, 162, 180],
        lineHeight: 1.4,
        families: ['Space Grotesk'],
      },
    },
  }),
});
