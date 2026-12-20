import { cn } from "@/lib/cn";

/**
 * Kadr ze strony 404: wagonik ze zgubioną stroną utknął na linie nad Londynem.
 * Kolory tła idą z motywu, więc w jasnym jest dzień, a w ciemnym noc z zapalonymi oknami.
 */

const INK = "#1c1030";
const GROUND = 566;
/** prawa krawędź kadru jest ukośna, jak w komiksie */
const PANEL = "M14 14H886L836 706H14Z";

type Tower = [x: number, width: number, height: number, roof?: "pyramid" | "slant"];

const far: Tower[] = [
  [0, 60, 150], [66, 70, 210], [196, 52, 250, "slant"], [256, 70, 180],
  [470, 60, 170], [596, 56, 190, "slant"], [700, 60, 250], [770, 90, 200],
];

const near: Tower[] = [
  [150, 66, 170], [222, 80, 232, "pyramid"], [310, 58, 140, "slant"],
  [374, 76, 104], [716, 62, 176, "slant"], [784, 70, 128],
];

const masts = [524, 568, 616, 664, 712, 756];

function top([x, w, h, roof]: Tower) {
  const y = GROUND - h;
  if (roof === "pyramid") return `V${y}l${w / 2} -38l${w / 2} 38`;
  if (roof === "slant") return `V${y}l${w} -30`;
  return `V${y}H${x + w}`;
}

const towerPath = (t: Tower) => `M${t[0]} ${GROUND}${top(t)}V${GROUND}z`;

/** zacieniona prawa ściana wieżowca */
const shadePath = ([x, w, h]: Tower) =>
  `M${x + w * 0.66} ${GROUND}V${GROUND - h}H${x + w}V${GROUND}z`;

function windows([x, w, h]: Tower, seed: number) {
  let d = "";
  for (let row = 0; row * 20 + 34 < h; row++) {
    for (let col = 0; col * 15 + 20 < w * 0.66; col++) {
      if ((row * 5 + col * 7 + seed * 3) % 3 !== 0) {
        d += `M${x + 10 + col * 15} ${GROUND - h + 16 + row * 20}h8v10h-8z`;
      }
    }
  }
  return d;
}

/** raster: kropki w szachownicę, rosną w stronę prawego dolnego rogu */
function dots(cx: number, cy: number, r: number, step: number) {
  let d = "";
  for (let row = 0, y = cy - r; y <= cy + r; row++, y += step / 2) {
    for (let x = cx - r + (row % 2) * (step / 2); x <= cx + r; x += step) {
      const size = ((x - cx + (y - cy)) / (2 * r)) * step * 0.72;
      if (size < 0.9) continue;
      const s = Math.min(size, step * 0.46).toFixed(1);
      d += `M${x - Number(s)} ${y}a${s} ${s} 0 1 0 ${Number(s) * 2} 0a${s} ${s} 0 1 0 ${-Number(s) * 2} 0z`;
    }
  }
  return d;
}

const discDots = dots(430, 300, 222, 17);

export default function StuckCabin({
  departing,
  className,
}: Readonly<{ departing: boolean; className?: string }>) {
  return (
    <svg viewBox="0 0 900 720" className={cn("overflow-visible", className)}>
      <defs>
        <clipPath id="nf-panel">
          <path d={PANEL} />
        </clipPath>
        <clipPath id="nf-disc">
          <circle cx="430" cy="300" r="222" />
        </clipPath>
        <clipPath id="nf-body">
          <rect x="-130" y="84" width="260" height="222" rx="62" />
        </clipPath>
        <clipPath id="nf-window">
          <rect x="-104" y="108" width="208" height="122" rx="38" />
        </clipPath>
      </defs>

      {/* twardy cień i biała ramka kadru */}
      <path d={PANEL} transform="translate(14 14)" fill={INK} stroke={INK} strokeWidth="20" />
      <path d={PANEL} fill="#fff" stroke="#fff" strokeWidth="22" strokeLinejoin="miter" />

      <g clipPath="url(#nf-panel)">
        <rect width="900" height="720" fill="var(--sky)" />

        {/* słońce albo księżyc z rastrem */}
        <circle cx="430" cy="300" r="222" fill="#ffe3bf" />
        <path d={discDots} fill="#ffb56b" clipPath="url(#nf-disc)" />

        <g fill="var(--cloud)">
          <path d="M-20 372a40 40 0 0 1 18-78a72 72 0 0 1 134-24a58 58 0 0 1 98 20a41 41 0 0 1 12 82z" />
          <path d="M640 420a34 34 0 0 1 12-66a62 62 0 0 1 116-18a50 50 0 0 1 92 24V420z" />
        </g>

        {/* miasto */}
        <path d={far.map(towerPath).join("")} fill="var(--far)" />
        <path
          d={near.map(towerPath).join("")}
          fill="var(--mid)"
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path d={near.map(shadePath).join("")} fill={INK} fillOpacity="0.45" />
        <path d={near.map(windows).join("")} fill="var(--window)" />

        {/* kopuła z masztami */}
        <path
          d={masts.map((x) => `M${x} 420L${x - 34} 530M${x} 420L${x + 34} 530`).join("")}
          stroke={INK}
          strokeWidth="2.5"
        />
        <path
          d="M462 572C494 504 560 484 640 484S786 504 818 572z"
          fill="var(--dome)"
          stroke={INK}
          strokeWidth="6"
        />
        <path d="M660 486C738 490 788 512 815 570H700C708 530 694 504 660 486z" fill={INK} fillOpacity="0.28" />
        <path
          d={masts.map((x) => `M${x - 6} 530L${x} 414L${x + 6} 530z`).join("")}
          fill="#ff9233"
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* rzeka z odbiciem */}
        <path d="M0 566H900V720H0z" fill="var(--river)" />
        <path d="M0 566H900" stroke={INK} strokeWidth="6" />
        <path
          d="M470 594h150M520 618h190M480 644h110M640 644h90M560 670h170M740 594h50"
          stroke="#ffcf96"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* podpora kolejki */}
        <g stroke={INK} strokeLinejoin="round">
          <path
            d="M62 590C84 460 96 320 72 170H140C116 320 128 460 150 590z"
            fill="var(--dome)"
            strokeWidth="7"
          />
          <path
            d="M75 190L130 250L88 320L121 390L81 460L140 530M137 190L82 250L124 320L91 390L131 460L72 530"
            fill="none"
            strokeWidth="5"
          />
          <rect x="44" y="140" width="124" height="34" rx="8" fill="#ff9233" strokeWidth="7" />
        </g>

        {/* liny: tylna i nośna */}
        <path d="M-10 128L910 63.600" stroke="#f5f0fd" strokeOpacity="0.5" strokeWidth="3" />
        <path d="M-10 163.600L910 99.200" stroke={INK} strokeWidth="12" />
        <path d="M-10 163.600L910 99.200" stroke="#f5f0fd" strokeWidth="5" />

        {/* smugi za odjeżdżającym wagonikiem */}
        <g
          className={cn("transition-opacity delay-200 duration-200", !departing && "opacity-0")}
          stroke="#fff"
          strokeWidth="8"
          strokeLinecap="round"
        >
          <path d="M190 262L400 247.300M150 330L370 314.600M220 396L420 382" />
        </g>

        {/* wagonik: początek układu jest w zaczepie na linie */}
        <g transform="translate(430 132.8)">
          <g className={departing ? "cabin-away" : undefined}>
            {/* iskra w miejscu zacięcia */}
            {!departing && (
              <path
                d="M0 -62L13 -30L42 -50L36 -17L70 -18L44 5L66 28L34 25L30 54L8 32L-12 56L-20 27L-54 38L-38 10L-70 -4L-38 -15L-48 -46L-17 -30z"
                fill="#fff"
                stroke={INK}
                strokeWidth="6"
                strokeLinejoin="round"
              />
            )}
            <g className="cabin-stuck">
              <rect x="-30" y="-14" width="60" height="26" rx="8" fill="#ff9233" stroke={INK} strokeWidth="7" />
              <path d="M0 10V62" stroke={INK} strokeWidth="16" />
              <path d="M-50 90L-18 54H18L50 90z" fill={INK} />

              <rect x="-130" y="84" width="260" height="222" rx="62" fill="#ff9233" />
              <g clipPath="url(#nf-body)">
                <path d="M74 70C112 140 112 250 40 320H150V70z" fill="#d9691a" />
                <path d="M-130 268H130V310H-130z" fill={INK} />
                <path d="M-112 150C-110 118 -96 104 -70 98" fill="none" stroke="#ffd3a0" strokeWidth="8" strokeLinecap="round" />
              </g>

              <rect x="-104" y="108" width="208" height="122" rx="38" fill="#b794f4" />
              <g clipPath="url(#nf-window)">
                <path d="M-104 190H104V240H-104z" fill="#8a5fd6" />

                {/* zgubiona strona */}
                <g transform="rotate(-6 0 190)" stroke={INK} strokeLinejoin="round" strokeLinecap="round">
                  <path d="M-42 122H20L46 148V250H-42z" fill="#fff" strokeWidth="6" />
                  <path d="M20 122V148H46z" fill="#d9c6fb" strokeWidth="6" />
                  {/* zmartwiona, a po wyborze trasy uśmiechnięta */}
                  <path
                    d={
                      departing
                        ? "M-24 156L-12 154M27 156L16 154M-14 194C-8 208 12 208 18 194"
                        : "M-25 157L-12 151M27 157L16 152M-12 202C-6 194 10 194 16 202"
                    }
                    fill="none"
                    strokeWidth="5"
                  />
                  <ellipse cx="-16" cy="174" rx="6" ry="8" fill={INK} stroke="none" />
                  <ellipse cx="20" cy="174" rx="6" ry="8" fill={INK} stroke="none" />
                  <path d="M-26 221H30" stroke="#b9abd0" strokeWidth="5" />
                </g>

                <path d="M-84 240L-34 100H-14L-64 240zM58 240L108 100H118L68 240z" fill="#fff" fillOpacity="0.4" />
              </g>
              <rect x="-104" y="108" width="208" height="122" rx="38" fill="none" stroke={INK} strokeWidth="8" />

              {/* dłonie na szybie */}
              <g fill="#fff" stroke={INK} strokeWidth="5">
                <circle cx="-66" cy="200" r="11" />
                <circle cx="70" cy="194" r="11" />
              </g>

              <rect x="-130" y="84" width="260" height="222" rx="62" fill="none" stroke={INK} strokeWidth="10" />
              <path d="M-74 249H-34M34 249H74" stroke={INK} strokeWidth="6" strokeLinecap="round" />
            </g>
          </g>
        </g>
      </g>

      <path d={PANEL} fill="none" stroke={INK} strokeWidth="9" />

      {/* napis wychodzi poza kadr: biała obwódka, tusz, kolor */}
      <g
        transform="translate(16 690) rotate(-5)"
        className="display"
        fontSize="230"
        strokeLinejoin="round"
        stroke={INK}
        fill={INK}
      >
        <text x="9" y="9" stroke="#fff" strokeWidth="44">404</text>
        <text x="9" y="9" strokeWidth="26">404</text>
        <text strokeWidth="22">404</text>
        <text stroke="none" fill="#ff9233">404</text>
      </g>
    </svg>
  );
}
