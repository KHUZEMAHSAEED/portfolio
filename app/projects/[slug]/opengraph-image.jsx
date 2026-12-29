import { ImageResponse } from "next/og";
import { FEATURED_PROJECTS, PROJECT_CARDS, PROFILE } from "@/data/portfolioData";

export const alt = "Case study by Khuzemah Saeed";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((p) => ({ slug: p.id }));
}

// Link-preview image for each case study, in the same style as the homepage one.
export default async function Image({ params }) {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.id === slug);
  if (!project) return new Response("Not found", { status: 404 });

  const card = PROJECT_CARDS[slug] || {};
  const stack = project.stack.split("·").map((t) => t.trim()).slice(0, 4);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#DEDEDD",
          padding: "64px 80px",
          color: "#1D1014",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#463A3E" }}>{project.domain}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 64, fontWeight: 700, letterSpacing: "-2px", lineHeight: 1.1 }}>
            {card.name || project.title}
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 32, color: "#6E1A2E" }}>{card.outcome || ""}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 24 }}>
          <div style={{ display: "flex", color: "#463A3E" }}>{stack.join("  ·  ")}</div>
          <div style={{ display: "flex", fontWeight: 700 }}>{PROFILE.name}</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
