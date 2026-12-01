import Link from "next/link"
import { portfolio } from "@/lib/portfolio-data"
import { InDepthLink } from "./in-depth-link"
import { ProfileAvatar } from "./profile-avatar"
import { SiteNav } from "./site-nav"
import { SocialLinks } from "./social-links"

export function Portfolio() {
  const year = new Date().getFullYear()
  const featured = portfolio.projects.slice(0, 3)
  const hasExperience = portfolio.experience.length !== 0
  const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

  return (
    <main className="portfolio-shell">
      <header className="page-header">
        <h1>{portfolio.name}</h1>
        <p className="intro-line">
          Hi! I&apos;m a <strong>Software Engineer</strong>, building reliable software from interface to infrastructure.
        </p>
      </header>

      <SiteNav experienceAvailable={hasExperience} />

      <article className="panel">
        <div className="hero">
          <div className="hero-rail">
            <ProfileAvatar name={portfolio.name} />
            <SocialLinks links={portfolio.links} />
          </div>
          <div className="hero-copy">
            {portfolio.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <InDepthLink href="/about" srLabel="Read more about Abdulkameel" />
          </div>
        </div>

        <div className="overview">
          <section aria-labelledby="work-heading">
            <h2 className="section-label" id="work-heading">
              Selected projects
            </h2>
            <ul className="featured">
              {featured.map((project) => {
                const external = project.links?.find((link) => link.href.startsWith("http"))
                const href = external ? external.href : `/projects#${slugify(project.name)}`
                const title = (
                  <a
                    className="project-title-link"
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                  >
                    {project.name}
                    {external && (
                      <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false">
                        <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </a>
                )
                return (
                  <li key={project.name}>
                    <h3>{title}</h3>
                    <p>{project.description}</p>
                  </li>
                )
              })}
            </ul>
            <InDepthLink href="/projects" srLabel="See all projects in depth" />
          </section>

          <section aria-labelledby="cloud-heading">
            <h2 className="section-label" id="cloud-heading">
              Cloud &amp; infrastructure
            </h2>
            <p className="cloud-summary">{portfolio.cloudSummary}</p>
            <InDepthLink href="/infrastructure" srLabel="See infrastructure work in depth" />
          </section>
        </div>

        <footer className="footer">
          <span>
            © {year} {portfolio.name}
          </span>
          <span>
            <Link href="/projects">Projects</Link> · <Link href="/infrastructure">Infrastructure</Link>
          </span>
        </footer>
      </article>
    </main>
  )
}
