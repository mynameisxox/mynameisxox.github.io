import { useEffect } from 'react'

export const GITHUB = 'https://github.com/mynameisxox'

/* Sets the tab's title for a page. */
export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Aurélien J.` : 'Aurélien J.'
  }, [title])
}
