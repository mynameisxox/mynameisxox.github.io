export default function SectionHeading({ id, count, children }) {
  return (
    <h2 id={id} className="mb-3.5 flex items-baseline justify-between text-caption font-medium tracking-[0.04em] text-fg-subtle uppercase">
      {children}
      {count != null && (
        <span className="tabular tracking-normal">
          {count}
        </span>
      )}
    </h2>
  )
}
