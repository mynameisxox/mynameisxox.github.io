# mynameisxox.github.io

My site: OSINT writeups and my projects. React, Vite and Tailwind, in GitInt's design tokens.

```sh
npm install
npm run dev
```

Pushing to `main` builds and deploys the site with GitHub Actions (Settings → Pages → Source: GitHub Actions).

## Adding a writeup

1. Put the Markdown file in `src/content/writeups/`. Its name is its address: `My_Challenge.md` is at `#/writeups/My_Challenge`.
2. Start it with its properties:

   ```yaml
   ---
   title: My Challenge
   event: Midnight CTF 2026
   date: 2026-03-15
   topics:
     - Geolocation
   lang: en
   ---
   ```

3. Put its images in `public/writeups/assets/` and embed them as in Obsidian: `![[image.png]]`, `![[image.png|400]]` for a width, `![[image.png|400|What the image shows]]` for its description (read aloud by screen readers).

Everything before the first `---` line is the challenge: quoted in a plain code block, it gets its own box. A `#### FLAG: \`…\`` heading becomes the hidden flag at the end of the page.

## Adding a project

Add it to `src/content/projects.js`, with its screenshots in `public/projects/`.
