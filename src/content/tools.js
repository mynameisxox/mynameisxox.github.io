/*
 * The tools on the home page and the Tools page. Screenshots live in
 * public/tools, one per theme.
 */
export const tools = [
  {
    name: 'GitInt',
    tags: ['Python', 'CLI'],
    description:
      "GitHub OSINT from the terminal. Map a repo's contributors, their emails, keys and accounts, find secrets leaked anywhere in its history, and watch a live graph of everything you explore.",
    install: 'pipx install git+https://github.com/mynameisxox/GitInt.git',
    repo: 'https://github.com/mynameisxox/GitInt',
    screenshot: {
      dark: '/tools/gitint-dark.png',
      light: '/tools/gitint-light.png',
      alt: "GitInt's graph view: an account, what Consensus found for its username, its repo and the repo's contributors",
    },
  },
]
