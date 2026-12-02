import { useRef, type MouseEvent } from "react"
import { Link } from "react-router"
import { useReducedMotion } from "motion/react"
import { CloudCog, Code2, FlaskConical, UsersRound, type LucideIcon } from "lucide-react"

/* ============================================================
   TRUE 3D CONNECTED DIGITAL INFRASTRUCTURE VISUALIZATION
   Multi-plane CSS preserve-3d scene with:
   - Pointer-driven 3D camera parallax across every depth layer
   - Tilted isometric 3D holo-floor & orbital track rings
   - Central core pedestal with atmospheric light column
   - Extruded 3D capability cards with real Z-thickness, specular
     rim lighting, floating inner icons, and inclined 3D orbit
   ============================================================ */
const HERO_3D_STYLES = `
.infra-stage {
  position: relative;
  perspective: 1200px;
  perspective-origin: 50% 46%;
  --px: 0;
  --py: 0;
  --orbit-rx: 210px;
  --orbit-ry: 158px;
}

@media (min-width: 1024px) {
  .infra-stage {
    --orbit-rx: 176px;
    --orbit-ry: 148px;
  }
}

@media (min-width: 1280px) {
  .infra-stage {
    --orbit-rx: 234px;
    --orbit-ry: 184px;
  }
}

@media (min-width: 1536px) {
  .infra-stage {
    --orbit-rx: 286px;
    --orbit-ry: 210px;
  }
}

/* Unified 3D world rotated subtly by cursor movement */
.infra-world-3d {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  transform:
    rotateX(calc(var(--py) * -5.5deg))
    rotateY(calc(var(--px) * 7.5deg));
}

/* Tilted 3D holographic base platform beneath the core */
.infra-holo-floor {
  position: absolute;
  left: 50%;
  top: 56%;
  width: calc(var(--orbit-rx) * 1.85);
  height: calc(var(--orbit-rx) * 1.85);
  margin-left: calc(var(--orbit-rx) * -0.925);
  margin-top: calc(var(--orbit-rx) * -0.925);
  border-radius: 999px;
  pointer-events: none;
  transform-style: preserve-3d;
  transform: translate3d(0, 28px, -70px) rotateX(68deg);
  background:
    radial-gradient(circle at center, rgba(229, 34, 70, 0.22) 0%, rgba(181, 29, 57, 0.08) 42%, transparent 70%),
    repeating-radial-gradient(circle at center, rgba(255, 110, 140, 0.16) 0 1px, transparent 1px 44px);
  border: 1px solid rgba(255, 108, 138, 0.22);
  box-shadow:
    inset 0 0 42px rgba(229, 34, 70, 0.16),
    0 0 40px -10px rgba(229, 34, 70, 0.22);
}

/* Rotating conical energy sweep on the tilted 3D plane */
.infra-holo-sweep {
  position: absolute;
  inset: 14px;
  border-radius: 999px;
  border: 1px dashed rgba(255, 145, 168, 0.26);
  background: conic-gradient(
    from 0deg,
    rgba(255, 105, 135, 0.22) 0deg,
    rgba(255, 105, 135, 0.04) 55deg,
    transparent 120deg,
    transparent 360deg
  );
  animation: infra-ring-spin 18s linear infinite;
}

.infra-holo-outer-ring {
  position: absolute;
  left: 50%;
  top: 52%;
  width: calc(var(--orbit-rx) * 2 + 12px);
  height: calc(var(--orbit-rx) * 2 + 12px);
  margin-left: calc(var(--orbit-rx) * -1 - 6px);
  margin-top: calc(var(--orbit-rx) * -1 - 6px);
  border-radius: 999px;
  pointer-events: none;
  transform: translate3d(0, 6px, -28px) rotateX(56deg) rotateY(-4deg);
  border: 1px solid rgba(255, 118, 145, 0.34);
  box-shadow:
    inset 0 0 28px rgba(229, 34, 70, 0.12),
    0 0 22px rgba(229, 34, 70, 0.18);
}

.infra-holo-outer-ring::after {
  content: "";
  position: absolute;
  inset: -14px;
  border-radius: 999px;
  border: 1px dashed rgba(255, 135, 158, 0.22);
  animation: infra-ring-spin-rev 26s linear infinite;
}

@keyframes infra-ring-spin {
  from { transform: rotateZ(0deg); }
  to   { transform: rotateZ(360deg); }
}
@keyframes infra-ring-spin-rev {
  from { transform: rotateZ(360deg); }
  to   { transform: rotateZ(0deg); }
}

.infra-core-wrap {
  position: relative;
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform-style: preserve-3d;
  transform: translate3d(0, 10px, 14px);
}

.infra-core-float {
  transform-style: preserve-3d;
  animation: infra-float 8.5s ease-in-out infinite;
}
@keyframes infra-float {
  0%, 100% { transform: translate3d(0, 0px, 0); }
  50%      { transform: translate3d(0, -7px, 8px); }
}

.infra-core-pulse {
  animation: infra-core-glow 6s ease-in-out infinite;
}
@keyframes infra-core-glow {
  0%, 100% { opacity: 0.6; transform: translate(-50%, -50%) scale(0.96); }
  50%      { opacity: 0.95; transform: translate(-50%, -50%) scale(1.06); }
}

/* Orbiting 3D capability slot — keeps opacity: 1 so CSS preserve-3d never flattens */
.infra-orbit-slot {
  position: absolute;
  left: 50%;
  top: 49%;
  width: 154px;
  margin-left: -77px;
  margin-top: -58px;
  transform-style: preserve-3d;
  animation: infra-card-orbit 34s linear infinite;
  will-change: transform;
}

@media (min-width: 1280px) {
  .infra-orbit-slot {
    width: 174px;
    margin-left: -87px;
    margin-top: -62px;
  }
}

@media (min-width: 1536px) {
  .infra-orbit-slot {
    width: 192px;
    margin-left: -96px;
    margin-top: -66px;
  }
}

.infra-orbit-delay-0 { animation-delay: 0s; }
.infra-orbit-delay-1 { animation-delay: -8.5s; }
.infra-orbit-delay-2 { animation-delay: -17s; }
.infra-orbit-delay-3 { animation-delay: -25.5s; }

/* Gentle airborne vertical bobbing inside each slot */
.infra-fly-bob-0 { transform-style: preserve-3d; animation: infra-bob 4.4s ease-in-out infinite; }
.infra-fly-bob-1 { transform-style: preserve-3d; animation: infra-bob 4.8s ease-in-out -1.1s infinite; }
.infra-fly-bob-2 { transform-style: preserve-3d; animation: infra-bob 4.6s ease-in-out -2.3s infinite; }
.infra-fly-bob-3 { transform-style: preserve-3d; animation: infra-bob 5.0s ease-in-out -3.4s infinite; }
@keyframes infra-bob {
  0%, 100% { transform: translate3d(0, 0px, 0); }
  50%      { transform: translate3d(0, -6px, 8px); }
}

/* 16-step inclined 3D elliptical flight around the core with real Z displacement */
@keyframes infra-card-orbit {
  0% {
    transform: translate3d(calc(var(--orbit-rx) * 0.707), calc(var(--orbit-ry) * 0.68), 64px) scale(1.03) rotateY(-24deg) rotateX(-6deg);
    opacity: 1;
    z-index: 34;
  }
  6.25% {
    transform: translate3d(calc(var(--orbit-rx) * 0.383), calc(var(--orbit-ry) * 0.88), 86px) scale(1.06) rotateY(-14deg) rotateX(-8deg);
    opacity: 1;
    z-index: 35;
  }
  12.5% {
    transform: translate3d(0px, calc(var(--orbit-ry) * 0.94), 96px) scale(1.08) rotateY(0deg) rotateX(-9deg);
    opacity: 1;
    z-index: 36;
  }
  18.75% {
    transform: translate3d(calc(var(--orbit-rx) * -0.383), calc(var(--orbit-ry) * 0.88), 86px) scale(1.06) rotateY(14deg) rotateX(-8deg);
    opacity: 1;
    z-index: 35;
  }
  25% {
    transform: translate3d(calc(var(--orbit-rx) * -0.707), calc(var(--orbit-ry) * 0.68), 64px) scale(1.03) rotateY(24deg) rotateX(-6deg);
    opacity: 1;
    z-index: 34;
  }
  31.25% {
    transform: translate3d(calc(var(--orbit-rx) * -0.924), calc(var(--orbit-ry) * 0.36), 28px) scale(0.99) rotateY(30deg) rotateX(-2deg);
    opacity: 1;
    z-index: 31;
  }
  37.5% {
    transform: translate3d(calc(var(--orbit-rx) * -1), 0px, 0px) scale(0.95) rotateY(32deg) rotateX(2deg);
    opacity: 1;
    z-index: 29;
  }
  43.75% {
    transform: translate3d(calc(var(--orbit-rx) * -0.924), calc(var(--orbit-ry) * -0.36), -40px) scale(0.90) rotateY(28deg) rotateX(7deg);
    opacity: 1;
    z-index: 27;
  }
  50% {
    transform: translate3d(calc(var(--orbit-rx) * -0.707), calc(var(--orbit-ry) * -0.66), -70px) scale(0.87) rotateY(22deg) rotateX(11deg);
    opacity: 1;
    z-index: 26;
  }
  56.25% {
    transform: translate3d(calc(var(--orbit-rx) * -0.383), calc(var(--orbit-ry) * -0.84), -90px) scale(0.84) rotateY(12deg) rotateX(13deg);
    opacity: 1;
    z-index: 25;
  }
  62.5% {
    transform: translate3d(0px, calc(var(--orbit-ry) * -0.90), -98px) scale(0.83) rotateY(0deg) rotateX(14deg);
    opacity: 1;
    z-index: 25;
  }
  68.75% {
    transform: translate3d(calc(var(--orbit-rx) * 0.383), calc(var(--orbit-ry) * -0.84), -90px) scale(0.84) rotateY(-12deg) rotateX(13deg);
    opacity: 1;
    z-index: 25;
  }
  75% {
    transform: translate3d(calc(var(--orbit-rx) * 0.707), calc(var(--orbit-ry) * -0.66), -70px) scale(0.87) rotateY(-22deg) rotateX(11deg);
    opacity: 1;
    z-index: 26;
  }
  81.25% {
    transform: translate3d(calc(var(--orbit-rx) * 0.924), calc(var(--orbit-ry) * -0.36), -40px) scale(0.90) rotateY(-28deg) rotateX(7deg);
    opacity: 1;
    z-index: 27;
  }
  87.5% {
    transform: translate3d(var(--orbit-rx), 0px, 0px) scale(0.95) rotateY(-32deg) rotateX(2deg);
    opacity: 1;
    z-index: 29;
  }
  93.75% {
    transform: translate3d(calc(var(--orbit-rx) * 0.924), calc(var(--orbit-ry) * 0.36), 28px) scale(0.99) rotateY(-30deg) rotateX(-2deg);
    opacity: 1;
    z-index: 31;
  }
  100% {
    transform: translate3d(calc(var(--orbit-rx) * 0.707), calc(var(--orbit-ry) * 0.68), 64px) scale(1.03) rotateY(-24deg) rotateX(-6deg);
    opacity: 1;
    z-index: 34;
  }
}

/* True extruded 3D card slab with backing depth plate + popped inner elements */
.infra-card-3d {
  position: relative;
  transform-style: preserve-3d;
  background: linear-gradient(
    142deg,
    rgba(68, 56, 76, 0.96) 0%,
    rgba(16, 12, 18, 0.98) 54%,
    rgba(92, 14, 34, 0.96) 100%
  );
  border: 1px solid rgba(255, 110, 140, 0.62);
  box-shadow:
    0 22px 34px -14px rgba(0, 0, 0, 0.94),
    0 0 22px -6px rgba(240, 40, 80, 0.45),
    inset 0 1px 0 rgba(255, 255, 255, 0.48),
    inset 0 -1px 0 rgba(255, 110, 140, 0.45);
  transition:
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

/* Physical 3D slab thickness visible whenever the card tilts/banks */
.infra-card-3d::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 15px;
  background: linear-gradient(180deg, #4b1020 0%, #24060e 55%, #120307 100%);
  border: 1px solid rgba(255, 86, 122, 0.4);
  transform: translate3d(0, 7px, -11px);
  pointer-events: none;
  box-shadow: 0 18px 26px -10px rgba(0, 0, 0, 0.95);
}

/* Specular diagonal glass sheen on the front face */
.infra-card-3d::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 15px;
  background: linear-gradient(
    125deg,
    rgba(255, 255, 255, 0.16) 0%,
    rgba(255, 255, 255, 0.03) 34%,
    transparent 62%
  );
  pointer-events: none;
}

.infra-card-3d:hover {
  border-color: rgba(255, 178, 196, 0.95);
  box-shadow:
    0 26px 40px -12px rgba(0, 0, 0, 0.95),
    0 0 30px -4px rgba(255, 56, 94, 0.72),
    inset 0 1px 0 rgba(255, 255, 255, 0.65),
    inset 0 -1px 0 rgba(255, 145, 170, 0.72);
  transform: translate3d(0, -5px, 14px) scale(1.04);
}

.infra-pop-icon {
  transform: translateZ(16px);
}
.infra-pop-text {
  transform: translateZ(10px);
}
.infra-pop-bar {
  transform: translateZ(8px);
}

/* Mobile 3D-beveled card */
.infra-card-flat {
  position: relative;
  background: linear-gradient(
    145deg,
    rgba(58, 48, 66, 0.96) 0%,
    rgba(16, 12, 18, 0.98) 58%,
    rgba(84, 12, 32, 0.96) 100%
  );
  border: 1px solid rgba(255, 96, 130, 0.56);
  box-shadow:
    0 12px 20px -10px rgba(0, 0, 0, 0.9),
    0 4px 0 #330815,
    inset 0 1px 0 rgba(255, 255, 255, 0.36);
}

/* SVG Orbital Track Pulse Animations */
.infra-orbit-pulse {
  stroke-dasharray: 56 480;
  stroke-dashoffset: 536;
  animation: infra-orbit-flow 7.5s linear infinite;
}
.infra-orbit-pulse-rev {
  stroke-dasharray: 42 460;
  stroke-dashoffset: 0;
  animation: infra-orbit-flow-rev 9.5s linear infinite;
}
@keyframes infra-orbit-flow {
  from { stroke-dashoffset: 536; }
  to   { stroke-dashoffset: 0; }
}
@keyframes infra-orbit-flow-rev {
  from { stroke-dashoffset: 0; }
  to   { stroke-dashoffset: 502; }
}

.infra-node-glow {
  animation: infra-node 5s ease-in-out infinite;
}
.infra-node-glow-1 { animation-delay: 1.2s; }
.infra-node-glow-2 { animation-delay: 2.5s; }
.infra-node-glow-3 { animation-delay: 3.7s; }
@keyframes infra-node {
  0%, 100% { opacity: 0.65; }
  50%      { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .infra-holo-sweep,
  .infra-holo-outer-ring::after,
  .infra-core-float,
  .infra-core-pulse,
  .infra-orbit-slot,
  .infra-fly-bob-0,
  .infra-fly-bob-1,
  .infra-fly-bob-2,
  .infra-fly-bob-3,
  .infra-orbit-pulse,
  .infra-orbit-pulse-rev,
  .infra-node-glow {
    animation: none;
  }
  .infra-orbit-pulse,
  .infra-orbit-pulse-rev {
    display: none;
  }
  .infra-orbit-delay-0 { transform: translate3d(calc(var(--orbit-rx) * 0.707), calc(var(--orbit-ry) * 0.68), 64px) rotateY(-24deg) rotateX(-6deg); z-index: 34; }
  .infra-orbit-delay-1 { transform: translate3d(calc(var(--orbit-rx) * -0.707), calc(var(--orbit-ry) * 0.68), 64px) rotateY(24deg) rotateX(-6deg); z-index: 34; }
  .infra-orbit-delay-2 { transform: translate3d(calc(var(--orbit-rx) * -0.707), calc(var(--orbit-ry) * -0.66), -70px) scale(0.87) rotateY(22deg) rotateX(11deg); z-index: 26; }
  .infra-orbit-delay-3 { transform: translate3d(calc(var(--orbit-rx) * 0.707), calc(var(--orbit-ry) * -0.66), -70px) scale(0.87) rotateY(-22deg) rotateX(11deg); z-index: 26; }
  .infra-world-3d {
    transition: none;
    transform: none;
  }
  .infra-card-3d:hover {
    transform: none;
  }
}
`

/* ============================================================
   TECHNOLOGY CAPABILITY MODULES (4 core ADITI practices)
   ============================================================ */
type ModuleDef = {
  id: string
  title: string
  to: string
  icon: LucideIcon
  delayClass: string
  bobClass: string
}

const MODULES: ModuleDef[] = [
  {
    id: "outsourcing",
    title: "Engineers Outsourcing",
    to: "/what-we-do/engineers-outsourcing",
    icon: UsersRound,
    delayClass: "infra-orbit-delay-0",
    bobClass: "infra-fly-bob-0",
  },
  {
    id: "rnd",
    title: "Research & Development",
    to: "/what-we-do/research-and-development",
    icon: FlaskConical,
    delayClass: "infra-orbit-delay-1",
    bobClass: "infra-fly-bob-1",
  },
  {
    id: "software",
    title: "Software Development",
    to: "/what-we-do/software-development",
    icon: Code2,
    delayClass: "infra-orbit-delay-2",
    bobClass: "infra-fly-bob-2",
  },
  {
    id: "transformation",
    title: "Digital Transformation",
    to: "/what-we-do/digital-transformation",
    icon: CloudCog,
    delayClass: "infra-orbit-delay-3",
    bobClass: "infra-fly-bob-3",
  },
]

function CapabilityModule({
  mod,
  compact = false,
}: {
  mod: ModuleDef
  compact?: boolean
}) {
  const Icon = mod.icon

  if (compact) {
    return (
      <Link to={mod.to} className="infra-card-flat group block rounded-xl p-4">
        <div className="inline-grid size-10 place-items-center rounded-lg border border-[#ff7a92]/40 bg-[#B51D39]/25">
          <Icon className="size-5 text-[#ff7a92]" strokeWidth={1.6} />
        </div>
        <span className="mt-3 block text-[13px] font-semibold leading-[1.28] text-white">
          {mod.title}
        </span>
        <div className="mt-2.5 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#ff4a6e] to-[#ff9eb0]/70" />
      </Link>
    )
  }

  return (
    <div className={`infra-orbit-slot ${mod.delayClass}`}>
      <div className={mod.bobClass}>
        <Link
          to={mod.to}
          className="infra-card-3d group block w-full rounded-[15px] px-4 py-4 xl:px-5 xl:py-[18px]"
        >
          <div className="infra-pop-icon inline-grid size-10 place-items-center rounded-lg border border-[#ff859d]/45 bg-[linear-gradient(145deg,rgba(240,42,78,0.28),rgba(120,14,34,0.35))] shadow-[0_6px_14px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.25)] transition-transform duration-300 group-hover:scale-105">
            <Icon className="size-5 text-[#ff8aa0]" strokeWidth={1.65} />
          </div>
          <span className="infra-pop-text mt-3 block text-[13px] font-semibold leading-[1.3] tracking-[-0.01em] text-white xl:text-[15px]">
            {mod.title}
          </span>
          <div className="infra-pop-bar mt-3 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#ff4468] to-[#ffa6b8]/90 transition-all duration-300 group-hover:w-20" />
        </Link>
      </div>
    </div>
  )
}

/* ============================================================
   ORBITAL DATA NETWORK SVG (Aligned with tilted 3D flight path)
   ============================================================ */
const SPHERE_NODES: Array<{ x: number; y: number; r: number }> = [
  { x: 112, y: 312, r: 5.5 },  // Left orbital node
  { x: 708, y: 312, r: 5.5 },  // Right orbital node
  { x: 410, y: 504, r: 6 },    // Front (closer/larger) node
  { x: 410, y: 120, r: 4 },    // Back (receded/smaller) node
  { x: 214, y: 318, r: 4.5 },  // Inner left waist node
  { x: 606, y: 318, r: 4.5 },  // Inner right waist node
]

function DataNetworkOverlay() {
  return (
    <svg
      viewBox="0 0 820 620"
      className="pointer-events-none absolute inset-0 z-[15] h-full w-full"
      style={{ transform: "translateZ(-18px)" }}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="infra-orbit-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255, 92, 124, 0.45)" />
          <stop offset="50%" stopColor="rgba(255, 195, 208, 0.85)" />
          <stop offset="100%" stopColor="rgba(255, 92, 124, 0.45)" />
        </linearGradient>
        <radialGradient id="infra-sphere" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="32%" stopColor="#ff8ca2" />
          <stop offset="68%" stopColor="#b51d39" />
          <stop offset="100%" stopColor="#26060d" />
        </radialGradient>
      </defs>

      {/* Primary orbital track */}
      <ellipse
        cx="410"
        cy="312"
        rx="298"
        ry="192"
        stroke="url(#infra-orbit-grad)"
        strokeWidth="1.35"
      />
      <ellipse
        cx="410"
        cy="312"
        rx="298"
        ry="192"
        stroke="#ffd6df"
        strokeWidth="2"
        strokeLinecap="round"
        className="infra-orbit-pulse"
      />

      {/* Counter-inclined secondary wireframe orbit for depth */}
      <ellipse
        cx="410"
        cy="312"
        rx="320"
        ry="136"
        transform="rotate(-11 410 312)"
        stroke="rgba(255, 110, 140, 0.22)"
        strokeWidth="1"
        strokeDasharray="5 7"
      />

      {/* Tight double isometric rings hugging the core */}
      <ellipse cx="410" cy="318" rx="196" ry="80" stroke="rgba(255, 90, 122, 0.46)" strokeWidth="1.25" />
      <ellipse cx="410" cy="318" rx="176" ry="70" stroke="rgba(255, 175, 192, 0.28)" strokeWidth="1" />
      <ellipse
        cx="410"
        cy="318"
        rx="196"
        ry="80"
        stroke="#ff9eb0"
        strokeWidth="1.6"
        strokeLinecap="round"
        className="infra-orbit-pulse-rev"
      />

      {/* Radial spoke guides */}
      <line x1="112" y1="312" x2="270" y2="316" stroke="rgba(255, 92, 124, 0.34)" strokeWidth="1" />
      <line x1="550" y1="316" x2="708" y2="312" stroke="rgba(255, 92, 124, 0.34)" strokeWidth="1" />

      {/* 3D metallic sphere nodes scaled by depth */}
      {SPHERE_NODES.map((n, idx) => (
        <g key={idx} className={`infra-node-glow ${idx > 0 ? `infra-node-glow-${idx % 4}` : ""}`}>
          <circle cx={n.x} cy={n.y} r={n.r + 3.5} fill="rgba(255, 74, 110, 0.24)" />
          <circle cx={n.x} cy={n.y} r={n.r} fill="url(#infra-sphere)" />
        </g>
      ))}
    </svg>
  )
}

/* ============================================================
   REALISTIC CORE VISUAL
   ============================================================ */
function CoreArtwork({ compact = false }: { compact?: boolean }) {
  return (
    <div className="infra-core-wrap">
      {/* Grounded crimson ambient under-glow */}
      <div
        className="infra-core-pulse pointer-events-none absolute left-1/2 top-[58%] rounded-full"
        style={{
          width: compact ? 220 : 340,
          height: compact ? 120 : 185,
          background:
            "radial-gradient(ellipse at center, rgba(240, 42, 78, 0.38) 0%, rgba(181, 29, 57, 0.14) 55%, transparent 78%)",
          transform: "translate(-50%, -50%) translateZ(-20px)",
        }}
        aria-hidden="true"
      />

      <div className="infra-core-float relative flex items-center justify-center">
        {/* Vertical spire glow column */}
        <div
          className="pointer-events-none absolute left-1/2 top-[2%] -translate-x-1/2"
          style={{
            width: compact ? 64 : 96,
            height: compact ? 80 : 126,
            background:
              "linear-gradient(to top, rgba(255, 165, 185, 0.34) 0%, rgba(255, 92, 124, 0.12) 52%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, #000 35%, #000 65%, transparent)",
            maskImage: "linear-gradient(90deg, transparent, #000 35%, #000 65%, transparent)",
          }}
          aria-hidden="true"
        />

        <img
          src="/assets/hero-core.png"
          alt="ADITI connected digital infrastructure core"
          className={`pointer-events-none select-none object-contain ${
            compact
              ? "w-full max-w-[300px]"
              : "w-[295px] lg:w-[275px] xl:w-[360px] 2xl:w-[420px]"
          }`}
        />
      </div>
    </div>
  )
}

/* ============================================================
   EXPORTED HERO INFRASTRUCTURE COMPONENT
   ============================================================ */
export function HeroInfrastructure() {
  const stageRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const reduce = useReducedMotion()

  function onMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce || !stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2

    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      stageRef.current?.style.setProperty("--px", nx.toFixed(3))
      stageRef.current?.style.setProperty("--py", ny.toFixed(3))
    })
  }

  function onMouseLeave() {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    stageRef.current?.style.setProperty("--px", "0")
    stageRef.current?.style.setProperty("--py", "0")
  }

  return (
    <>
      <style>{HERO_3D_STYLES}</style>

      {/* Desktop & Tablet: true CSS 3D diorama with responsive bounds (no edge clipping) */}
      <div
        ref={stageRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="infra-stage relative mx-auto hidden h-[490px] w-full max-w-[640px] select-none md:block lg:h-[530px] lg:max-w-[590px] xl:h-[590px] xl:max-w-[730px] 2xl:h-[620px] 2xl:max-w-[800px]"
      >
        <div className="infra-world-3d">
          {/* 3D Tilted Holo Floor + Conic Energy Sweep */}
          <div className="infra-holo-floor" aria-hidden="true">
            <div className="infra-holo-sweep" />
          </div>

          {/* Tilted 3D Orbital Track */}
          <div className="infra-holo-outer-ring" aria-hidden="true" />

          {/* SVG Orbital Pulses & 3D Metallic Nodes */}
          <DataNetworkOverlay />

          {/* Central 3D Core Platform */}
          <div className="pointer-events-none relative z-20 h-full w-full" style={{ transformStyle: "preserve-3d" }}>
            <CoreArtwork />
          </div>

          {/* Extruded 3D Capability Cards orbiting with real Z-depth */}
          {MODULES.map((mod) => (
            <CapabilityModule key={mod.id} mod={mod} />
          ))}
        </div>
      </div>

      {/* Mobile: 3D tilted holo disc + core + 2x2 beveled capability cards */}
      <div className="md:hidden">
        <div className="infra-stage relative mx-auto w-full max-w-[340px] overflow-visible py-2">
          <div
            className="pointer-events-none absolute left-1/2 top-[60%] size-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ff6b86]/25"
            style={{
              transform: "translate(-50%, -50%) rotateX(68deg)",
              background:
                "radial-gradient(circle, rgba(229,34,70,0.22) 0%, rgba(181,29,57,0.06) 55%, transparent 74%)",
            }}
            aria-hidden="true"
          />
          <CoreArtwork compact />
        </div>

        <svg viewBox="0 0 320 28" className="mx-auto block h-7 w-full max-w-[320px]" fill="none" aria-hidden="true">
          <path d="M160 0 V14 M80 14 H240 M80 14 V28 M240 14 V28" stroke="rgba(255, 92, 124, 0.55)" strokeWidth="1.2" />
          <circle cx="160" cy="14" r="2.5" fill="#ff5c7c" />
        </svg>

        <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2">
          {MODULES.map((mod) => (
            <CapabilityModule key={mod.id} mod={mod} compact />
          ))}
        </div>
      </div>
    </>
  )
}

export default HeroInfrastructure
