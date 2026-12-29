"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Dialog from "./Dialog";
import { IconClose, IconChevronLeft, IconChevronRight, IconZoom, IconArrowUpRight } from "./Icons";

export default function LightboxModal({
  isOpen,
  onClose,
  items = [],
  currentIndex = 0,
  onNavigate,
}) {
  const [scale, setScale] = useState(1);
  const [isLoaded, setIsLoaded] = useState(false);

  const activeItem = items[currentIndex];

  // Reset zoom on item change
  useEffect(() => {
    setScale(1);
    setIsLoaded(false);
  }, [activeItem?.src]);

  const handlePrev = useCallback(() => {
    if (items.length <= 1) return;
    onNavigate((currentIndex - 1 + items.length) % items.length);
  }, [items.length, currentIndex, onNavigate]);

  const handleNext = useCallback(() => {
    if (items.length <= 1) return;
    onNavigate((currentIndex + 1) % items.length);
  }, [items.length, currentIndex, onNavigate]);

  // Keyboard navigation (re-bound when the index changes so arrows never act on a stale slide)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") handlePrev();
      else if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handlePrev, handleNext]);

  const toggleZoom = () => {
    setScale((prev) => (prev === 1 ? 1.6 : prev === 1.6 ? 2.2 : 1));
  };

  if (!activeItem) return null;

  return (
    <Dialog isOpen={isOpen} onClose={onClose} className="lightbox" aria-label={activeItem.title || "Screenshot viewer"}>
      <div className="lightbox-bar">
        <span className="lightbox-count">
          {currentIndex + 1} / {items.length}
        </span>
        <span className="lightbox-title">{activeItem.title}</span>
        <button type="button" onClick={toggleZoom} aria-label={scale > 1 ? `Zoom, now ${scale}×` : "Zoom in"}>
          <IconZoom size={17} /> <span>{scale > 1 ? `${scale}×` : "Zoom"}</span>
        </button>
        <a href={activeItem.src} target="_blank" rel="noreferrer" aria-label="Open original image in a new tab">
          <IconArrowUpRight size={17} /> <span>Original</span>
        </a>
        <button type="button" onClick={onClose} aria-label="Close">
          <IconClose size={20} />
        </button>
      </div>

      <div className="lightbox-view">
        {!isLoaded && <p className="lightbox-loading">Loading…</p>}
        {/* Width-based zoom (not a transform) keeps the enlarged image scrollable. */}
        <Image
          key={activeItem.src}
          src={activeItem.src}
          alt={activeItem.title || "Project screenshot"}
          width={1600}
          height={1000}
          className={`${isLoaded ? "is-loaded" : ""} ${scale > 1 ? "is-zoomed" : ""}`}
          style={scale > 1 ? { width: `${scale * 100}%` } : undefined}
          onLoad={() => setIsLoaded(true)}
          onClick={toggleZoom}
          loading="eager"
          quality={90}
        />
      </div>

      <div className="lightbox-foot">
        {items.length > 1 && (
          <button type="button" onClick={handlePrev} aria-label="Previous screenshot">
            <IconChevronLeft size={22} />
          </button>
        )}
        <p>{activeItem.desc}</p>
        {items.length > 1 && (
          <button type="button" onClick={handleNext} aria-label="Next screenshot">
            <IconChevronRight size={22} />
          </button>
        )}
      </div>
    </Dialog>
  );
}
