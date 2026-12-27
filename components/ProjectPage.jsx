"use client";

import { useState } from "react";
import Link from "next/link";
import { PROJECT_CARDS } from "@/data/portfolioData";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import CaseStudy from "./CaseStudy";
import ContactModal from "./ContactModal";
import LightboxModal from "./LightboxModal";
import MobileActionBar from "./MobileActionBar";

export default function ProjectPage({ project, previous, next }) {
  const [currentTab, setCurrentTab] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const openContact = () => setContactOpen(true);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader onOpenContact={openContact} />

      <main id="main">
        <div className="wrap case-page">
          <nav className="breadcrumbs" aria-label="Breadcrumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/projects">Case studies</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{PROJECT_CARDS[project.id]?.name || project.title}</span>
          </nav>

          <CaseStudy
            project={project}
            currentTab={currentTab}
            onTabChange={setCurrentTab}
            onOpenLightbox={() => setLightboxOpen(true)}
            standalone
          />

          <nav className="case-pager" aria-label="More case studies">
            <Link href={`/projects/${previous.id}`}>
              <span>Previous case study</span>
              {previous.name}
            </Link>
            <Link href={`/projects/${next.id}`} className="is-next">
              <span>Next case study</span>
              {next.name}
            </Link>
          </nav>
        </div>
      </main>

      <SiteFooter onOpenContact={openContact} />
      <MobileActionBar onOpenContact={openContact} />

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      <LightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        items={project.gallery}
        currentIndex={currentTab}
        onNavigate={setCurrentTab}
      />
    </>
  );
}
