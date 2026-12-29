"use client";

import { useState } from "react";

export default function Capabilities({ skills, primary }) {
  const core = new Set(primary);
  const views = [
    { id: "all", label: "Everything", count: skills.reduce((n, s) => n + s.items.length, 0) },
    { id: "core", label: "Primary only", count: primary.length },
  ];
  const [view, setView] = useState("all");

  return (
    <section id="skills" className="section section-tint" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="section-heading">
          <h2 id="skills-title">Technical toolkit</h2>
          <div className="section-heading-side">
            <p>
              <strong>Bold</strong> is what I use as a primary tool. The rest is working knowledge.
            </p>
            <div className="filters" role="group" aria-label="Filter skills">
              {views.map((v) => (
                <button key={v.id} type="button" aria-pressed={view === v.id} onClick={() => setView(v.id)}>
                  {v.label} <span>{v.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <dl className="skills">
          {skills.map((s) => {
            const items = view === "core" ? s.items.filter((i) => core.has(i)) : s.items;
            if (!items.length) return null;
            return (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{core.has(item) ? <strong>{item}</strong> : item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
