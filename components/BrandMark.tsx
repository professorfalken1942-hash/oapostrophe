// The Oapostrophe mark (ring + comma), redrawn as SVG from public/logo.jpg so it stays sharp and follows the theme.
export default function BrandMark({ className = "brand-mark", title }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <circle cx="50" cy="50" r="50" fill="currentColor" />
      <circle cx="50" cy="50" r="30" fill="var(--mark-bg, var(--paper))" />
      <path
        fill="currentColor"
        d="M50.5 34.5a8 8 0 0 1 8 8c0 9.6-6.4 18.6-15.2 24.4l-1.8-2.3c5.6-4.6 8.6-9.6 9.3-14.3a8 8 0 1 1-.3-15.8z"
      />
    </svg>
  );
}
