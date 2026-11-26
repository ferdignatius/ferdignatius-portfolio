import { cn } from "@/lib/utils"

interface HeroDeskProps {
  className?: string
  showMascotShadow?: boolean
}

/**
 * Minimalist 2.5D Nusantara workbench vector SVG styled to harmonize with
 * Wira's minimalist cream spirit aesthetic (clean rounded geometry, warm teak tones,
 * Antique Gold geometric inlay, Forest Ink laptop, and ceramic cup + plant).
 */
export function HeroDesk({
  className,
  showMascotShadow = true,
}: HeroDeskProps) {
  return (
    <svg
      viewBox="0 0 680 300"
      aria-hidden="true"
      className={cn(
        "h-auto w-full select-none",
        className,
      )}
    >
      <defs>
        <radialGradient id="heroDeskMascotShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B2010" stopOpacity="0.28" />
          <stop offset="65%" stopColor="#3B2010" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#3B2010" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="heroDeskTop" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A66D49" />
          <stop offset="100%" stopColor="#8A5536" />
        </linearGradient>
        <linearGradient id="heroDeskFront" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#724429" />
          <stop offset="100%" stopColor="#58331D" />
        </linearGradient>
        <linearGradient id="heroDeskLegs" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#603820" />
          <stop offset="100%" stopColor="#462816" />
        </linearGradient>
        <linearGradient id="heroDeskGold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B8965A" />
          <stop offset="50%" stopColor="#D8BE86" />
          <stop offset="100%" stopColor="#B8965A" />
        </linearGradient>
      </defs>

      {/* Desk Back Shadow Legs (depth) */}
      <rect x="78" y="138" width="22" height="140" rx="5" fill="#3D2212" />
      <rect x="580" y="138" width="22" height="140" rx="5" fill="#3D2212" />

      {/* Left Prop: Minimalist Forest Ink Laptop (angled slightly, back of lid facing viewer) */}
      <g>
        {/* Base */}
        <path
          d="M96 86 L192 86 L204 94 L106 94 Z"
          fill="#2E433A"
        />
        {/* Lid */}
        <path
          d="M98 22 C98 18.5 100.5 16 104 16 L186 16 C189.5 16 192 18.5 192 22 L192 86 L98 86 Z"
          fill="#263A32"
        />
        <path
          d="M98 22 C98 18.5 100.5 16 104 16 L186 16 C189.5 16 192 18.5 192 22 L192 24 L98 24 Z"
          fill="#355045"
          opacity="0.45"
        />
        {/* Minimalist Ivory Diamond Emblem on Lid */}
        <rect
          x="141.5"
          y="46.5"
          width="7"
          height="7"
          rx="1.5"
          transform="rotate(45 145 50)"
          fill="#F7F3EA"
          opacity="0.85"
        />
      </g>

      {/* Right Props: Minimalist Ceramic Cup + Small Terracotta Fern Pot & Scroll */}
      <g>
        {/* Tiny Scroll */}
        <rect x="518" y="80" width="58" height="11" rx="5.5" fill="#E6D8BE" />
        <rect x="514" y="83" width="66" height="5" rx="2.5" fill="#EFE4CE" />
        <rect x="544" y="79" width="5" height="13" rx="1.5" fill="#A96548" />

        {/* Small Minimalist Plant in Terracotta Pot */}
        <g>
          {/* Leaves */}
          <path
            d="M548 56 C546 40 536 30 526 28 C533 36 538 45 544 56 Z"
            fill="#74816C"
          />
          <path
            d="M552 56 C550 38 552 24 556 18 C558 28 557 42 554 56 Z"
            fill="#89947A"
          />
          <path
            d="M556 56 C560 40 570 31 580 30 C572 38 566 46 559 56 Z"
            fill="#74816C"
          />
          {/* Pot */}
          <path
            d="M536 54 L568 54 L564 78 C563.5 80.5 561.5 82 559 82 L545 82 C542.5 82 540.5 80.5 540 78 Z"
            fill="#A96548"
          />
          <rect x="533" y="50" width="38" height="7" rx="3.5" fill="#BD7758" />
        </g>

        {/* Minimalist Ivory Ceramic Mug */}
        <g>
          <path
            d="M506 72 C512 72 513 82 506 82"
            fill="none"
            stroke="#EDE5D5"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <rect x="484" y="66" width="23" height="22" rx="5" fill="#F7F3EA" />
          <rect x="484" y="66" width="23" height="4" rx="2" fill="#E3D9C5" />
        </g>
      </g>

      {/* Desk Top Surface (2.5D top plane + clean front edge) */}
      <path
        d="M36 74 C37 70 40 68 44 68 L636 68 C640 68 643 70 644 74 L658 106 L22 106 Z"
        fill="url(#heroDeskTop)"
      />
      {/* Centered soft contact shadow on tabletop directly under Wira's scarf */}
      <ellipse
        cx="340"
        cy="76"
        rx="68"
        ry="7"
        fill="url(#heroDeskMascotShadow)"
        className="transition-opacity duration-200"
        style={{ opacity: showMascotShadow ? 1 : 0 }}
      />
      {/* Front Rim Lip */}
      <rect x="18" y="102" width="644" height="16" rx="6" fill="#824F32" />
      <rect
        x="22"
        y="102"
        width="636"
        height="2.5"
        rx="1.25"
        fill="#BE845E"
        opacity="0.55"
      />

      {/* Front Legs */}
      <rect x="46" y="118" width="28" height="172" rx="6" fill="url(#heroDeskLegs)" />
      <rect x="606" y="118" width="28" height="172" rx="6" fill="url(#heroDeskLegs)" />

      {/* Main Front Apron Panel */}
      <rect x="74" y="118" width="532" height="58" rx="4" fill="url(#heroDeskFront)" />

      {/* Left & Right Minimalist Drawer Faces */}
      <rect
        x="90"
        y="128"
        width="112"
        height="38"
        rx="6"
        fill="#663C23"
        stroke="#8E5B3D"
        strokeWidth="1.2"
      />
      <rect x="134" y="144" width="24" height="5" rx="2.5" fill="url(#heroDeskGold)" />

      <rect
        x="478"
        y="128"
        width="112"
        height="38"
        rx="6"
        fill="#663C23"
        stroke="#8E5B3D"
        strokeWidth="1.2"
      />
      <rect x="522" y="144" width="24" height="5" rx="2.5" fill="url(#heroDeskGold)" />

      {/* Center Nusantara Antique Gold Geometric Line Inlay */}
      <g opacity="0.9">
        <rect
          x="218"
          y="130"
          width="244"
          height="34"
          rx="6"
          fill="#633A22"
          stroke="url(#heroDeskGold)"
          strokeWidth="1.5"
        />
        <line
          x1="234"
          y1="147"
          x2="322"
          y2="147"
          stroke="url(#heroDeskGold)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="358"
          y1="147"
          x2="446"
          y2="147"
          stroke="url(#heroDeskGold)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <rect
          x="334"
          y="141"
          width="12"
          height="12"
          rx="2"
          transform="rotate(45 340 147)"
          fill="#263A32"
          stroke="url(#heroDeskGold)"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  )
}
