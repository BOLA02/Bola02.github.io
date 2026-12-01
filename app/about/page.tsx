import type { Metadata } from "next"
import { DetailLayout } from "@/components/portfolio/detail-layout"
import { portfolio } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "About | Abdulkameel Bolatito Amoho",
  description: "Background, education and categorized technical expertise.",
}

export default function AboutPage() {
  return (
    <DetailLayout
      kicker="In depth"
      title="About"
      lede="Background, education and the technical areas I work in."
    >
      <section className="detail-section">
        <h2>Background</h2>
        <p>{portfolio.summary}</p>
        <p>
          I enjoy work that sits close to real operations: interfaces people use daily, APIs that
          other systems depend on, and deployments that need to be repeatable rather than
          improvised.
        </p>
        <p className="interests-line">
          <strong>Engineering interests:</strong> {portfolio.interests.join(" · ")}
        </p>
      </section>

      <section className="detail-section">
        <h2>Education</h2>
        <p>{portfolio.education}</p>
      </section>

      <section className="detail-section">
        <h2>Technical expertise</h2>
        <ul className="skill-list">
          {portfolio.skills.map(([label, value]) => (
            <li key={label}>
              <strong>{label}</strong>
              {value}
            </li>
          ))}
        </ul>
      </section>
    </DetailLayout>
  )
}
