import { PROFILE, DOMAINS, CERTIFICATION_CATEGORIES } from "@/data/portfolioData";
import Certifications from "./Certifications";

// About, what I'm looking for, education and certificates: the "can we hire this person?" questions in one place.
export default function About() {
  const { education, certifications, languages } = PROFILE;

  // `true` marks rows already in the hiring snapshot; phones skip them to save scrolling.
  const details = [
    ["Roles", PROFILE.openTo.join(", "), true],
    ["Work mode", `${PROFILE.workMode}, ${PROFILE.overlap}`, true],
    ["Based in", `${PROFILE.location}, ${PROFILE.timezone}`, true],
    PROFILE.employmentType && ["Employment", PROFILE.employmentType, true],
    PROFILE.noticePeriod && ["Notice period", PROFILE.noticePeriod, true],
    PROFILE.relocation && ["Relocation", PROFILE.relocation],
    languages.length > 0 && ["Languages", languages.join(", ")],
    ["Education", `${education.degree}, ${education.school}, ${education.city}, ${education.years}`],
  ].filter(Boolean);

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about">
          <div className="about-copy">
            <h2 id="about-title">I like the unglamorous, high-stakes part of software.</h2>
            <p>
              That part is making many systems agree with each other. Most of my work sits between a business and the
              platforms it depends on: property portals, CRMs, ERPs, couriers, payment gateways and, more recently,
              LLMs.
            </p>
            <p>
              Day to day that means designing data models and APIs in Laravel or Python, building the React / Next.js
              interfaces teams actually use, and writing the sync jobs, webhooks and retry logic that keep it all
              consistent in production.
            </p>
            <h3>Industries I&apos;ve shipped for</h3>
            <ul className="about-domains">
              {DOMAINS.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>

          <div className="about-facts">
            <h3>The practical details</h3>
            <dl>
              {details.map(([k, v, repeat]) => (
                <div key={k} className={repeat ? "is-repeat" : undefined}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {certifications.length > 0 && (
          <Certifications
            items={certifications}
            categories={CERTIFICATION_CATEGORIES}
            linkedin={PROFILE.linkedinCertifications}
          />
        )}
      </div>
    </section>
  );
}
