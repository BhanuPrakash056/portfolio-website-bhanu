import { LINES, ROLES } from "@/lib/resume";

// Where each role sits on the wide map, oldest first. The route climbs at each
// 45 degree bend, as on a metro map.
const STOPS = [
  { x: 0, y: 250 },
  { x: 185, y: 250 },
  { x: 370, y: 170 },
  { x: 565, y: 170 },
  { x: 760, y: 90 },
  { x: 955, y: 90 },
];
const LINE_GAP = 7;

// Shifts a line sideways from the centre of the route. Bends move by 0.4 of
// the offset so that the gap between the lines stays even.
const route = (offset: number) => {
  const bend = offset * 0.4;
  return [
    `M10 ${250 + offset}`,
    `H${255 + bend}`,
    `L${335 + bend} ${170 + offset}`,
    `H${645 + bend}`,
    `L${725 + bend} ${90 + offset}`,
    "H3000",
  ].join(" ");
};

const oldestFirst = [...ROLES].reverse();

const WideMap = () => (
  <ol className="map-wide shell">
    <svg
      aria-hidden="true"
      className="map-drawing"
      width="1120"
      height="385"
      viewBox="0 0 1120 385"
      fill="none"
      strokeWidth="12"
      strokeLinejoin="round"
    >
      <path d={route(LINE_GAP)} stroke="var(--line-cloud)" />
      <path d={route(-LINE_GAP)} stroke="var(--line-web)" />
      <path d="M965 69 H3000" stroke="var(--line-ai)" />
      {oldestFirst.map((role, i) => {
        const top = STOPS[i].y - (role.ai ? 32 : 18);
        return (
          <rect
            key={role.id}
            x={STOPS[i].x - 1}
            y={top}
            width="22"
            height={STOPS[i].y + 18 - top}
            rx="11"
            fill="var(--stop)"
            stroke="var(--foreground)"
            strokeWidth="4"
          />
        );
      })}
    </svg>
    {oldestFirst.map((role, i) => (
      <li key={role.id} style={{ left: STOPS[i].x, top: STOPS[i].y + 32 }}>
        <a href={`#${role.id}`}>
          <strong>{role.stop.title}</strong>
          <span>{role.stop.place}</span>
        </a>
      </li>
    ))}
  </ol>
);

/** The three lines beside one role, for vertical routes. */
export const Track = ({ ai = false }: { ai?: boolean }) => (
  <div aria-hidden="true" className="track" data-ai={ai || undefined}>
    <i className="track-web" />
    <i className="track-cloud" />
    {ai && <i className="track-ai" />}
    <b />
  </div>
);

const TallMap = () => (
  <ol className="map-tall shell">
    {ROLES.map((role) => (
      <li key={role.id} className="route-row">
        <Track ai={role.ai} />
        <a href={`#${role.id}`}>
          <strong>{role.stop.title}</strong>
          <span>{role.stop.place}</span>
        </a>
      </li>
    ))}
  </ol>
);

/** The career history as a metro map. Only one of the two layouts is displayed. */
const RouteMap = () => (
  <div className="map" role="group" aria-label="Career route">
    <WideMap />
    <TallMap />
    <ul className="map-key shell">
      {LINES.map((line) => (
        <li key={line.id}>
          <span aria-hidden="true" className="swatch" data-line={line.id} />
          {line.name}
        </li>
      ))}
    </ul>
  </div>
);

export default RouteMap;
