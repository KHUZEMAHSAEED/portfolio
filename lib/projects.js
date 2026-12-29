import { FEATURED_PROJECTS, PROJECT_CARDS } from "@/data/portfolioData";

export const projectName = (p) => PROJECT_CARDS[p.id]?.name || p.title;
// "WiseMarket — 4-Country Marketplace" → "WiseMarket", for places where only a short link fits.
export const shortName = (p) => projectName(p).split(" — ")[0];
export const stackOf = (p) => p.stack.split("·").map((t) => t.trim());
export const findProject = (id) => FEATURED_PROJECTS.find((p) => p.id === id);

// Trimmed shape for cards, so client components don't receive whole case studies.
export function toCard(p) {
  const card = PROJECT_CARDS[p.id] || {};
  return {
    id: p.id,
    category: p.category,
    domain: p.domain,
    role: p.role,
    name: projectName(p),
    oneLiner: card.oneLiner || p.shortDescription,
    outcome: card.outcome || "",
    stack: stackOf(p).slice(0, 5),
    image: p.previewImage,
    metric: p.metrics[0],
    gallery: p.gallery || [],
    liveUrl: p.liveUrl || null,
    repo: p.repo || null,
  };
}
