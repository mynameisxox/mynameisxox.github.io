import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { GITHUB } from '../lib/site'
import { GitHubMark } from './icons'

const navLink = ({ isActive }) =>
  `press inline-flex h-8 items-center rounded-lg px-2.5 text-ui ${
    isActive ? 'bg-hover text-fg' : 'text-fg-muted hover:bg-hover hover:text-fg'
  }`

export default function Layout() {
  const { pathname } = useLocation()

  // A new page starts at its top.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="mx-auto flex min-h-dvh max-w-[40rem] flex-col px-5 sm:px-6">
      <a
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main')?.focus()
        }}
        className="sr-only rounded-lg bg-solid px-3 py-2 text-ui font-medium text-on-solid focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <header className="flex items-center justify-between gap-4 pt-6 pb-14 sm:pt-8 sm:pb-16">
        <Link to="/" className="press -mx-1 rounded-md px-1 text-body font-semibold tracking-[-0.01em]">
          Aurélien J.
        </Link>
        <nav aria-label="Main" className="-mr-2.5 flex items-center gap-1">
          <NavLink to="/writeups" className={navLink}>
            Writeups
          </NavLink>
          <NavLink to="/projects" className={navLink}>
            Projects
          </NavLink>
          <a
            href={GITHUB}
            aria-label="GitHub"
            className="press grid size-8 place-items-center rounded-lg text-fg-muted hover:bg-hover hover:text-fg"
          >
            <GitHubMark />
          </a>
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="min-w-0 flex-1 outline-none">
        <Outlet />
      </main>

      <footer className="mt-20 flex items-center justify-between border-t border-line py-6 text-caption text-fg-subtle">
        <span>Aurélien J.</span>
        <a href={GITHUB} className="hover:text-fg">
          github.com/mynameisxox
        </a>
      </footer>
    </div>
  )
}

