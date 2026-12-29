import { PROJECT_CARDS } from "@/data/portfolioData";
import { projectName, stackOf } from "@/lib/projects";
import Gallery from "./Gallery";
import ProjectTitle from "./ProjectTitle";
import WiseMarketVisual from "./WiseMarketVisual";
import ZenaWalkVisual from "./ZenaWalkVisual";
import CrediPostVisual from "./CrediPostVisual";
import { IconArrowUpRight, IconGitHub } from "./Icons";

const VISUALS = { zenawalk: ZenaWalkVisual, wisemarket: WiseMarketVisual, crediblock: CrediPostVisual };

export default function CaseStudy({ project: p }) {
  const name = projectName(p);
  const card = PROJECT_CARDS[p.id] || {};
  const Visual = VISUALS[p.id];
  const hasGallery = p.gallery?.length > 0;

  return (
    <article className="case">
      <header className="case-head">
        <div>
          <p className="project-domain">{p.domain}</p>
          <h1>
            <ProjectTitle name={name} />
          </h1>
        </div>
        <div className="case-intro">
          <p>{card.oneLiner || p.shortDescription}</p>
          {(p.liveUrl || p.repo) && (
            <div className="btn-row">
              {p.liveUrl && (
                <a className="btn btn-primary" href={p.liveUrl} target="_blank" rel="noreferrer">
                  Visit {new URL(p.liveUrl).hostname} <IconArrowUpRight size={16} />
                </a>
              )}
              {p.repo && (
                <a className={`btn ${p.liveUrl ? "btn-outline" : "btn-primary"}`} href={p.repo} target="_blank" rel="noreferrer">
                  <IconGitHub size={17} /> View source
                </a>
              )}
            </div>
          )}
        </div>
      </header>

      {hasGallery ? <Gallery items={p.gallery} name={name} ratio={p.galleryRatio} /> : Visual && <Visual />}

      <dl className="case-metrics">
        {p.metrics.map((m) => (
          <div key={m.label}>
            <dt>{m.label}</dt>
            <dd>{m.num}</dd>
          </div>
        ))}
      </dl>

      <div className="case-body">
        <dl className="case-facts">
          <div>
            <dt>My role</dt>
            <dd>{p.role}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>
              <ul>
                {stackOf(p).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
        <div className="case-text">
          <section>
            <h2>The problem</h2>
            <p>{p.problem}</p>
          </section>
          <section>
            <h2>What I built</h2>
            <p>{p.solution}</p>
          </section>
          {p.security && (
            <section>
              <h2>Security</h2>
              <p>{p.security}</p>
            </section>
          )}
          <section>
            <h2>The whole system</h2>
            <p>{p.summary}</p>
          </section>
        </div>
      </div>

      {hasGallery && Visual && <Visual />}
    </article>
  );
}
