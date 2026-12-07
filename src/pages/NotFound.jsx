import { Link } from 'react-router-dom'
import { useTitle } from '../lib/site'

/* An address that leads nowhere, and where to go from it. */
export default function NotFound({ what = 'page' }) {
  useTitle('Not found')

  return (
    <>
      <h1 className="text-title font-semibold tracking-[-0.02em]">This {what} doesn’t exist</h1>
      <p className="mt-3 max-w-[62ch] text-lede text-pretty text-fg-muted">
        The link may be mistyped, or the {what} may have been renamed.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          to="/writeups"
          className="press inline-flex h-9 items-center rounded-lg bg-solid px-3.5 text-ui font-medium text-on-solid hover:bg-solid-hover"
        >
          See all writeups
        </Link>
        <Link
          to="/"
          className="press inline-flex h-9 items-center rounded-lg px-3.5 text-ui font-medium text-fg shadow-[0_0_0_1px_var(--color-line-strong)] hover:bg-hover"
        >
          Go to the home page
        </Link>
      </div>
    </>
  )
}
