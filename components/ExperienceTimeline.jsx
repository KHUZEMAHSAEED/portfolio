import { EXPERIENCE, IMPACT } from "@/data/portfolioData";
import SectionHeading from "./SectionHeading";
import { IconChevronDown } from "./Icons";

// "2022-08" → months since year 0, so durations can be computed without Date quirks.
function toMonths(ym) {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
}

function formatDuration(start, end) {
  const now = new Date();
  const endMonths = end ? toMonths(end) : now.getFullYear() * 12 + now.getMonth();
  const total = endMonths - toMonths(start) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  return [years && `${years} yr${years > 1 ? "s" : ""}`, months && `${months} mo${months > 1 ? "s" : ""}`]
    .filter(Boolean)
    .join(" ");
}

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="wrap">
        <SectionHeading id="experience-title" title="Six years, three companies, one thread: systems that integrate" />

        <ol className="timeline">
          {EXPERIENCE.map((role) => {
            const figures = IMPACT.filter((m) => m.company === role.company);
            return (
              <li className="timeline-item reveal" key={role.company + role.period}>
                <div className="timeline-when">
                  <span className="timeline-period">{role.period}</span>
                  <span>{formatDuration(role.start, role.end)}</span>
                </div>

                <div className="timeline-body">
                  <h3>
                    {role.title}, <span>{role.company}</span>
                  </h3>
                  <p className="timeline-location">{role.location}</p>
                  <ul className="timeline-highlights">
                    {role.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  <details className="disclosure">
                    <summary>
                      {role.projects.length} project{role.projects.length > 1 ? "s" : ""} in detail
                      <IconChevronDown size={16} />
                    </summary>
                    <div className="timeline-projects">
                      {role.projects.map((project) => (
                        <div key={project.name}>
                          <h4>{project.name}</h4>
                          <p className="timeline-stack">{project.stack.split("·").map((t) => t.trim()).join(", ")}</p>
                          <ul>
                            {project.points.map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </details>
                </div>

                {figures.length > 0 && (
                  <ul className="timeline-figures">
                    {figures.map((m) => (
                      <li key={m.label}>
                        <strong>{m.value}</strong>
                        <span>{m.label}</span>
                        <small>{m.detail}</small>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
