"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const baseItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/infrastructure", label: "Infrastructure" },
]

export function SiteNav({ experienceAvailable = false }: { experienceAvailable?: boolean }) {
  const pathname = usePathname()

  const items = experienceAvailable
    ? [
        ...baseItems.slice(0, 3),
        { href: "/experience", label: "Experience" },
        ...baseItems.slice(3),
      ]
    : baseItems

  return (
    <nav className="site-nav" aria-label="Site sections">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="nav-link"
          aria-current={pathname === item.href ? "page" : undefined}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}
