import type { Metadata } from "next"
import { DetailLayout } from "@/components/portfolio/detail-layout"
import { portfolio } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Projects | Abdulkameel Bolatito Amoho",
  description: "Complete project information and engineering contributions.",
}

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

export default function ProjectsPage() {
  return (
    <DetailLayout
      kicker="In depth"
      title="Projects"
      lede="The full project list, including engineering contributions, stack and links."
    >
      <section className="detail-section">
        <ul className="project-list">
          {portfolio.projects.map((project) => {
            const external = project.links?.find((link) => link.href.startsWith("http"))
            const title = external ? (
              <a
                className="project-title-link"
                href={external.href}
                target="_blank"
                rel="noreferrer"
              >
                {project.name}
                <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" focusable="false">
                  <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ) : (
              <a className="project-title-link" href={`#${slugify(project.name)}`}>
                {project.name}
              </a>
            )
            return (
              <li className="project" key={project.name} id={slugify(project.name)}>
                <p className="project-type">{project.category}</p>
                <h3>{title}</h3>
                <p>{project.description}</p>
                <ul className="detail-list">
                  {project.contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="technologies">
                  <strong>Stack:</strong> {project.technologies.join(", ")}
                </p>
                {project.links && (
                  <div className="text-links">
                    {project.links.map((link) => (
                      <a
                        className="text-link"
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </section>
    </DetailLayout>
  )
}