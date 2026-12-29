import Image from "next/image";

// WiseMarket has no public screenshots, so its card shows the real data flow instead.
function RouteMap() {
  const left = ["Australia", "New Zealand", "UAE", "Pakistan"];
  const right = ["TCS", "Leopards", "M&P"];
  return (
    <svg className="route-map" viewBox="0 0 640 400" aria-hidden="true" focusable="false">
      {left.map((l, i) => {
        const y = 80 + i * 80;
        return (
          <g key={l}>
            <path d={`M168 ${y} C 215 ${y}, 205 200, 250 200`} />
            <circle cx="168" cy={y} r="5" />
            <text x="152" y={y + 6} textAnchor="end">{l}</text>
          </g>
        );
      })}
      {right.map((r, i) => {
        const y = 120 + i * 80;
        return (
          <g key={r}>
            <path d={`M420 200 C 465 200, 455 ${y}, 500 ${y}`} />
            <circle cx="500" cy={y} r="5" />
            <text x="516" y={y + 6}>{r}</text>
          </g>
        );
      })}
      <rect x="250" y="148" width="170" height="104" rx="8" />
      <text className="is-core" x="335" y="194" textAnchor="middle">Cin7</text>
      <text className="is-core" x="335" y="222" textAnchor="middle">ChannelAdvisor</text>
    </svg>
  );
}

export default function ProjectMedia({ project, sizes, priority = false }) {
  if (project.image) {
    return (
      <span className="media">
        <Image src={project.image} alt="" width={1440} height={900} sizes={sizes} preload={priority} />
      </span>
    );
  }
  return (
    <span className="media is-drawn">
      {project.id === "wisemarket" ? (
        <RouteMap />
      ) : (
        <span className="media-figure">
          <strong>{project.metric.num}</strong>
          <span>{project.metric.label}</span>
        </span>
      )}
    </span>
  );
}
