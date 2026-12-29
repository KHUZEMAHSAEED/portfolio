"use client";

import { useShell } from "./Shell";
import { IconDownload, IconMail, IconWhatsApp } from "./Icons";

// Thumb-reach contact actions on phones, where recruiters often first open the link.
export default function MobileActionBar({ resume, whatsapp }) {
  const { openContact } = useShell();
  return (
    <div className="mobile-bar" role="region" aria-label="Quick actions">
      <a href={resume} download="Khuzemah_Saeed_Resume.pdf">
        <IconDownload size={18} /> CV
      </a>
      <a href={whatsapp} target="_blank" rel="noreferrer">
        <IconWhatsApp size={18} /> WhatsApp
      </a>
      <button type="button" className="is-primary" onClick={openContact}>
        <IconMail size={18} /> Contact
      </button>
    </div>
  );
}
