import Link from "next/link";
import PageShell from "./PageShell";
import CaseStudy from "./CaseStudy";
import ProjectMedia from "./ProjectMedia";
import ProjectTitle from "./ProjectTitle";
import { projectName, toCard } from "@/lib/projects";
import { IconArrowRight } from "./Icons";

export default function ProjectPage({ project, previous, next }) {
  return (
    <PageShell>
      <div className="wrap case-page">
        <nav className="breadcrumbs" aria-label="Breadcrumbs">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/projects">Case studies</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{projectName(project)}</span>
        </nav>

        <CaseStudy project={project} />

        <nav className="case-pager" aria-label="More case studies">
          <Link href={`/projects/${next.id}`} className="case-next">
            <span className="case-next-text">
              <span>Next case study</span>
              <strong>
                <ProjectTitle name={projectName(next)} />
              </strong>
              <IconArrowRight size={26} />
            </span>
            <ProjectMedia project={toCard(next)} sizes="(max-width: 760px) 100vw, 560px" />
          </Link>
          <Link href={`/projects/${previous.id}`} className="text-link">
            Previous: {projectName(previous)}
          </Link>
        </nav>
      </div>
    </PageShell>
  );
}
