import Link from "next/link";
import { FEATURED_PROJECTS, HOMEPAGE_PROJECTS } from "@/data/portfolioData";
import { findProject, toCard } from "@/lib/projects";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import { IconArrowRight } from "./Icons";

// Repeating rhythm: one full-width project, then an uneven pair.
const SLOTS = [
  { layout: "row", className: "span-full", sizes: "(max-width: 960px) 100vw, 780px" },
  { layout: "stack", className: "span-wide", sizes: "(max-width: 760px) 100vw, 720px" },
  { layout: "stack", className: "span-narrow is-offset", sizes: "(max-width: 760px) 100vw, 500px" },
  { layout: "row", flip: true, className: "span-full", sizes: "(max-width: 960px) 100vw, 780px" },
  { layout: "stack", className: "span-narrow is-offset", sizes: "(max-width: 760px) 100vw, 500px" },
  { layout: "stack", className: "span-wide", sizes: "(max-width: 760px) 100vw, 720px" },
];

export default function SelectedWork() {
  const projects = HOMEPAGE_PROJECTS.map(findProject).filter(Boolean).map(toCard);

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHeading
          id="work-title"
          title="Platforms built for real business problems"
          lead="Each one is a full case study, with live links and source code where they're public."
        />
        <div className="work-grid">
          {projects.map((project, i) => {
            const slot = SLOTS[i % SLOTS.length];
            return <ProjectCard key={project.id} project={project} {...slot} className={`${slot.className} reveal`} />;
          })}
        </div>
        <div className="work-more">
          <p>
            Also: a secure WordPress publishing plugin, a Moodle-based academy, peer-to-peer logistics and course
            subscriptions.
          </p>
          <Link href="/projects" className="btn btn-outline">
            All {FEATURED_PROJECTS.length} case studies <IconArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
