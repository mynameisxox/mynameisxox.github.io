/* One stroke weight for the line icons, 1.5px, beside regular text. */
function Line({ children, className = 'size-3.5' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  )
}

export function ArrowUpRight(props) {
  return (
    <Line {...props}>
      <path d="M5 11 11 5M6 5h5v5" />
    </Line>
  )
}

export function ArrowRight(props) {
  return (
    <Line {...props}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </Line>
  )
}

export function GlobeIcon(props) {
  return (
    <Line {...props}>
      <circle cx="8" cy="8" r="6" />
      <path d="M2 8h12M8 2c1.6 1.7 2.4 3.7 2.4 6S9.6 12.3 8 14M8 2C6.4 3.7 5.6 5.7 5.6 8s.8 4.3 2.4 6" />
    </Line>
  )
}

export function ChevronLeft(props) {
  return (
    <Line {...props}>
      <path d="M10 3 5 8l5 5" />
    </Line>
  )
}

export function ChevronDown(props) {
  return (
    <Line {...props}>
      <path d="m4 6 4 4 4-4" />
    </Line>
  )
}

export function CopyIcon(props) {
  return (
    <Line {...props}>
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.75" />
      <path d="M10.5 5.5V4.25A1.75 1.75 0 0 0 8.75 2.5h-4.5A1.75 1.75 0 0 0 2.5 4.25v4.5c0 .97.78 1.75 1.75 1.75H5.5" />
    </Line>
  )
}

export function CheckIcon(props) {
  return (
    <Line {...props}>
      <path d="m3.5 8.5 3 3 6-7" />
    </Line>
  )
}

export function FlagIcon(props) {
  return (
    <Line {...props}>
      <path d="M3.5 14V2.5M3.5 3h8.5l-1.75 3L12 9H3.5" />
    </Line>
  )
}

/* GitInt's mark: two nodes joining a third, as in its wordmark. */
export function GitIntMark({ className = 'size-4.5' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <path d="M5 6.5 18 12 5 17.5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinejoin="round" opacity="0.55" />
      <circle cx="5" cy="6.5" r="3" fill="currentColor" opacity="0.55" />
      <circle cx="5" cy="17.5" r="3" fill="currentColor" opacity="0.55" />
      <circle cx="18" cy="12" r="3.25" fill="currentColor" />
    </svg>
  )
}

/* ThirdEye's mark: an eye, its pupil filled. */
export function EyeMark({ className = 'size-4.5' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <path
        d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        opacity="0.55"
      />
      <circle cx="12" cy="12" r="3.25" fill="currentColor" />
    </svg>
  )
}

export function GitHubMark({ className = 'size-4' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}
