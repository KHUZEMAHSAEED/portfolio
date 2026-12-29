"use client";

import { useEffect, useRef } from "react";

// Native <dialog>: the browser supplies the focus trap, the inert background and Escape.
// Children stay mounted while it is closed, so a half-written message is still there on reopening.
export default function Dialog({ isOpen, onClose, className = "", children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!isOpen) return;
    const previous = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      previous?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      // Fires for Escape too. Ignored if the dialog has already been reopened.
      onClose={(e) => !e.currentTarget.open && onClose()}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      {...props}
    >
      {children}
    </dialog>
  );
}
