import type { SocialLink } from "@/lib/portfolio-data"

const icons: Record<SocialLink["icon"], React.ReactNode> = {
  github: (
    <path
      d="M9 18.5c-3.2 1-4-1.5-5.5-2M15 21v-3.2c0-.9.1-1.4-.4-2 2.3-.2 4.4-1.1 4.4-5A3.9 3.9 0 0 0 18 8.1a3.6 3.6 0 0 0-.1-2.7s-.9-.3-3 1.1a10.4 10.4 0 0 0-5.4 0C7.4 5.1 6.5 5.4 6.5 5.4A3.6 3.6 0 0 0 6.4 8.1a3.9 3.9 0 0 0-1 2.7c0 3.9 2.1 4.8 4.4 5-.4.5-.4 1-.4 1.8V21"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M7.5 10.5v6M7.5 7.6v.1M11.5 16.5v-3.3a2.2 2.2 0 0 1 4.4 0v3.3M11.5 10.5v6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="m4 8 7.1 5a1.6 1.6 0 0 0 1.8 0L20 8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  resume: (
    <>
      <path d="M14 3.5H7.5A2 2 0 0 0 5.5 5.5v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M14 3.5V8h4.5M9 12.5h6M9 16h4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
}

export function SocialLinks({ links }: { links: readonly SocialLink[] }) {
  const visible = links.filter((link) => link.href)

  if (visible.length === 0) return null

  return (
    <nav className="social-links" aria-label="Professional links">
      {visible.map((link) => {
        const opensNewTab = link.href!.startsWith("http") || link.href!.endsWith(".pdf")
        return (
          <a
            className="social-link"
            key={link.label}
            href={link.href}
            aria-label={link.label}
            title={link.label}
            target={opensNewTab ? "_blank" : undefined}
            rel={opensNewTab ? "noopener noreferrer" : undefined}
          >
            <Icon>{icons[link.icon]}</Icon>
          </a>
        )
      })}
    </nav>
  )
}

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg className="social-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}