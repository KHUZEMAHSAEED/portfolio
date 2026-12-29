import { INTEGRATIONS_DATA, NODES, SYSTEMS } from "@/data/portfolioData";
import { findProject, shortName } from "@/lib/projects";
import SystemsPanel from "./SystemsPanel";

// Plugins and storage APIs are left off so the list reads as business platforms.
const HIDDEN = new Set(["gdrive", "events-calendar", "woo-sub", "moodle"]);

export default function Systems() {
  const items = SYSTEMS.map(({ node, project, proof }) => {
    const n = NODES.find((x) => x.id === node);
    const p = project && findProject(project);
    return {
      id: n.id,
      label: n.label,
      role: n.role,
      stack: n.stack.split("·").map((t) => t.trim()).join(", "),
      proof: proof || n.impact,
      project: p ? { id: p.id, name: shortName(p) } : null,
    };
  });

  return (
    <section id="systems" className="section section-panel" aria-labelledby="systems-title">
      <div className="wrap">
        <div className="section-heading">
          <h2 id="systems-title">What I&apos;ve wired together</h2>
          <div className="section-heading-side">
            <p>Pick a system to see how it was connected and where it runs.</p>
          </div>
        </div>
        <SystemsPanel items={items} />
        <p className="systems-all">
          <strong>In production with</strong>{" "}
          {INTEGRATIONS_DATA.filter((p) => !HIDDEN.has(p.id)).map((p) => p.name).join(", ")}.
        </p>
      </div>
    </section>
  );
}
