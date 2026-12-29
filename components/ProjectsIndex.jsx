"use client";

import { useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";
import { IconClose, IconSearch } from "./Icons";

export default function ProjectsIndex({ projects, categories }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => (category === "all" || p.category === category) && (!q || p.search.includes(q)));
  }, [projects, category, query]);

  const filtered = category !== "all" || query;
  const reset = () => {
    setCategory("all");
    setQuery("");
  };

  return (
    <>
      <div className="archive-tools">
        <label className="search">
          <IconSearch size={18} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by tech, e.g. FastAPI"
            aria-label="Search case studies"
          />
          {query && (
            <button type="button" className="icon-btn" onClick={() => setQuery("")} aria-label="Clear search">
              <IconClose size={16} />
            </button>
          )}
        </label>
        <div className="filters" role="group" aria-label="Filter by industry">
          {categories.map((c) => (
            <button key={c.id} type="button" aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>
              {c.label} <span>{c.id === "all" ? projects.length : projects.filter((p) => p.category === c.id).length}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="archive-count" aria-live="polite">
        Showing {results.length} of {projects.length}
        {filtered && (
          <button type="button" className="text-link" onClick={reset}>
            Reset filters
          </button>
        )}
      </p>

      {results.length > 0 ? (
        <div className="archive-grid">
          {results.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              heading="h2"
              priority={i === 0}
              sizes="(max-width: 760px) 100vw, 600px"
            />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>No case studies match{query ? ` “${query}”` : ""}</h2>
          <p>Try a different technology or clear the filters.</p>
          <button type="button" className="btn btn-primary" onClick={reset}>
            Show all projects
          </button>
        </div>
      )}
    </>
  );
}
