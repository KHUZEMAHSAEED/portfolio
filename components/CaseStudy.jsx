"use client";

import Image from "next/image";
import Link from "next/link";
import { PROJECT_CARDS } from "@/data/portfolioData";
import WiseMarketVisual from "./WiseMarketVisual";
import ZenaWalkVisual from "./ZenaWalkVisual";
import CrediPostVisual from "./CrediPostVisual";
import { IconArrowUpRight, IconGitHub, IconGlobe, IconZoom } from "./Icons";

// Gallery tab labels in the data lead with an emoji; the redesigned UI is text-only.
const cleanLabel = (label) => label.replace(/^[^\p{L}\p{N}]+/u, "");

// One case study. Used in the /projects list and, with `standalone`, as the body of its own page.
export default function CaseStudy({ project: proj, currentTab = 0, onTabChange, onOpenLightbox, standalone = false }) {
  const card = PROJECT_CARDS[proj.id] || {};
  const activeItem = proj.gallery?.[currentTab] || proj.gallery?.[0];
  const Subheading = standalone ? "h2" : "h3";

  return (
    <article className="case" id={`case-${proj.id}`}>
      <header className="case-head">
        <p className="work-domain">{proj.domain}</p>
        {standalone ? (
          <h1 className="case-title">{card.name || proj.title}</h1>
        ) : (
          <h2 className="case-title">
            <Link href={`/projects/${proj.id}`}>{card.name || proj.title}</Link>
          </h2>
        )}
        <p className="case-summary">{proj.summary}</p>
        <dl className="case-meta">
          <div>
            <dt>Role</dt>
            <dd>{proj.role}</dd>
          </div>
          {proj.liveUrl && (
            <div>
              <dt>Live site</dt>
              <dd>
                <a className="text-link" href={proj.liveUrl} target="_blank" rel="noreferrer">
                  <IconGlobe size={16} /> {proj.liveUrl.replace(/^https?:\/\//, "")}
                  <IconArrowUpRight size={14} />
                </a>
              </dd>
            </div>
          )}
          {proj.repo && (
            <div>
              <dt>Source</dt>
              <dd>
                <a className="text-link" href={proj.repo} target="_blank" rel="noreferrer">
                  <IconGitHub size={16} /> {proj.repo.replace("https://github.com/", "")}
                </a>
              </dd>
            </div>
          )}
          <div>
            <dt>Stack</dt>
            <dd>
              <ul className="chip-list">
                {proj.stack.split("·").map((t) => (
                  <li key={t.trim()} className="chip">
                    {t.trim()}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </header>

      <div className="case-columns">
        <div className="case-col">
          <Subheading>The problem</Subheading>
          <p>{proj.problem}</p>
        </div>
        <div className="case-col">
          <Subheading>What I built</Subheading>
          <p>{proj.solution}</p>
        </div>
        {proj.security && (
          <div className="case-col case-col-wide">
            <Subheading>Security</Subheading>
            <p>{proj.security}</p>
          </div>
        )}
      </div>

      <ul className="case-metrics">
        {proj.metrics.map((m) => (
          <li key={m.label}>
            <span className="case-metric-num">{m.num}</span>
            <span className="case-metric-lbl">{m.label}</span>
          </li>
        ))}
      </ul>

      {activeItem && (
        <div className="gallery">
          {proj.gallery.length > 1 && (
            <div className="gallery-tabs" role="tablist" aria-label={`${card.name || proj.title} screenshots`}>
              {proj.gallery.map((item, gIdx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={currentTab === gIdx}
                  className={`gallery-tab ${currentTab === gIdx ? "active" : ""}`}
                  onClick={() => onTabChange(gIdx)}
                >
                  {cleanLabel(item.tabLabel)}
                </button>
              ))}
            </div>
          )}

          {/* With several screenshots, one fixed ratio per gallery stops the page jumping between tabs. */}
          <figure
            className={`gallery-figure ${proj.gallery.length > 1 ? "is-steady" : ""}`}
            style={proj.galleryRatio ? { "--gallery-ratio": proj.galleryRatio } : undefined}
          >
            <button
              type="button"
              className="gallery-frame"
              onClick={() => onOpenLightbox(proj.gallery, currentTab)}
              aria-label={`Enlarge screenshot: ${activeItem.title}`}
            >
              <span className="browser-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <Image
                src={activeItem.src}
                alt={activeItem.title || "Project screenshot"}
                width={1200}
                height={750}
                className={`gallery-img ${activeItem.fit === "contain" ? "is-contained" : ""}`}
                sizes="(max-width: 768px) 100vw, (max-width: 1240px) 90vw, 1100px"
              />
              <span className="work-media-hint">
                <IconZoom size={15} /> Enlarge
              </span>
            </button>
            {/* All captions share one grid cell, so the space always fits the longest. */}
            <figcaption>
              {proj.gallery.map((item) => (
                <span
                  key={item.id}
                  className={`gallery-caption ${item.id === activeItem.id ? "is-active" : ""}`}
                  aria-hidden={item.id !== activeItem.id}
                >
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </span>
              ))}
            </figcaption>
          </figure>
        </div>
      )}

      {proj.id === "zenawalk" && <ZenaWalkVisual />}
      {proj.id === "wisemarket" && <WiseMarketVisual />}
      {proj.id === "crediblock" && <CrediPostVisual />}
    </article>
  );
}
