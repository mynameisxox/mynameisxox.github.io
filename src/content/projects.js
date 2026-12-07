/*
 * The projects on the home page and the Projects page. Screenshots live in
 * public/projects: `light` is optional, `zoom` and `origin` frame the part of
 * the screenshot that stays legible at card size.
 */
export const projects = [
  {
    name: 'GitInt',
    mark: 'gitint',
    tags: ['Python', 'CLI'],
    description:
      "GitHub OSINT from the terminal. Map a repo's contributors, their emails, keys and accounts, find secrets leaked anywhere in its history, and watch a live graph of everything you explore.",
    install: 'pipx install git+https://github.com/mynameisxox/GitInt.git',
    repo: 'https://github.com/mynameisxox/GitInt',
    screenshot: {
      dark: '/projects/gitint-dark.png',
      light: '/projects/gitint-light.png',
      width: 2200,
      height: 1375,
      zoom: 1.6,
      origin: 'left top',
      alt: "GitInt's graph view: an account, what Consensus found for its username, its repo and the repo's contributors",
    },
  },
  {
    name: 'ThirdEye',
    mark: 'eye',
    tags: ['React', 'Python', 'PostgreSQL'],
    description:
      'A live OSINT dashboard for geopolitical events, from open data only. A tension index per country computed from GDELT news, military aircraft and naval vessels on a 3D globe, 50+ news feeds, live TV and public webcams.',
    repo: 'https://github.com/mynameisxox/ThirdEye',
    screenshot: {
      dark: '/projects/thirdeye-dark.jpg',
      width: 1600,
      height: 996,
      origin: 'center',
      alt: "ThirdEye's globe, countries colored by tension index with military aircraft over Europe, beside the live News Tracker",
    },
  },
]
