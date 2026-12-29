"use client";

import { useState } from "react";
import Image from "next/image";
import { useShell } from "./Shell";
import { IconZoom } from "./Icons";

// Gallery labels in the data lead with an emoji; the UI is text-only.
const cleanLabel = (label) => label.replace(/^[^\p{L}\p{N}]+/u, "");

export default function Gallery({ items, name, ratio }) {
  const [current, setCurrent] = useState(0);
  const { openLightbox } = useShell();
  const item = items[current];

  return (
    <div className="gallery" style={ratio ? { "--gallery-ratio": ratio } : undefined}>
      <button
        type="button"
        className="gallery-main"
        onClick={() => openLightbox(items, current, setCurrent)}
        aria-label={`Enlarge screenshot: ${item.title}`}
      >
        <Image
          key={item.src}
          src={item.src}
          alt={item.title}
          width={1440}
          height={900}
          className={item.fit === "contain" ? "is-contained" : ""}
          preload={current === 0}
          sizes="(max-width: 1280px) 100vw, 1216px"
        />
        <span className="gallery-hint">
          <IconZoom size={16} /> Enlarge
        </span>
      </button>

      {items.length > 1 && (
        <div className="gallery-thumbs" role="group" aria-label={`${name} screenshots`}>
          {items.map((g, i) => (
            <button key={g.id} type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>
              <Image src={g.src} alt="" width={320} height={200} sizes="180px" />
              <span>{cleanLabel(g.tabLabel)}</span>
            </button>
          ))}
        </div>
      )}

      <div className="gallery-caption" aria-live="polite">
        <h2>{item.title}</h2>
        <p>{item.desc}</p>
      </div>
    </div>
  );
}
