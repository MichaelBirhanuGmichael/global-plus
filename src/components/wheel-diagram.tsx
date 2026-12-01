import type { Wheel } from "@/data/tire-details";

/* A tractor and trailer seen from the side. The axles this tire is made for are highlighted. */
const axles: { x: number; at: Exclude<Wheel, "all"> }[] = [
  { x: 34, at: "steer" },
  { x: 88, at: "drive" },
  { x: 114, at: "drive" },
  { x: 232, at: "trailer" },
  { x: 258, at: "trailer" },
  { x: 284, at: "trailer" },
];

export default function WheelDiagram({ wheels, label }: { wheels: Wheel[]; label: string }) {
  const on = (at: Wheel) => wheels.includes("all") || wheels.includes(at);

  return (
    <svg className="pdTruck" viewBox="0 0 320 112" role="img" aria-label={`Wheel position: ${label}`}>
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M14 80V52l14-26h34v54" />
        <path d="M24 52l9-17h19v17z" />
        <path d="M62 80h74l12-14" />
        <path d="M80 12h228v54H80z" />
        <path d="M80 30h228" opacity="0.35" />
      </g>
      {axles.map((a) => (
        <g key={a.x} className={on(a.at) ? "pdWheelOn" : "pdWheelOff"}>
          <circle cx={a.x} cy="86" r="12" />
          <circle cx={a.x} cy="86" r="4.5" />
        </g>
      ))}
    </svg>
  );
}
