// The wordmark is the logo: "ATYANTRA", Inter 700, wide tracking.
// See brand/logo/BRAND_GUIDE.md.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-bold uppercase tracking-[0.3em] ${className}`}>
      Atyantra
    </span>
  );
}
