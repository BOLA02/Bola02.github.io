import Link from "next/link"
import { portfolio } from "@/lib/portfolio-data"
import { SiteNav } from "./site-nav"

type DetailLayoutProps = {
  kicker: string
  title: string
  lede: string
  children: React.ReactNode
}

export function DetailLayout({ kicker, title, lede, children }: DetailLayoutProps) {
  const year = new Date().getFullYear()

  return (
    <main className="portfolio-shell">
      <header className="site-bar">
        <Link className="site-name" href="/">
          {portfolio.name}
        </Link>
        <SiteNav experienceAvailable={portfolio.experience.length !== 0} />
      </header>

      <div className="detail-head">
        <p className="kicker">{kicker}</p>
        <h1 className="detail-title">{title}</h1>
        <p className="detail-lede">{lede}</p>
      </div>

      <article className="panel detail-body">{children}</article>

      <footer className="page-footer">
        <span>
          © {year} {portfolio.name}
        </span>
        <Link className="text-link" href="/">
          Back to home
        </Link>
      </footer>
    </main>
  )
}
