"use client";

import { useState } from "react";
import Image from "next/image";

export default function ZenaWalkVisual() {
  const [activeTab, setActiveTab] = useState("languages");
  const [selectedLang, setSelectedLang] = useState("it");

  const translations = {
    it: {
      name: "Italiano (Base / Default)",
      hero_title: "Cammina · Ascolta · Scopri",
      hero_tagline: "Tour a piedi a Genova. Indossa le cuffie e scopri la città autentica.",
      search_ph: "Cerca un itinerario o un luogo...",
      cta: "Inizia il tour",
      fallback_note: "Lingua nativa e sorgente per tutti i contenuti.",
    },
    en: {
      name: "English",
      hero_title: "Walk · Listen · Discover",
      hero_tagline: "Walking tours in Genoa. Put on your headphones and discover the authentic city.",
      search_ph: "Search an itinerary or place...",
      cta: "Start the tour",
      fallback_note: "Falls back to Italian automatically when a key is missing.",
    },
    fr: {
      name: "Français",
      hero_title: "Marchez · Écoutez · Découvrez",
      hero_tagline: "Visites à pied à Gênes. Mettez vos écouteurs et découvrez la ville authentique.",
      search_ph: "Rechercher un itinéraire ou un lieu...",
      cta: "Commencer la visite",
      fallback_note: "Repli automatique sur l'italien en cas de clé manquante.",
    },
    de: {
      name: "Deutsch",
      hero_title: "Gehen · Hören · Entdecken",
      hero_tagline: "Rundgänge zu Fuß in Genua. Kopfhörer auf und die echte Stadt entdecken.",
      search_ph: "Route oder Ort suchen...",
      cta: "Tour starten",
      fallback_note: "Automatischer Fallback auf Italienisch bei fehlenden Texten.",
    },
    es: {
      name: "Español",
      hero_title: "Camina · Escucha · Descubre",
      hero_tagline: "Tours a pie en Génova. Ponte los auriculares y descubre la ciudad auténtica.",
      search_ph: "Buscar un itinerario o lugar...",
      cta: "Iniciar el tour",
      fallback_note: "Fallback dinámico a italiano si falta la traducción.",
    },
  };

  const current = translations[selectedLang];

  return (
    <div className="blueprint">
      {/* Header bar */}
      <div className="blueprint-head">
        <div className="blueprint-title">
          <span>Multilingual Engine &amp; Cloudflare R2 Architecture</span>
        </div>

        <div className="filters" role="group" aria-label="ZenaWalk Specifications">
          <button
            type="button"
            aria-pressed={activeTab === "languages"}
            onClick={() => setActiveTab("languages")}
          >
            5-Language CMS Live Preview
          </button>
          <button
            type="button"
            aria-pressed={activeTab === "r2"}
            onClick={() => setActiveTab("r2")}
          >
            Cloudflare R2 Media CDN
          </button>
          <button
            type="button"
            aria-pressed={activeTab === "cms"}
            onClick={() => setActiveTab("cms")}
          >
            Centralized Content Architecture
          </button>
        </div>
      </div>

      {/* Main Viewport */}
      <div className="blueprint-canvas">
        {activeTab === "languages" && (
          <div className="locale">
            <div className="filters" role="group" aria-label="Preview language">
              {Object.entries(translations).map(([key, item]) => (
                <button key={key} type="button" aria-pressed={selectedLang === key} onClick={() => setSelectedLang(key)}>
                  {item.name}
                </button>
              ))}
            </div>
            <div className="locale-card" lang={selectedLang} aria-live="polite">
              <Image src="/projects/zenawalk/zenawalk-icon.png" alt="" width={40} height={40} />
              <p className="locale-title">{current.hero_title}</p>
              <p>{current.hero_tagline}</p>
              <p className="locale-ui">
                <span>{current.search_ph}</span>
                <span className="is-cta">{current.cta}</span>
              </p>
              <p className="locale-note">{current.fallback_note}</p>
            </div>
          </div>
        )}

        {activeTab === "r2" && (
          <div className="wm-blueprint-grid">
            <div className="wm-col">
              <span className="wm-col-label">Certified Guide &amp; Admin Studio</span>
              <div className="wm-node-box">
                <span className="wm-flag">Narration Uploads</span>
                <span className="wm-node-sub">High-bitrate MP3 / AAC recordings</span>
              </div>
              <div className="wm-node-box">
                <span className="wm-flag">Visual Itineraries</span>
                <span className="wm-node-sub">Hi-res landmark photography</span>
              </div>
              <div className="wm-node-box">
                <span className="wm-flag">GPX Waypoints</span>
                <span className="wm-node-sub">OpenRouteService GPS coordinate files</span>
              </div>
            </div>

            <div className="wm-col wm-col-center">
              <span className="wm-col-label">Python Boto3 Streaming Bridge</span>
              <div className="wm-core-box">
                <div className="wm-core-title">Cloudflare R2 Object Gateway</div>
                <p className="wm-core-desc">
                  S3v4 signed transfers with instant server-side object cloning (copy_object) preventing re-uploads during tour duplication and automated content validation.
                </p>
                <div className="wm-core-tags">
                  <span>Zero Egress Fees</span>
                  <span>Boto3 S3v4 Signatures</span>
                  <span>Direct Object Duplication</span>
                </div>
              </div>
            </div>

            <div className="wm-col">
              <span className="wm-col-label">Global Edge Distribution</span>
              <div className="wm-node-box brand-accent">
                <span className="wm-flag">media.zenawalk.com</span>
                <span className="wm-node-sub">Global Cloudflare edge CDN</span>
              </div>
              <div className="wm-node-box brand-accent">
                <span className="wm-flag">Sub-Second Streaming</span>
                <span className="wm-node-sub">Smooth audio playback on mobile</span>
              </div>
              <div className="wm-node-box brand-accent">
                <span className="wm-flag">Byte-Range Requests</span>
                <span className="wm-node-sub">HTTP 206 partial content seek support</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "cms" && (
          <div className="wm-blueprint-grid">
            <div className="wm-col">
              <span className="wm-col-label">Centralized Admin Portal</span>
              <div className="wm-node-box">
                <span className="wm-flag">Hero &amp; Tagline Editor</span>
                <span className="wm-node-sub">Real-time copy overrides</span>
              </div>
              <div className="wm-node-box">
                <span className="wm-flag">Theme &amp; Colors CMS</span>
                <span className="wm-node-sub">Dynamic brand hex values without CSS edits</span>
              </div>
              <div className="wm-node-box">
                <span className="wm-flag">Media &amp; Social Links</span>
                <span className="wm-node-sub">Instant background video &amp; logo swapping</span>
              </div>
            </div>

            <div className="wm-col wm-col-center">
              <span className="wm-col-label">Dynamic Localization Engine</span>
              <div className="wm-core-box">
                <div className="wm-core-title">/api/settings/public/ &amp; /api/translations/</div>
                <p className="wm-core-desc">
                  Relational tables (`zw_settings` and `zw_translations`) aggregate configuration and serve client caches. Missing language strings seamlessly fall back to Italian without layout shift.
                </p>
                <div className="wm-core-tags">
                  <span>5 Languages (IT/EN/FR/DE/ES)</span>
                  <span>Instant Database Updates</span>
                  <span>Zero Deployments Required</span>
                </div>
              </div>
            </div>

            <div className="wm-col">
              <span className="wm-col-label">End-User Application</span>
              <div className="wm-node-box brand-accent">
                <span className="wm-flag">Mobile PWA Web App</span>
                <span className="wm-node-sub">FOUC-free theme initialization</span>
              </div>
              <div className="wm-node-box brand-accent">
                <span className="wm-flag">Offline Fallback Cache</span>
                <span className="wm-node-sub">LocalStorage sync with ETag freshness</span>
              </div>
              <div className="wm-node-box brand-accent">
                <span className="wm-flag">Stripe Tour Unlock</span>
                <span className="wm-node-sub">Digital content waiver &amp; code redemption</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Specification Note */}
      <div className="blueprint-foot">
        <span>
          <strong>Genoa Tourism Platform:</strong> Engineered by Khuzemah Saeed using Python (Flask), MySQL, Cloudflare R2, and Vanilla JS, serving certified guided pedestrian tours across Genoa, Italy.
        </span>
      </div>
    </div>
  );
}
