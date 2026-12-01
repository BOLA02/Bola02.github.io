import Link from "next/link"

export function InDepthLink({ href, srLabel }: { href: string; srLabel: string }) {
  return (
    <Link className="in-depth" href={href} aria-label={srLabel}>
      In depth
      <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" focusable="false">
        <path
          d="M2.5 8h10M8.5 4l4 4-4 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  )
}
