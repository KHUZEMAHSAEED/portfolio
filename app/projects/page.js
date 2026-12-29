import Link from "next/link";
import { FEATURED_PROJECTS, PROJECT_CATEGORIES } from "@/data/portfolioData";
import { toCard } from "@/lib/projects";
import PageShell from "@/components/PageShell";
import ProjectsIndex from "@/components/ProjectsIndex";
import { AssistantButton } from "@/components/Shell";

export default function ProjectsPage() {
  const projects = FEATURED_PROJECTS.map((p) => ({
    ...toCard(p),
    search: [p.title, p.domain, p.role, p.stack, p.summary, p.problem, p.solution].join(" ").toLowerCase(),
  }));

  return (
    <PageShell>
      <section className="archive">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label="Breadcrumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Case studies</span>
          </nav>
          <h1>{projects.length} projects, in detail</h1>
          <p className="archive-lead">
            The problem, what I built, the stack and the result for each project, with screenshots from the systems
            themselves.
          </p>
          <ProjectsIndex projects={projects} categories={PROJECT_CATEGORIES} />
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap cta-band">
          <div>
            <h2>Want the short version?</h2>
            <p>The homepage is the two-minute overview: experience, skills and availability.</p>
          </div>
          <div className="btn-row">
            <Link href="/" className="btn btn-outline">
              Back to overview
            </Link>
            <AssistantButton className="btn btn-primary">Ask a question</AssistantButton>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
