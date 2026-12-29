import Link from "next/link";
import ProjectMedia from "./ProjectMedia";
import ProjectTitle from "./ProjectTitle";
import { ScreenshotsButton } from "./Shell";
import { IconArrowUpRight, IconGitHub, IconZoom } from "./Icons";

// `layout` is "row" (media beside text) or "stack". `flip` puts the media first in a row.
export default function ProjectCard({ project, layout = "stack", flip = false, sizes, priority, heading: H = "h3", className = "" }) {
  return (
    <article className={`project is-${layout} ${flip ? "is-flipped" : ""} ${className}`} id={`case-${project.id}`}>
      <Link href={`/projects/${project.id}`} className="project-media" tabIndex={-1} aria-hidden="true">
        <ProjectMedia project={project} sizes={sizes} priority={priority} />
      </Link>
      <div className="project-body">
        <p className="project-domain">{project.domain}</p>
        <H className="project-title">
          <Link href={`/projects/${project.id}`}>
            <ProjectTitle name={project.name} />
          </Link>
        </H>
        <p className="project-desc">{project.oneLiner}</p>
        {project.outcome && <p className="project-outcome">{project.outcome}</p>}
        <dl className="project-meta">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
        </dl>
        {(project.gallery.length > 0 || project.liveUrl || project.repo) && (
          <div className="project-links">
            {project.gallery.length > 0 && (
              <ScreenshotsButton items={project.gallery} name={project.name}>
                <IconZoom size={16} /> {project.gallery.length} screenshot{project.gallery.length > 1 ? "s" : ""}
              </ScreenshotsButton>
            )}
            {project.liveUrl && (
              <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                Live site <IconArrowUpRight size={15} />
              </a>
            )}
            {project.repo && (
              <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">
                <IconGitHub size={16} /> Code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
