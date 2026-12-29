"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import dynamic from "next/dynamic";

// Overlays are only downloaded the first time someone opens one.
const ContactModal = dynamic(() => import("./ContactModal"), { ssr: false });
const RecruiterDrawer = dynamic(() => import("./RecruiterDrawer"), { ssr: false });
const LightboxModal = dynamic(() => import("./LightboxModal"), { ssr: false });

const ShellContext = createContext(null);
export const useShell = () => useContext(ShellContext);

// Holds the contact dialog, recruiter Q&A and screenshot viewer for every page.
export default function Shell({ children }) {
  const [active, setActive] = useState(null);
  // Once opened, a panel stays mounted so a half-written message or chat survives closing it.
  const [used, setUsed] = useState({});
  const [lightbox, setLightbox] = useState({ items: [], index: 0, onNavigate: null });

  const open = useCallback((name) => {
    setUsed((u) => ({ ...u, [name]: true }));
    setActive(name);
  }, []);
  const close = useCallback(() => setActive(null), []);

  const value = useMemo(
    () => ({
      openContact: () => open("contact"),
      openAssistant: () => open("assistant"),
      openLightbox: (items, index = 0, onNavigate = null) => {
        setLightbox({ items, index, onNavigate });
        open("lightbox");
      },
    }),
    [open]
  );

  const navigate = useCallback(
    (index) => {
      setLightbox((s) => ({ ...s, index }));
      lightbox.onNavigate?.(index);
    },
    [lightbox]
  );

  return (
    <ShellContext.Provider value={value}>
      {children}
      {used.contact && <ContactModal isOpen={active === "contact"} onClose={close} />}
      {used.assistant && <RecruiterDrawer isOpen={active === "assistant"} onClose={close} />}
      {used.lightbox && (
        <LightboxModal
          isOpen={active === "lightbox"}
          onClose={close}
          items={lightbox.items}
          currentIndex={lightbox.index}
          onNavigate={navigate}
        />
      )}
    </ShellContext.Provider>
  );
}

export function ContactButton({ className = "btn btn-primary", children }) {
  const { openContact } = useShell();
  return (
    <button type="button" className={className} onClick={openContact}>
      {children}
    </button>
  );
}

export function AssistantButton({ className = "text-link", children }) {
  const { openAssistant } = useShell();
  return (
    <button type="button" className={className} onClick={openAssistant}>
      {children}
    </button>
  );
}

export function ScreenshotsButton({ items, name, className = "text-link", children }) {
  const { openLightbox } = useShell();
  return (
    <button
      type="button"
      className={className}
      onClick={() => openLightbox(items)}
      aria-label={`View ${items.length} screenshot${items.length > 1 ? "s" : ""} of ${name}`}
    >
      {children}
    </button>
  );
}
