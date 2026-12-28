# alirezapakdaman.com

My portfolio site, [alirezapakdaman.com](https://alirezapakdaman.com), built with Astro and TypeScript. Each project has its own page, and there is a playground with a live code editor.

## Run it

It needs Node 22.12 or newer.

```sh
npm install
npm run dev
```

`npm run dev` starts a local server that reloads on changes. `npm run build` writes the finished site to `dist/`, and `npm run preview` serves it from there.

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it on GitHub Pages.

## How it works

- Each project is a Markdown file in `src/content/projects/`, checked against the schema in `src/content.config.ts`. Jobs, education and skills are in `src/data/profile.ts`.
- Pages become plain HTML at build time. React is used only on `/playground`.
- The theme switch, cursor effect and command palette (Cmd+K or Ctrl+K) are plain TypeScript in `src/scripts/`. Press `>` for a small terminal, which loads only then.
- The palette has its own fuzzy search, in `src/scripts/palette.ts`.
- The language chart is plain HTML, made during the build. `src/data/github.ts` asks the GitHub API for my public repositories and their languages, and uses the saved copy in `src/data/github-snapshot.json` if that fails. The same numbers are in a hidden table for screen readers.
- The cursor and theme animations are off if you have reduced motion turned on.

## Notes

- There are no automated tests, and `npm run build` does not check types.
- The chart counts how much code each language has, in bytes. Jupyter notebooks are left out, because most of their size is saved output.
- The playground needs the internet even on a local build, because its editor (Sandpack) loads a bundler from CodeSandbox.

## License

The code is under the MIT License, see `LICENSE`. The texts and photos are not covered by it.
