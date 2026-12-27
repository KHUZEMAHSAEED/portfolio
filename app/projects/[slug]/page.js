import { notFound } from "next/navigation";
import { FEATURED_PROJECTS, PROJECT_CARDS, PROFILE } from "@/data/portfolioData";
import { SITE_URL } from "@/lib/site";
import ProjectPage from "@/components/ProjectPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.id === slug);
  if (!project) return {};

  const card = PROJECT_CARDS[slug] || {};
  const title = `${card.name || project.title} | ${PROFILE.name}`;
  const description = card.oneLiner || project.shortDescription;
  const url = `/projects/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, type: "article", url, siteName: `${PROFILE.name} — Portfolio` },
    twitter: { card: "summary_large_image", creator: "@KhuzemahSaeed", title, description },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const index = FEATURED_PROJECTS.findIndex((p) => p.id === slug);
  if (index === -1) notFound();

  const count = FEATURED_PROJECTS.length;
  const toLink = (p) => ({ id: p.id, name: PROJECT_CARDS[p.id]?.name || p.title });
  const current = toLink(FEATURED_PROJECTS[index]);

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ["Home", SITE_URL],
      ["Case studies", `${SITE_URL}/projects`],
      [current.name, `${SITE_URL}/projects/${slug}`],
    ].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <ProjectPage
        project={FEATURED_PROJECTS[index]}
        previous={toLink(FEATURED_PROJECTS[(index - 1 + count) % count])}
        next={toLink(FEATURED_PROJECTS[(index + 1) % count])}
      />
    </>
  );
}
