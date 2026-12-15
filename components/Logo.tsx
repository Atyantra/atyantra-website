// Wordmark is the logo — "ATYANTRA", bold, wide tracking. See brand/logo/ for
// exported PNG/SVG assets and usage guide.
export function Logo({ className }: { className?: string }) {
  return (
    <span className={`font-bold uppercase tracking-[0.3em] ${className ?? ''}`}>
      Atyantra
    </span>
  )
}
