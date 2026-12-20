/** Panorama miasta widziana z kolejki: wieżowce, kopuła O2 z masztami, rzeka. */

type Tower = [x: number, width: number, height: number, roof?: "pyramid" | "slant"];

const GROUND = 300;
const INK = "#1c1030";

const far: Tower[] = [
  [0, 70, 120], [74, 46, 170], [130, 84, 96], [250, 52, 150, "slant"],
  [306, 90, 104], [430, 60, 136], [1010, 64, 150], [1080, 80, 210, "pyramid"],
  [1166, 60, 176], [1232, 96, 130], [1340, 54, 196, "slant"], [1400, 90, 146],
  [1500, 60, 182], [1564, 60, 120],
];

const mid: Tower[] = [
  [30, 64, 92], [100, 40, 130, "slant"], [170, 90, 70], [280, 56, 112],
  [380, 70, 64], [1040, 56, 96], [1130, 70, 140], [1206, 44, 104, "slant"],
  [1290, 80, 84], [1376, 50, 132], [1450, 84, 98], [1544, 56, 140, "slant"],
];

const masts = [592, 652, 722, 798, 868, 928];

function towerPath([x, w, h, roof]: Tower) {
  const top = GROUND - h;
  if (roof === "pyramid") {
    return `M${x} ${GROUND}V${top}l${w / 2} -34l${w / 2} 34V${GROUND}z`;
  }
  if (roof === "slant") {
    return `M${x} ${GROUND}V${top}l${w} -26V${GROUND}z`;
  }
  return `M${x} ${GROUND}V${top}h${w}V${GROUND}z`;
}

/** zacieniona prawa ściana wieżowca */
const shadePath = ([x, w, h]: Tower) =>
  `M${x + w * 0.68} ${GROUND}V${GROUND - h}H${x + w}V${GROUND}z`;

/** okna świecą się tylko w ciemnym motywie (--window); wzór jest stały, bez losowania */
function windows([x, w, h]: Tower, seed: number) {
  let d = "";
  for (let row = 0; row * 14 + 24 < h; row++) {
    for (let col = 0; col * 12 + 16 < w; col++) {
      if ((row * 7 + col * 5 + seed * 3) % 4 === 0) {
        d += `M${x + 8 + col * 12} ${GROUND - h + 12 + row * 14}h5v6h-5z`;
      }
    }
  }
  return d;
}

export default function Skyline({ className }: Readonly<{ className?: string }>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 360"
      preserveAspectRatio="xMidYMax slice"
      className={className}
    >
      <path d={far.map(towerPath).join("")} fill="var(--far)" />

      {/* bliższy plan ma tuszowy kontur i zacienioną prawą ścianę */}
      <path
        d={mid.map(towerPath).join("")}
        fill="var(--mid)"
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d={mid.map(shadePath).join("")} fill={INK} fillOpacity="0.4" />
      <path d={mid.map(windows).join("")} fill="var(--window)" />

      {/* kopuła: odciągi, maszty, dach */}
      <path
        d={masts.map((x) => `M${x} 132L${x - 46} 262M${x} 132L${x + 46} 262`).join("")}
        stroke={INK}
        strokeWidth="2.5"
      />
      <path d="M520 300C560 214 660 196 760 196S960 214 1000 300z" fill="var(--dome)" stroke={INK} strokeWidth="5" />
      <path
        d="M760 196C860 196 960 214 1000 300H800C810 250 795 214 760 196z"
        fill="var(--sky)"
        fillOpacity="0.28"
      />
      <path
        d={masts.map((x) => `M${x - 4} 262L${x} 128L${x + 4} 262z`).join("")}
        fill="var(--orange)"
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />

      <path
        d="M0 300V276C180 262 330 282 520 290S1010 296 1180 278s290 -10 420 2V300z"
        fill="var(--near)"
        stroke={INK}
        strokeWidth="5"
      />
      <rect y="298" width="1600" height="62" fill="var(--river)" />
      <path
        d="M620 316h280M690 328h150M120 320h190M1180 322h240M1290 336h90"
        stroke="var(--dome)"
        strokeOpacity="0.28"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
