"use client";

import { useState } from "react";
import { IconArrowUpRight, IconChevronDown } from "./Icons";

function Attribution({ rec }) {
  return (
    <figcaption>
      <strong>{rec.name}</strong>
      <span>{rec.headline}</span>
      <span>
        {rec.relationship}, {rec.date}
      </span>
    </figcaption>
  );
}

function FullText({ rec }) {
  return (
    <details className="disclosure">
      <summary>
        Read full recommendation <IconChevronDown size={15} />
      </summary>
      {rec.full.map((p) => (
        <p key={p.slice(0, 24)}>{p}</p>
      ))}
    </details>
  );
}

// Quotes shown beside the featured one before the "Show more" toggle.
const INITIAL_VISIBLE = 3;

export default function Testimonials({ items, linkedin, linkedinCount = 0 }) {
  const [showAll, setShowAll] = useState(false);
  if (!items.length) return null;

  const [featured, ...rest] = items;
  const managers = items.filter((r) => r.managed).length;
  const total = Math.max(linkedinCount, items.length);
  const visible = showAll ? rest : rest.slice(0, INITIAL_VISIBLE);
  const hidden = rest.length - INITIAL_VISIBLE;

  return (
    <section id="recommendations" className="section section-panel" aria-labelledby="recs-title">
      <div className="wrap recs">
        <div className="recs-lead">
          <h2 id="recs-title">What managers and teammates say</h2>
          <figure className="rec-featured">
            <blockquote>&ldquo;{featured.pull}&rdquo;</blockquote>
            <Attribution rec={featured} />
            <FullText rec={featured} />
          </figure>
          <p className="recs-note">
            {total} recommendations on LinkedIn
            {managers ? `, including ${managers} from direct managers` : ""}. Quoted word for word.{" "}
            <a
              className="text-link"
              href={`${linkedin}details/recommendations/`}
              target="_blank"
              rel="noreferrer"
            >
              Verify on LinkedIn <IconArrowUpRight size={15} />
            </a>
          </p>
        </div>

        <div>
          <div className="recs-list" id="rec-list">
            {visible.map((rec) => (
              <figure key={rec.name}>
                <blockquote>&ldquo;{rec.pull}&rdquo;</blockquote>
                <Attribution rec={rec} />
                <FullText rec={rec} />
              </figure>
            ))}
          </div>
          {hidden > 0 && (
            <button
              type="button"
              className="btn btn-outline"
              aria-expanded={showAll}
              aria-controls="rec-list"
              onClick={() => setShowAll((v) => !v)}
            >
              {showAll ? "Show fewer" : `Show ${hidden} more`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
