import Link from "next/link";
import { PROCESS, SERVICES } from "@/data/portfolioData";
import { findProject, shortName } from "@/lib/projects";
import SectionHeading from "./SectionHeading";

export default function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="wrap">
        <SectionHeading id="services-title" title="What you can hand me" />
        <ul className="services">
          {SERVICES.map((s) => (
            <li key={s.title} className="reveal">
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <p className="services-proof">
                <span>Seen in</span>
                {s.projects.map(findProject).filter(Boolean).map((p) => (
                  <Link key={p.id} href={`/projects/${p.id}`}>
                    {shortName(p)}
                  </Link>
                ))}
              </p>
            </li>
          ))}
        </ul>

        <h3 className="process-title">How a project runs</h3>
        <ol className="process">
          {PROCESS.map((step) => (
            <li key={step.title}>
              <h4>{step.title}</h4>
              <p>{step.body}</p>
              <p className="process-example">{step.example}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
