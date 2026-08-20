// Scalable folder glyph (tab + body) reused by the gallery and folder page.
// Uses SVG so it can fill any size container while keeping the folder silhouette.
export default function FolderIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 76"
      className={`transition-transform duration-200 group-hover:scale-110 ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="2"
        y="14"
        width="42"
        height="14"
        rx="4"
        className="fill-neutral-700 group-hover:fill-neutral-600 transition-colors"
      />
      <rect
        x="2"
        y="20"
        width="96"
        height="54"
        rx="6"
        className="fill-neutral-700 group-hover:fill-neutral-600 transition-colors"
      />
    </svg>
  )
}
