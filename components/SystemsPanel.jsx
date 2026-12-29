"use client";

import { useState } from "react";
import Link from "next/link";
import { IconArrowRight } from "./Icons";

const ROW = 64;

function Detail({ item }) {
  return (
    <>
      <p className="systems-role">{item.role}</p>
      <p className="systems-proof">{item.proof}</p>
      <p className="systems-stack">{item.stack}</p>
      {item.project && (
        <Link className="text-link" href={`/projects/${item.project.id}`}>
          {item.project.name} case study <IconArrowRight size={16} />
        </Link>
      )}
    </>
  );
}

// A patch panel: every system has a wire to the same port, and the selected one lights up.
// On narrow screens the wires go and each row opens in place.
export default function SystemsPanel({ items }) {
  const [active, setActive] = useState(0);
  const height = items.length * ROW;
  const wire = (i) => {
    const y = i * ROW + ROW / 2;
    return `M0 ${y} C 90 ${y}, 70 ${height / 2}, 160 ${height / 2}`;
  };

  return (
    <div className="systems">
      <ul className="systems-list">
        {items.map((item, i) => (
          <li key={item.id} className={i === active ? "is-active" : ""}>
            <button type="button" aria-expanded={i === active} onClick={() => setActive(i)}>
              {item.label}
            </button>
            {i === active && (
              <div className="systems-inline">
                <Detail item={item} />
              </div>
            )}
          </li>
        ))}
      </ul>

      <svg className="systems-wires" viewBox={`0 0 160 ${height}`} style={{ height }} preserveAspectRatio="none" aria-hidden="true">
        {items.map((item, i) => (
          <path key={item.id} d={wire(i)} />
        ))}
        <path key={active} className="is-live" d={wire(active)} />
      </svg>

      <div className="systems-detail" aria-live="polite">
        <h3>{items[active].label}</h3>
        <Detail item={items[active]} />
      </div>
    </div>
  );
}
