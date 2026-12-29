"use client";

import { PROFILE } from "@/data/portfolioData";
import Dialog from "./Dialog";
import ContactForm from "./ContactForm";
import CopyButton from "./CopyButton";
import { IconClose, IconMail, IconWhatsApp } from "./Icons";

export default function ContactModal({ isOpen, onClose }) {
  return (
    <Dialog isOpen={isOpen} onClose={onClose} className="contact-dialog" aria-labelledby="contact-dialog-title">
      <div className="dialog-head">
        <div>
          <h2 id="contact-dialog-title">Get in touch</h2>
          <p>Roles, interviews or a quick intro call. Send a note and I&apos;ll get back to you.</p>
        </div>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close contact dialog">
          <IconClose size={20} />
        </button>
      </div>
      <ul className="contact-direct">
        <li>
          <IconMail size={17} />
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          <CopyButton text={PROFILE.email} label="email" />
        </li>
        <li>
          <IconWhatsApp size={17} />
          <a href={PROFILE.whatsapp} target="_blank" rel="noreferrer">
            {PROFILE.phone}
          </a>
          <CopyButton text={PROFILE.phone} label="phone" />
        </li>
      </ul>
      <ContactForm email={PROFILE.email} onDone={onClose} />
    </Dialog>
  );
}
