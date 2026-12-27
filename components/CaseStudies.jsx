"use client";

import CaseStudy from "./CaseStudy";

export default function CaseStudies({ projects = [], galleryTabs = {}, onTabChange, onOpenLightbox }) {
  return (
    <section id="cases" className="cases" aria-label="Case studies">
      <div className="wrap">
        <div className="case-list">
          {projects.map((proj) => (
            <CaseStudy
              key={proj.id}
              project={proj}
              currentTab={galleryTabs[proj.id] || 0}
              onTabChange={(index) => onTabChange(proj.id, index)}
              onOpenLightbox={onOpenLightbox}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
