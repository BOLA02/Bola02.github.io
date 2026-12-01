import type { Metadata } from "next"
import Link from "next/link"
import { DetailLayout } from "@/components/portfolio/detail-layout"
import { portfolio } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Experience | Abdulkameel Bolatito Amoho",
  description: "Verified professional experience.",
}

export default function ExperiencePage() {
  return (
    <DetailLayout
      kicker="In depth"
      title="Experience"
      lede="Verified professional experience only."
    >
      <section className="detail-section">
        <h2>Professional experience</h2>
        {portfolio.experience.length === 0 ? (
          <p>
            Verified professional experience has not been published yet. Project work is
            documented in the{" "}
            <Link className="text-link" href="/projects">
              projects
            </Link>{" "}
            section in the meantime.
          </p>
        ) : (
          <ul className="detail-list">
            {portfolio.experience.map((role) => (
              <li key={`${role.role}-${role.organisation}`}>
                <strong>
                  {role.role} · {role.organisation}
                </strong>
                <span className="role-period">{role.period}</span>
                <p>{role.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </DetailLayout>
  )
}
