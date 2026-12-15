// Illustration for the home page hero: a stocked warehouse beside an office desk.
const c = {
  wall: "#eceae4",
  floor: "#d9d5cc",
  steel: "#3b3f45",
  steelD: "#2a2d31",
  kraft: "#d9a066",
  kraftD: "#b87e45",
  kraftL: "#ebc08f",
  tape: "#f2dcbc",
  desk: "#8a5a36",
  deskD: "#6b4428",
  screen: "#1d2630",
  accent: "#e8590c",
  code: "#7fa9c9",
  leaf: "#3f8f5a",
  leafD: "#2e6b43",
  ink: "#141414",
};

function Box({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <use href="#rtgh-box" x={x} y={y} width={w} height={h} />;
}

export function HeroScene() {
  return (
    <svg
      viewBox="0 0 600 480"
      role="img"
      aria-label="Illustration of a warehouse with stocked shelves beside an office desk with a computer and headset"
      className="h-auto w-full"
    >
      <defs>
        <clipPath id="rtgh-clip">
          <rect width="600" height="480" rx="20" />
        </clipPath>
        <linearGradient id="rtgh-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfe3f5" />
          <stop offset="1" stopColor="#e9f6fc" />
        </linearGradient>
        <symbol id="rtgh-box" viewBox="0 0 100 100" preserveAspectRatio="none">
          <rect width="100" height="100" fill={c.kraft} />
          <rect width="20" height="100" fill={c.kraftD} />
          <rect width="100" height="8" fill={c.kraftL} />
          <rect x="48" width="12" height="38" fill={c.tape} />
        </symbol>
      </defs>
      <g clipPath="url(#rtgh-clip)">
        <rect width="600" height="480" fill={c.wall} />
        <rect x="384" y="44" width="172" height="122" rx="4" fill={c.steelD} />
        <rect x="390" y="50" width="160" height="110" fill="url(#rtgh-sky)" />
        <rect x="468" y="50" width="4" height="110" fill={c.steelD} />
        <rect x="390" y="103" width="160" height="4" fill={c.steelD} />
        <rect y="360" width="600" height="120" fill={c.floor} />
        <polygon points="380,360 560,360 520,480 300,480" fill="#fff" opacity=".22" />

        {/* Shelving */}
        <rect x="40" y="90" width="10" height="272" fill={c.steel} />
        <rect x="240" y="90" width="10" height="272" fill={c.steel} />
        <Box x={62} y={114} w={58} h={46} />
        <Box x={128} y={126} w={48} h={34} />
        <Box x={184} y={104} w={48} h={56} />
        <Box x={58} y={204} w={72} h={46} />
        <Box x={138} y={216} w={42} h={34} />
        <Box x={188} y={198} w={48} h={52} />
        <Box x={60} y={296} w={58} h={44} />
        <Box x={126} y={284} w={64} h={56} />
        <rect x="40" y="160" width="210" height="8" fill={c.steelD} />
        <rect x="40" y="250" width="210" height="8" fill={c.steelD} />
        <rect x="40" y="340" width="210" height="8" fill={c.steelD} />
        <ellipse cx="145" cy="366" rx="120" ry="7" fill="#000" opacity=".12" />

        {/* Pallet */}
        <ellipse cx="322" cy="396" rx="66" ry="8" fill="#000" opacity=".14" />
        <rect x="268" y="380" width="110" height="12" fill={c.desk} />
        <rect x="268" y="388" width="110" height="4" fill={c.deskD} />
        <Box x={274} y={330} w={52} h={50} />
        <Box x={328} y={330} w={46} h={50} />
        <Box x={290} y={284} w={56} h={46} />

        {/* Desk */}
        <ellipse cx="490" cy="392" rx="100" ry="8" fill="#000" opacity=".12" />
        <rect x="405" y="310" width="8" height="78" fill={c.deskD} />
        <rect x="567" y="310" width="8" height="78" fill={c.deskD} />
        <rect x="395" y="300" width="190" height="12" rx="2" fill={c.desk} />
        <rect x="395" y="300" width="190" height="3" fill="#fff" opacity=".2" />
        <rect x="432" y="206" width="110" height="74" rx="6" fill={c.steelD} />
        <rect x="438" y="212" width="98" height="62" rx="2" fill={c.screen} />
        <rect x="448" y="226" width="40" height="5" rx="2" fill={c.accent} />
        <rect x="448" y="238" width="62" height="5" rx="2" fill={c.code} />
        <rect x="456" y="250" width="44" height="5" rx="2" fill={c.code} />
        <rect x="448" y="262" width="30" height="5" rx="2" fill={c.accent} />
        <rect x="480" y="280" width="14" height="14" fill={c.steel} />
        <rect x="464" y="293" width="46" height="7" rx="2" fill={c.steel} />
        <path d="M548 300 a15 15 0 0 1 30 0" fill="none" stroke={c.steelD} strokeWidth="4" />
        <rect x="544" y="292" width="9" height="10" rx="3" fill={c.steelD} />
        <rect x="573" y="292" width="9" height="10" rx="3" fill={c.steelD} />
        <rect x="402" y="272" width="24" height="28" rx="3" fill={c.accent} />
        <ellipse cx="406" cy="258" rx="8" ry="16" fill={c.leafD} transform="rotate(-20 406 258)" />
        <ellipse cx="420" cy="254" rx="8" ry="18" fill={c.leaf} transform="rotate(18 420 254)" />

        {/* Chair */}
        <rect x="508" y="318" width="10" height="40" rx="3" fill={c.steelD} />
        <rect x="456" y="350" width="62" height="10" rx="3" fill={c.steelD} />
        <rect x="483" y="360" width="6" height="28" fill={c.steel} />
        <rect x="462" y="386" width="48" height="6" rx="3" fill={c.steel} />

        {/* Floor items */}
        <path d="M78 412 h48 l-6 44 h-36z" fill={c.steel} />
        <rect x="74" y="406" width="56" height="8" rx="3" fill={c.steelD} />
        <rect x="112" y="340" width="5" height="70" fill={c.deskD} transform="rotate(12 114 375)" />
        <rect x="182" y="420" width="78" height="40" rx="4" fill={c.accent} />
        <rect x="182" y="420" width="78" height="10" fill="#fff" opacity=".22" />
        <path d="M206 420 v-10 h30 v10" fill="none" stroke={c.steelD} strokeWidth="5" />

        <g fill={c.ink} fontSize="14" fontWeight="600" fontFamily="var(--font-body), system-ui, sans-serif">
          <text x="40" y="78">Warehouse &amp; logistics</text>
          <text x="432" y="196">Office, admin &amp; IT</text>
          <text x="300" y="452">Cleaning &amp; maintenance</text>
        </g>
      </g>
    </svg>
  );
}
