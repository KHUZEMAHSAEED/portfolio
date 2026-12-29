"use client";

import { useState } from "react";
import { IconArrowUpRight } from "./Icons";

const INITIAL_VISIBLE = 6;

export default function Certifications({ items, categories, linkedin }) {
  const [category, setCategory] = useState("All");
  const [expanded, setExpanded] = useState(false);

  const inCategory = (c) => (c === "All" ? items : items.filter((i) => i.category === c));
  const matches = inCategory(category);
  const collapsible = category === "All" && matches.length > INITIAL_VISIBLE;
  const visible = collapsible && !expanded ? matches.slice(0, INITIAL_VISIBLE) : matches;

  return (
    <div className="certs">
      <div className="certs-head">
        <h3>{items.length} Anthropic certificates</h3>
        <a className="text-link" href={linkedin} target="_blank" rel="noreferrer">
          View all on LinkedIn <IconArrowUpRight size={15} />
        </a>
        <div className="filters" role="group" aria-label="Filter certificates">
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c} <span>{inCategory(c).length}</span>
            </button>
          ))}
        </div>
      </div>

      <ul className={`certs-list ${collapsible && !expanded ? "is-collapsed" : ""}`} id="cert-list">
        {visible.map((c) => (
          <li key={c.name}>
            <h4>{c.name}</h4>
            <p>
              {c.tag}, {c.year}
            </p>
            <p className="certs-links">
              {c.url && (
                <a href={c.url} target="_blank" rel="noreferrer" aria-label={`Verify ${c.name}`}>
                  Verify
                </a>
              )}
              {c.pdf && (
                <a href={c.pdf} target="_blank" rel="noreferrer" aria-label={`${c.name} certificate PDF`}>
                  PDF
                </a>
              )}
            </p>
          </li>
        ))}
      </ul>

      {collapsible && (
        <button
          type="button"
          className="btn btn-outline"
          aria-expanded={expanded}
          aria-controls="cert-list"
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? "Show fewer" : `Show all ${matches.length}`}
        </button>
      )}
    </div>
  );
}
