import type { Metadata } from "next"
import { DetailLayout } from "@/components/portfolio/detail-layout"
import { portfolio } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Infrastructure | Abdulkameel Bolatito Amoho",
  description: "AWS, Docker, Linux, database deployment and CI/CD experience.",
}

export default function InfrastructurePage() {
  return (
    <DetailLayout
      kicker="In depth"
      title="Infrastructure"
      lede="Detailed cloud, deployment and server experience."
    >
      <section className="detail-section">
        <h2>Cloud &amp; infrastructure</h2>
        <p>{portfolio.cloudSummary}</p>
        <ul className="detail-list">
          {portfolio.cloudExperience.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="detail-section">
        <h2>Deployment practice</h2>
        <p>
          My deployment work follows a simple pattern: configure the server and database once,
          script the repeatable parts, then verify the running application with health checks.
          Docker keeps environments isolated, Nginx handles routing and HTTPS, and CI/CD keeps
          builds consistent between local and production.
        </p>
      </section>
    </DetailLayout>
  )
}
