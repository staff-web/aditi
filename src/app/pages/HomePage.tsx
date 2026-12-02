import { useRef, useState, type ReactNode } from "react"
import { Link } from "react-router"
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react"
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  ChevronLeft,
  ChevronRight,
  CloudCog,
  Code2,
  FlaskConical,
  Quote,
  User,
  UsersRound,
  type LucideIcon,
} from "lucide-react"
import { HeroInfrastructure } from "../components/HeroInfrastructure"

/* ============================================================
   STYLES
   ============================================================ */
export const STYLES = `
html { scroll-behavior: smooth; }

.ax-label {
  display: inline-flex; align-items: center; gap: .65rem;
  font-size: 11px; font-weight: 600; letter-spacing: .24em; text-transform: uppercase; color: #ff859d;
}
.ax-label::before {
  content: ""; width: 28px; height: 1px;
  background: linear-gradient(90deg, transparent, #ff5c7c);
}

.ax-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: .75rem;
  min-height: 52px; border-radius: 12px; padding: .6rem .65rem .6rem 1.45rem;
  font-size: .95rem; font-weight: 600; letter-spacing: -.01em; color: #fff;
  transition: transform .28s cubic-bezier(.22,1,.36,1), background .28s, border-color .28s, box-shadow .28s;
}
.ax-btn svg { transition: transform .28s cubic-bezier(.22,1,.36,1); }
.ax-btn:hover { transform: translateY(-2px); }
.ax-btn:hover svg { transform: translateX(2px); }
.ax-btn-primary {
  border: 1px solid rgba(255,134,158,.46);
  background: linear-gradient(180deg, #e0274a 0%, #b51d39 100%);
  box-shadow: 0 10px 24px -8px rgba(218,28,66,.55), inset 0 1px 0 rgba(255,224,230,.32);
}
.ax-btn-primary:hover {
  border-color: rgba(255,172,188,.72);
  background: linear-gradient(180deg, #ec2f53 0%, #c1203e 100%);
  box-shadow: 0 14px 30px -8px rgba(240,42,78,.62), inset 0 1px 0 rgba(255,235,238,.42);
}
.ax-btn-chip {
  display: inline-grid; place-items: center;
  width: 34px; height: 34px; border-radius: 8px;
  background: rgba(255,255,255,.15);
  border: 1px solid rgba(255,255,255,.22);
}
.ax-btn-ghost {
  padding: .85rem 1.55rem;
  border: 1px solid rgba(255,255,255,.2);
  background: linear-gradient(180deg, rgba(255,255,255,.08), rgba(255,255,255,.03));
  box-shadow: inset 0 1px 0 rgba(255,255,255,.14);
}
.ax-btn-ghost:hover {
  border-color: rgba(255,120,146,.5);
  background: linear-gradient(180deg, rgba(255,255,255,.13), rgba(181,29,57,.14));
}

.ax-panel {
  background: linear-gradient(140deg, rgba(255,255,255,.10) 0%, rgba(18,16,22,.82) 48%, rgba(181,29,57,.14) 100%);
  border: 1px solid rgba(255,105,135,.22);
  box-shadow:
    0 14px 28px -14px rgba(0,0,0,.85),
    inset 0 1px 0 rgba(255,255,255,.22),
    inset 0 -1px 0 rgba(181,29,57,.28);
}

.ax-grid {
  background-image:
    linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px);
  background-size: 64px 64px;
}

.ax-grad {
  background: linear-gradient(102deg, #ffffff 0%, #ffb5c3 34%, #ff3b62 68%, #b51d39 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}

/* ---------- HERO BACKGROUND SCAN (dual-axis, synchronized bidirectional) ---------- */
@property --scan {
  syntax: "<percentage>";
  inherits: true;
  initial-value: -2%;
}
@property --scan-x {
  syntax: "<percentage>";
  inherits: true;
  initial-value: -2%;
}
.hx-scan {
  animation:
    hx-scan-y 12s cubic-bezier(.45,.05,.55,.95) infinite alternate,
    hx-scan-x 12s cubic-bezier(.45,.05,.55,.95) infinite alternate;
}
@keyframes hx-scan-y {
  0%   { --scan: -2%; }
  100% { --scan: 102%; }
}
@keyframes hx-scan-x {
  0%   { --scan-x: -2%; }
  100% { --scan-x: 102%; }
}

.hx-lit {
  background-image:
    radial-gradient(circle, rgba(255,155,175,.95) 1.3px, transparent 1.9px),
    linear-gradient(rgba(224,86,110,.38) 1px, transparent 1px),
    linear-gradient(90deg, rgba(224,86,110,.38) 1px, transparent 1px);
  background-size: 64px 64px;
  background-position: -32px -32px, 0 0, 0 0;
  -webkit-mask-image: linear-gradient(180deg, transparent calc(var(--scan, -2%) - 15%), #000 var(--scan, -2%), transparent calc(var(--scan, -2%) + 15%));
          mask-image: linear-gradient(180deg, transparent calc(var(--scan, -2%) - 15%), #000 var(--scan, -2%), transparent calc(var(--scan, -2%) + 15%));
}

.hx-lit-v {
  background-image:
    radial-gradient(circle, rgba(255,155,175,.95) 1.3px, transparent 1.9px),
    linear-gradient(rgba(224,86,110,.36) 1px, transparent 1px),
    linear-gradient(90deg, rgba(224,86,110,.36) 1px, transparent 1px);
  background-size: 64px 64px;
  background-position: -32px -32px, 0 0, 0 0;
  -webkit-mask-image: linear-gradient(90deg, transparent calc(var(--scan-x, -2%) - 15%), #000 var(--scan-x, -2%), transparent calc(var(--scan-x, -2%) + 15%));
          mask-image: linear-gradient(90deg, transparent calc(var(--scan-x, -2%) - 15%), #000 var(--scan-x, -2%), transparent calc(var(--scan-x, -2%) + 15%));
}

.hx-beam, .hx-trail, .hx-beam-v, .hx-trail-v { position: absolute; pointer-events: none; }
.hx-beam {
  left: 0; right: 0;
  top: var(--scan, -2%); height: 1px;
  background: linear-gradient(90deg, transparent 0%, rgba(224,86,110,.28) 8%, rgba(255,170,188,.95) 50%, rgba(224,86,110,.28) 92%, transparent 100%);
  box-shadow: 0 0 12px rgba(224,86,110,.45);
}
.hx-trail {
  left: 0; right: 0;
  top: var(--scan, -2%); height: 220px; transform: translateY(-50%);
  background: linear-gradient(180deg, rgba(181,29,57,0) 0%, rgba(181,29,57,.14) 50%, rgba(181,29,57,0) 100%);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent);
}
.hx-spark {
  position: absolute; top: -1px; height: 3px; width: 200px; left: -20%;
  background: linear-gradient(90deg, transparent, #fff, transparent);
  animation: hx-spark 4.5s ease-in-out infinite alternate;
}
@keyframes hx-spark { from { left: -12%; } to { left: 102%; } }

.hx-beam-v {
  top: 0; bottom: 0;
  left: var(--scan-x, -2%); width: 1px;
  background: linear-gradient(180deg, transparent 0%, rgba(224,86,110,.28) 10%, rgba(255,170,188,.95) 50%, rgba(224,86,110,.28) 90%, transparent 100%);
  box-shadow: 0 0 12px rgba(224,86,110,.42);
}
.hx-trail-v {
  top: 0; bottom: 0;
  left: var(--scan-x, -2%); width: 220px; transform: translateX(-50%);
  background: linear-gradient(90deg, rgba(181,29,57,0) 0%, rgba(181,29,57,.13) 50%, rgba(181,29,57,0) 100%);
  -webkit-mask-image: linear-gradient(180deg, transparent, #000 22%, #000 78%, transparent);
          mask-image: linear-gradient(180deg, transparent, #000 22%, #000 78%, transparent);
}
.hx-spark-v {
  position: absolute; left: -1px; width: 3px; height: 180px; top: -16%;
  background: linear-gradient(180deg, transparent, #fff, transparent);
  animation: hx-spark-v 4.5s ease-in-out infinite alternate;
}
@keyframes hx-spark-v { from { top: -14%; } to { top: 102%; } }

/* ---------- SERVICE FRAME SCAN (active service only) ---------- */
.dg-grid {
  background-image:
    linear-gradient(rgba(224,86,110,.16) 1px, transparent 1px),
    linear-gradient(90deg, rgba(224,86,110,.16) 1px, transparent 1px);
  background-size: 24px 24px;
  animation: dg-grid-in .7s ease-out both;
}
@keyframes dg-grid-in { from { opacity: 0; } to { opacity: 1; } }

.dg-scan {
  position: absolute; left: 0; right: 0; top: 0; height: 42%;
  background: linear-gradient(180deg, transparent 0%, rgba(181,29,57,.18) 80%, rgba(255,170,186,.85) 100%);
  border-bottom: 1px solid rgba(255,170,186,.9);
  box-shadow: 0 6px 18px rgba(224,86,110,.45);
  pointer-events: none;
  animation: dg-scan 2.8s cubic-bezier(.45,.05,.55,.95) infinite;
}
@keyframes dg-scan {
  0%   { transform: translateY(-100%); }
  100% { transform: translateY(250%); }
}

.dg-node { animation: dg-node 2.8s ease-in-out infinite; }
@keyframes dg-node {
  0%, 100% { opacity: .45; }
  50%      { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .hx-scan, .hx-spark, .hx-spark-v, .dg-scan, .dg-node, .dg-grid { animation: none; }
  .hx-lit, .hx-lit-v, .hx-beam, .hx-trail, .hx-beam-v, .hx-trail-v, .dg-scan { display: none; }
  .ax-btn:hover { transform: none; }
}
`

/* ============================================================
   DATA
   ============================================================ */
const asset = (name: string) => `/assets/${name}`

export type ServiceTheme = {
  accent: string
  light: string
  solid: string
  cardBg: string
  borderColor: string
  glowShadow: string
  iconBg: string
  iconBorder: string
  ctaBg: string
  ctaBorder: string
  ambientGlow: string
}

export type Service = {
  number: string
  title: string
  to: string
  tagline: string
  description: string
  deliverables: string[]
  bestFor: string
  outcome: string
  icon: LucideIcon
  variant: 0 | 1 | 2 | 3
  image: string
  theme: ServiceTheme
}

export const services: Service[] = [
  {
    number: "01",
    title: "Software Development",
    to: "/what-we-do/software-development",
    tagline: "Web, mobile and AI products built to last.",
    description:
      "We design and build the product end to end: architecture, interface, backend and deployment. Every release is tested, documented and ready for your team to own.",
    deliverables: [
      "Web and mobile applications",
      "Enterprise and internal platforms",
      "AI-powered features and integrations",
      "APIs and cloud-ready backends",
    ],
    bestFor: "Companies launching a new product or replacing one that no longer fits.",
    outcome: "A production system your users rely on, with source code and docs handed over.",
    icon: Code2,
    variant: 0,
    image: "service-01-software.jpg",
    theme: {
      accent: "#ff7a92",
      light: "#ffa8b8",
      solid: "#e52246",
      cardBg:
        "linear-gradient(135deg, rgba(229, 34, 70, 0.24) 0%, rgba(12, 8, 10, 0.95) 48%, rgba(92, 10, 26, 0.22) 100%)",
      borderColor: "rgba(255, 107, 134, 0.38)",
      glowShadow:
        "0 24px 68px -18px rgba(229, 34, 70, 0.42), inset 0 1px 0 rgba(255, 190, 205, 0.24)",
      iconBg: "rgba(181, 29, 57, 0.24)",
      iconBorder: "rgba(255, 107, 134, 0.52)",
      ctaBg: "linear-gradient(180deg, rgba(229, 34, 70, 0.34) 0%, rgba(140, 16, 40, 0.28) 100%)",
      ctaBorder: "rgba(255, 122, 146, 0.62)",
      ambientGlow:
        "radial-gradient(circle at 75% 50%, rgba(229, 34, 70, 0.22), rgba(140, 16, 40, 0.08) 44%, transparent 68%)",
    },
  },
  {
    number: "02",
    title: "Digital Transformation",
    to: "/what-we-do/digital-transformation",
    tagline: "Move from spreadsheets and paper to connected systems.",
    description:
      "We map how your business actually runs, then replace the manual steps with software your staff will use. Our work for SMEs, such as money exchange management, starts the same way.",
    deliverables: [
      "Process review and roadmap",
      "Legacy system migration to the cloud",
      "Workflow automation and dashboards",
      "Staff training and rollout support",
    ],
    bestFor: "SMEs and enterprises still running on manual or fragmented tools.",
    outcome: "Fewer manual errors, faster reporting and one source of truth for your data.",
    icon: CloudCog,
    variant: 1,
    image: "service-02-transformation.jpg",
    theme: {
      accent: "#60a5fa",
      light: "#93c5fd",
      solid: "#2b7fff",
      cardBg:
        "linear-gradient(225deg, rgba(43, 127, 255, 0.26) 0%, rgba(7, 10, 18, 0.95) 48%, rgba(14, 52, 128, 0.22) 100%)",
      borderColor: "rgba(96, 165, 250, 0.38)",
      glowShadow:
        "0 24px 68px -18px rgba(43, 127, 255, 0.42), inset 0 1px 0 rgba(185, 218, 255, 0.24)",
      iconBg: "rgba(37, 99, 235, 0.24)",
      iconBorder: "rgba(96, 165, 250, 0.52)",
      ctaBg: "linear-gradient(180deg, rgba(43, 127, 255, 0.34) 0%, rgba(22, 74, 178, 0.28) 100%)",
      ctaBorder: "rgba(96, 165, 250, 0.62)",
      ambientGlow:
        "radial-gradient(circle at 28% 50%, rgba(43, 127, 255, 0.22), rgba(20, 70, 160, 0.08) 44%, transparent 68%)",
    },
  },
  {
    number: "03",
    title: "Research & Development",
    to: "/what-we-do/research-and-development",
    tagline: "Test the idea before you fund the build.",
    description:
      "We run short, focused experiments to find out what is feasible, what it costs and which approach to take, so the decision to build rests on evidence.",
    deliverables: [
      "Feasibility studies and proofs of concept",
      "AI and data experiments",
      "Architecture and vendor evaluation",
      "Technical reports with clear recommendations",
    ],
    bestFor: "Teams exploring AI or new technology without a proven path yet.",
    outcome: "A working prototype and a go or no-go recommendation.",
    icon: FlaskConical,
    variant: 2,
    image: "service-03-rnd.jpg",
    theme: {
      accent: "#b388ff",
      light: "#d4bfff",
      solid: "#8d4eff",
      cardBg:
        "linear-gradient(45deg, rgba(141, 78, 255, 0.26) 0%, rgba(10, 7, 16, 0.95) 48%, rgba(68, 24, 138, 0.22) 100%)",
      borderColor: "rgba(179, 136, 255, 0.38)",
      glowShadow:
        "0 24px 68px -18px rgba(141, 78, 255, 0.42), inset 0 1px 0 rgba(220, 200, 255, 0.24)",
      iconBg: "rgba(124, 58, 237, 0.24)",
      iconBorder: "rgba(179, 136, 255, 0.52)",
      ctaBg: "linear-gradient(180deg, rgba(141, 78, 255, 0.34) 0%, rgba(84, 34, 176, 0.28) 100%)",
      ctaBorder: "rgba(179, 136, 255, 0.62)",
      ambientGlow:
        "radial-gradient(circle at 35% 58%, rgba(141, 78, 255, 0.22), rgba(80, 32, 168, 0.08) 44%, transparent 68%)",
    },
  },
  {
    number: "04",
    title: "Engineers Outsourcing",
    to: "/what-we-do/engineers-outsourcing",
    tagline: "Engineers who join your team and ship with it.",
    description:
      "Dedicated developers, QA and DevOps work inside your process and tools. You set the priorities; we supply reliable people and keep communication open.",
    deliverables: [
      "Dedicated developers, QA and DevOps",
      "Team size that scales up or down",
      "Work inside your tools and rituals",
      "Regular reporting and a single point of contact",
    ],
    bestFor: "Overseas and local teams that need capacity without a long hiring cycle.",
    outcome: "More shipped work from day one, with long-term engineers who know your code.",
    icon: UsersRound,
    variant: 3,
    image: "service-04-outsourcing.jpg",
    theme: {
      accent: "#4ade98",
      light: "#86f4be",
      solid: "#1ad17a",
      cardBg:
        "linear-gradient(315deg, rgba(26, 209, 122, 0.24) 0%, rgba(6, 12, 9, 0.95) 48%, rgba(12, 92, 54, 0.22) 100%)",
      borderColor: "rgba(74, 222, 152, 0.36)",
      glowShadow:
        "0 24px 68px -18px rgba(26, 209, 122, 0.38), inset 0 1px 0 rgba(185, 252, 220, 0.22)",
      iconBg: "rgba(16, 185, 104, 0.22)",
      iconBorder: "rgba(74, 222, 152, 0.5)",
      ctaBg: "linear-gradient(180deg, rgba(26, 209, 122, 0.30) 0%, rgba(14, 112, 66, 0.26) 100%)",
      ctaBorder: "rgba(74, 222, 152, 0.58)",
      ambientGlow:
        "radial-gradient(circle at 72% 58%, rgba(26, 209, 122, 0.20), rgba(14, 110, 64, 0.08) 44%, transparent 68%)",
    },
  },
]

const testimonials = [
  {
    quote:
      "Advanced Soft has had a positive experience working with ADITI. Their team communicates clearly, responds sincerely, and works flexibly when project requirements change.",
    name: "Mr. Noriaki Koyanagi",
    country: "Japan",
    role: "CEO of Advanced Soft Co., Ltd",
  },
  {
    quote:
      "Very proactive team and goes beyond their scope of work. Tremendously helpful and works from the client's perspective.",
    name: "Mr. David Ng",
    country: "Singapore",
    role: "CTO of Ventra Technologies",
  },
  {
    quote:
      "ADITI team has been working with us for more than 3 years. The team is reliable, delivering excellent work and fulfilling their obligations on time.",
    name: "Mr. Chhay Iem Lim",
    country: "Netherlands",
    role: "Founder of Sing Platform",
  },
]

const articles = [
  { image: "d673e.png", title: "Why do SMEs in Cambodia need money exchange management system?", date: "2025-03-31" },
  { image: "e4bf5.png", title: "Why do SMEs in Cambodia need money exchange management system?", date: "2025-03-31" },
  { image: "85cf7.png", title: "Why do SMEs in Cambodia need money exchange management system?", date: "2025-03-31" },
]

/* ============================================================
   SHARED HELPERS
   ============================================================ */
const N = services.length
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ============================================================
   HERO BACKGROUND: looping hologram scan
   ============================================================ */
export function HeroScan() {
  return (
    <div className="hx-scan pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,#000_35%,transparent_80%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,#000_35%,transparent_80%)]">
        <div className="hx-lit absolute inset-0" />
        <div className="hx-lit-v absolute inset-0" />
      </div>
      <div className="hx-trail" />
      <div className="hx-beam">
        <span className="hx-spark" />
      </div>
      <div className="hx-trail-v" />
      <div className="hx-beam-v">
        <span className="hx-spark-v" />
      </div>
    </div>
  )
}

/* ============================================================
   SERVICE DIAGRAMS
   ============================================================ */
export function ServiceDiagram({ variant }: { variant: Service["variant"] }) {
  const stroke = "rgba(224,86,110,.85)"
  const soft = "rgba(224,86,110,.35)"
  const fill = "rgba(181,29,57,.10)"

  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" fill="none" aria-hidden="true">
      {variant === 0 && (
        <g stroke={stroke} strokeWidth="1.2">
          <rect x="30" y="30" width="110" height="70" rx="6" fill={fill} />
          <rect x="260" y="30" width="110" height="70" rx="6" fill={fill} />
          <rect x="145" y="140" width="110" height="60" rx="6" fill={fill} />
          <circle cx="200" cy="90" r="18" fill={fill} />
          <path d="M140 65 L182 84 M260 65 L218 84 M200 108 L200 140" stroke={soft} />
        </g>
      )}
      {variant === 1 && (
        <g stroke={stroke} strokeWidth="1.2">
          <rect x="30" y="80" width="100" height="60" rx="6" strokeDasharray="4 4" stroke={soft} />
          <path d="M150 110 H230" stroke={soft} />
          <path d="M224 104 L232 110 L224 116" stroke={stroke} />
          <rect x="250" y="40" width="120" height="50" rx="10" fill={fill} />
          <rect x="250" y="120" width="120" height="50" rx="10" fill={fill} />
          <path d="M130 110 Q190 40 250 65" stroke={soft} strokeDasharray="2 4" />
          <path d="M130 110 Q190 180 250 145" stroke={soft} strokeDasharray="2 4" />
        </g>
      )}
      {variant === 2 && (
        <g stroke={stroke} strokeWidth="1.2">
          {[[40, 110], [160, 110], [280, 110]].map(([x, y], i) => (
            <rect key={i} x={x} y={y - 36} width="80" height="72" rx="8" fill={fill} />
          ))}
          <path d="M120 110 H160 M240 110 H280" stroke={soft} />
          <circle cx="80" cy="110" r="6" fill={stroke} stroke="none" />
          <circle cx="200" cy="110" r="6" stroke={stroke} fill="rgba(10,5,8,.9)" />
          <path d="M318 96 L326 110 L318 124" stroke={stroke} />
        </g>
      )}
      {variant === 3 && (
        <g stroke={stroke} strokeWidth="1.2">
          <rect x="120" y="60" width="160" height="100" rx="10" fill={fill} />
          <line x1="120" y1="84" x2="280" y2="84" stroke={soft} />
          {[70, 200, 330].map((cx, i) => (
            <g key={i}>
              <circle cx={cx} cy="150" r="14" stroke={stroke} fill="rgba(10,5,8,.9)" />
              <path d={`M${cx - 22} 200 Q${cx} 170 ${cx + 22} 200`} stroke={soft} />
            </g>
          ))}
          <path d="M70 136 L120 120 M200 136 L200 120 M330 136 L280 120" stroke={soft} strokeDasharray="3 4" />
        </g>
      )}
    </svg>
  )
}

/* Visual frame inside each What We Do card — full 16:9 width & height, zero cropping */
export function ServiceFrame({
  variant,
  image,
  title,
  accentBorder,
  active,
}: {
  variant: Service["variant"]
  image?: string
  title?: string
  accentBorder?: string
  active: boolean
}) {
  return (
    <div
      className="relative aspect-video w-full overflow-hidden rounded-xl border bg-[#050507] transition-colors duration-500"
      style={{
        borderColor: active ? accentBorder ?? "rgba(255, 107, 134, 0.55)" : "rgba(255, 255, 255, 0.14)",
      }}
    >
      {image ? (
        <img
          src={asset(image)}
          alt={title ?? "ADITI service visual"}
          loading="lazy"
          className={`h-full w-full object-contain transition-opacity duration-500 ${
            active ? "opacity-100" : "opacity-65"
          }`}
        />
      ) : (
        <>
          {active && <div className="dg-grid absolute inset-0" aria-hidden="true" />}
          <div className={`absolute inset-0 p-4 ${active ? "dg-node" : "opacity-50"}`}>
            <ServiceDiagram variant={variant} />
          </div>
          {active && <span className="dg-scan" aria-hidden="true" />}
        </>
      )}
    </div>
  )
}

/* ============================================================
   SERVICES: pinned on desktop, stacked on mobile
   ============================================================ */
const DWELL = 0.06

export function ServiceBody({ s }: { s: Service }) {
  const { theme } = s
  return (
    <>
      <p className="mt-6 max-w-xl text-[15px] leading-7 text-white/85">{s.description}</p>

      <p className="mt-6 text-sm font-semibold text-white">What you get</p>
      <ul className="mt-3 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
        {s.deliverables.map((d) => (
          <li key={d} className="flex items-start gap-3 text-sm leading-6 text-white/85">
            <Check className="mt-1 size-4 shrink-0" style={{ color: theme.accent }} strokeWidth={2} />
            {d}
          </li>
        ))}
      </ul>

      <dl className="mt-auto grid gap-5 border-t border-white/15 pt-6 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-medium" style={{ color: theme.light }}>
            Best for
          </dt>
          <dd className="mt-1.5 text-sm leading-6 text-white/90">{s.bestFor}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium" style={{ color: theme.light }}>
            Outcome
          </dt>
          <dd className="mt-1.5 text-sm leading-6 text-white/90">{s.outcome}</dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link
          to={s.to}
          style={{ background: theme.ctaBg, borderColor: theme.ctaBorder }}
          className="inline-flex w-fit items-center gap-2.5 rounded-xl border px-5 py-2.5 text-[15px] font-semibold text-white transition hover:brightness-115"
        >
          Explore {s.title} <ArrowRight className="size-4" />
        </Link>
        <Link
          to="/contact"
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white/90 transition hover:border-white/40 hover:bg-white/[0.08]"
        >
          Contact Us
        </Link>
      </div>
    </>
  )
}

function ServiceHeaderBlock({
  service,
  reverseMeta = false,
}: {
  service: Service
  reverseMeta?: boolean
}) {
  const Icon = service.icon
  const { theme } = service
  return (
    <div>
      <div className={`flex items-center justify-between gap-4 ${reverseMeta ? "flex-row-reverse" : ""}`}>
        <div
          className="grid size-10 place-items-center rounded-xl border"
          style={{ background: theme.iconBg, borderColor: theme.iconBorder }}
        >
          <Icon className="size-5" style={{ color: theme.accent }} strokeWidth={1.5} />
        </div>
        <span className="font-mono text-xs tracking-[0.14em]" style={{ color: theme.light }}>
          {service.number}
        </span>
      </div>
      <h3 className="mt-4 text-[clamp(1.75rem,2.4vw,2.5rem)] font-semibold leading-[1.06] tracking-[-.04em] text-white">
        {service.title}
      </h3>
      <p className="mt-2 text-sm font-medium xl:text-[15px]" style={{ color: theme.light }}>
        {service.tagline}
      </p>
    </div>
  )
}

function ServiceDeliverablesBlock({
  service,
  columns = 2,
}: {
  service: Service
  columns?: 1 | 2
}) {
  const { theme } = service
  return (
    <div className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3.5 xl:px-5 xl:py-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: theme.light }}>
        What you get
      </p>
      <ul className={`mt-2.5 grid gap-x-5 gap-y-1.5 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
        {service.deliverables.map((d) => (
          <li key={d} className="flex items-start gap-2.5 text-[13px] leading-5 xl:text-sm xl:leading-6 text-white/88">
            <Check className="mt-1 size-3.5 shrink-0 xl:size-4" style={{ color: theme.accent }} strokeWidth={2.2} />
            <span>{d}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ServiceFitBlock({ service }: { service: Service }) {
  const { theme } = service
  return (
    <dl className="grid gap-4 border-t border-white/12 pt-4 sm:grid-cols-2">
      <div>
        <dt className="text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: theme.light }}>
          Best for
        </dt>
        <dd className="mt-1 text-[13px] leading-5 xl:text-sm xl:leading-6 text-white/88">{service.bestFor}</dd>
      </div>
      <div>
        <dt className="text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: theme.light }}>
          Outcome
        </dt>
        <dd className="mt-1 text-[13px] leading-5 xl:text-sm xl:leading-6 text-white/88">{service.outcome}</dd>
      </div>
    </dl>
  )
}

function ServiceCtaButton({
  service,
  active,
}: {
  service: Service
  active: boolean
}) {
  const { theme } = service
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link
        to={service.to}
        tabIndex={active ? 0 : -1}
        style={{ background: theme.ctaBg, borderColor: theme.ctaBorder }}
        className="group inline-flex w-fit items-center gap-2.5 rounded-xl border px-5 py-2.5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:brightness-115"
      >
        <span>Explore {service.title}</span>
        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
      <Link
        to="/contact"
        tabIndex={active ? 0 : -1}
        className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/18 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white/90 transition duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[0.09] hover:text-white"
      >
        <span>Get In Touch</span>
      </Link>
    </div>
  )
}

function ServiceCard({
  service,
  index,
  pos,
  active,
  reduce,
}: {
  service: Service
  index: number
  pos: MotionValue<number>
  active: boolean
  reduce: boolean
}) {
  const { theme, variant } = service

  const opacity = useTransform(pos, (p) =>
    reduce ? (Math.round(p) === index ? 1 : 0) : clamp01(1 - Math.abs(index - p) * 1.6),
  )
  const transform = useTransform(pos, (p) => {
    if (reduce) return "none"
    const d = index - p
    return `translate3d(${d * 18}%, 0, 0) scale(${1 - Math.abs(d) * 0.04})`
  })

  const frameEl = (
    <div className="relative w-full shrink-0">
      <ServiceFrame
        variant={service.variant}
        image={service.image}
        title={service.title}
        accentBorder={theme.iconBorder}
        active={active}
      />
    </div>
  )

  return (
    <motion.div
      style={{ opacity, transform, pointerEvents: active ? "auto" : "none" }}
      aria-hidden={!active}
      className="col-start-1 row-start-1 h-full"
    >
      <div
        className="grid h-full gap-6 rounded-[28px] border p-6 transition-shadow duration-700 lg:grid-cols-12 lg:gap-8 xl:p-8"
        style={{
          background: theme.cardBg,
          borderColor: theme.borderColor,
          boxShadow: active ? theme.glowShadow : "inset 0 1px 0 rgba(255,255,255,0.12)",
        }}
      >
        {variant === 0 && (
          <>
            {/* 01: Classic Left Identity -> Top-Right Full 16:9 Showcase */}
            <div className="flex flex-col lg:col-span-6">
              <ServiceHeaderBlock service={service} />
              <p className="mt-4 text-sm leading-6 xl:text-[15px] xl:leading-7 text-white/85">
                {service.description}
              </p>
              <div className="mt-auto pt-5">
                <ServiceCtaButton service={service} active={active} />
              </div>
            </div>
            <div className="flex flex-col gap-3.5 lg:col-span-6">
              {frameEl}
              <ServiceDeliverablesBlock service={service} columns={2} />
              <div className="mt-auto">
                <ServiceFitBlock service={service} />
              </div>
            </div>
          </>
        )}

        {variant === 1 && (
          <>
            {/* 02: Flipped Top-Left Full 16:9 Showcase -> Right Identity & Stacked Specs */}
            <div className="flex flex-col gap-3.5 lg:col-span-6">
              {frameEl}
              <div className="mt-auto space-y-3.5">
                <ServiceFitBlock service={service} />
                <ServiceCtaButton service={service} active={active} />
              </div>
            </div>
            <div className="flex flex-col lg:col-span-6">
              <ServiceHeaderBlock service={service} reverseMeta />
              <p className="mt-4 text-sm leading-6 xl:text-[15px] xl:leading-7 text-white/85">
                {service.description}
              </p>
              <div className="mt-auto pt-4">
                <ServiceDeliverablesBlock service={service} columns={2} />
              </div>
            </div>
          </>
        )}

        {variant === 2 && (
          <>
            {/* 03: Top-Left Identity + Bottom-Left Full 16:9 Showcase -> Right Specs & Fit */}
            <div className="flex flex-col gap-3.5 lg:col-span-6">
              <ServiceHeaderBlock service={service} />
              <div className="mt-auto">{frameEl}</div>
            </div>
            <div className="flex flex-col gap-3.5 lg:col-span-6">
              <p className="text-sm leading-6 xl:text-[15px] xl:leading-7 text-white/88">
                {service.description}
              </p>
              <ServiceDeliverablesBlock service={service} columns={2} />
              <div className="mt-auto space-y-3.5">
                <ServiceFitBlock service={service} />
                <ServiceCtaButton service={service} active={active} />
              </div>
            </div>
          </>
        )}

        {variant === 3 && (
          <>
            {/* 04: Left Identity & Fit -> Top-Right Deliverables + Bottom-Right Full 16:9 Showcase */}
            <div className="flex flex-col gap-3.5 lg:col-span-6">
              <ServiceHeaderBlock service={service} />
              <p className="text-sm leading-6 xl:text-[15px] xl:leading-7 text-white/85">
                {service.description}
              </p>
              <div className="mt-auto space-y-3.5">
                <ServiceFitBlock service={service} />
                <ServiceCtaButton service={service} active={active} />
              </div>
            </div>
            <div className="flex flex-col gap-3.5 lg:col-span-6">
              <ServiceDeliverablesBlock service={service} columns={2} />
              <div className="mt-auto">{frameEl}</div>
            </div>
          </>
        )}
      </div>
    </motion.div>
  )
}

function ServiceStep({
  service,
  index,
  pos,
  state,
  onSelect,
}: {
  service: Service
  index: number
  pos: MotionValue<number>
  state: "done" | "active" | "upcoming"
  onSelect: () => void
}) {
  const labelOpacity = useTransform(pos, (p) => 0.4 + 0.6 * clamp01(1 - Math.abs(index - p)))
  const { theme } = service
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={state === "active" ? "step" : undefined}
      className="min-w-0 pr-6 text-left outline-none focus-visible:ring-1 focus-visible:ring-[#E0566E]"
    >
      <span
        className="block size-3 rounded-full transition-all duration-500"
        style={
          state === "active"
            ? { background: "#ffffff", boxShadow: `0 0 14px 3px ${theme.accent}` }
            : state === "done"
              ? { background: theme.solid }
              : { background: "#050506", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.45)" }
        }
      />
      <motion.span style={{ opacity: labelOpacity }} className="mt-5 block">
        <span className="block font-mono text-xs font-medium text-white/80">{service.number}</span>
        <span
          className="mt-1 block text-[15px] font-semibold leading-5 transition-colors duration-500"
          style={{ color: state === "active" ? theme.light : "#ffffff" }}
        >
          {service.title}
        </span>
      </motion.span>
    </button>
  )
}

function ServicesSection() {
  const ref = useRef<HTMLElement>(null)
  const reduce = !!useReducedMotion()
  const [active, setActive] = useState(0)

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const pos01 = useTransform(scrollYProgress, (v) => clamp01((v - DWELL) / (1 - DWELL * 2)))
  const pos = useTransform(pos01, (v) => v * (N - 1))

  useMotionValueEvent(pos, "change", (p) => {
    const i = Math.round(p)
    setActive((prev) => (prev === i ? prev : i))
  })

  const jump = (i: number) => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const travel = el.offsetHeight - window.innerHeight
    const target = top + travel * (DWELL + (1 - DWELL * 2) * (i / (N - 1)))
    window.scrollTo({ top: target + 1, behavior: reduce ? "auto" : "smooth" })
  }

  const activeService = services[active] ?? services[0]

  return (
    <div id="services">
      {/* Mobile and tablet: plain stacked cards */}
      <section className="relative px-6 py-24 sm:px-10 lg:hidden">
        <Reveal>
          <p className="ax-label">our services</p>
          <h2 className="mt-6 text-[clamp(2.4rem,8vw,4rem)] font-semibold leading-[.96] tracking-[-.05em]">
            What we build, and what you get
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5">
          {services.map((s, i) => {
            const Icon = s.icon
            const { theme } = s
            return (
              <Reveal key={s.number} delay={i * 0.05}>
                <article
                  className="flex flex-col rounded-[24px] border p-6"
                  style={{
                    background: theme.cardBg,
                    borderColor: theme.borderColor,
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14)",
                  }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="grid size-10 place-items-center rounded-lg border"
                      style={{ background: theme.iconBg, borderColor: theme.iconBorder }}
                    >
                      <Icon className="size-4" style={{ color: theme.accent }} strokeWidth={1.4} />
                    </div>
                    <span className="font-mono text-xs" style={{ color: theme.light }}>
                      {s.number}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold tracking-[-.04em]">{s.title}</h3>
                  <p className="mt-2 text-sm" style={{ color: theme.light }}>
                    {s.tagline}
                  </p>
                  <div className="relative mt-6 w-full">
                    <ServiceFrame
                      variant={s.variant}
                      image={s.image}
                      title={s.title}
                      accentBorder={theme.iconBorder}
                      active
                    />
                  </div>
                  <ServiceBody s={s} />
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Desktop: pinned, horizontal progress, scroll-driven */}
      <section ref={ref} className="relative hidden h-[400vh] lg:block" aria-label="What we do">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="ax-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,#000_25%,transparent_76%)]" />
          <div
            className="pointer-events-none absolute inset-0 transition-all duration-700"
            style={{ background: activeService.theme.ambientGlow }}
          />

          <div className="relative mx-auto w-full max-w-[1400px] px-16">
            <div className="flex items-end justify-between gap-10">
              <div>
                <p className="ax-label">our services</p>
                <h2 className="mt-3 text-[clamp(2.2rem,3.4vw,3.2rem)] font-semibold leading-[.96] tracking-[-.055em]">
                  What we build, and what you get
                </h2>
              </div>
              <p className="flex shrink-0 items-center gap-2 pb-1 text-xs text-white/70">
                <ArrowDown className="size-3.5" style={{ color: activeService.theme.accent }} /> Keep scrolling to move through the services
              </p>
            </div>

            {/* Horizontal progress: left to right, one column per service */}
            <div className="relative mt-7 grid grid-cols-4">
              <div className="absolute top-[4px] h-px bg-white/10" style={{ left: 4.5, width: "75%" }} />
              <motion.div
                className="absolute top-[4px] h-px origin-left"
                style={{
                  left: 4.5,
                  width: "75%",
                  scaleX: pos01,
                  background: `linear-gradient(90deg, #e52246 0%, #2b7fff 38%, #8d4eff 72%, #1ad17a 100%)`,
                }}
              />
              {services.map((s, i) => (
                <ServiceStep
                  key={s.number}
                  service={s}
                  index={i}
                  pos={pos}
                  state={i < active ? "done" : i === active ? "active" : "upcoming"}
                  onSelect={() => jump(i)}
                />
              ))}
            </div>

            {/* All cards share one grid cell, so every card renders at identical width and height */}
            <div className="mt-6 grid">
              {services.map((s, i) => (
                <ServiceCard
                  key={s.number}
                  service={s}
                  index={i}
                  pos={pos}
                  active={i === active}
                  reduce={reduce}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ============================================================
   PORTFOLIO + TESTIMONIALS (Click-driven interactive showcase)
   ============================================================ */
type PortfolioProject = {
  id: string
  number: string
  title: string
  summary: string
  tags: string[]
  image: string
}

const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "moeys-undp",
    number: "01",
    title: "System Mock UP 2025 Website Development",
    summary:
      "Public-sector portal design and website engineering for the Ministry of Education, Youth and Sport, delivering structured institutional content.",
    tags: ["UX/UI Design", "Website Development", "UNDP Danang"],
    image: "36717.png",
  },
  {
    id: "grand-royal",
    number: "02",
    title: "Grand Royal Golf & Resorts Digital Platform",
    summary:
      "Multi-device responsive hospitality web platform uniting Grand Phnom Penh Golf Club and Royal Phnom Penh Golf Club experiences.",
    tags: ["UX/UI Design", "Responsive Web", "Hospitality"],
    image: "portfolio-grand-royal.jpg",
  },
  {
    id: "moc-ip",
    number: "03",
    title: "Department of Intellectual Property Portal",
    summary:
      "Ministry of Commerce digital services portal featuring Trademark Search, Geographical Indications, Nice Classification, and Online Filing.",
    tags: ["Government Portal", "Software System", "Ministry of Commerce"],
    image: "portfolio-moc-ip.jpg",
  },
  {
    id: "stinl-misti",
    number: "04",
    title: "STINL National Laboratory Web System",
    summary:
      "Multilingual web platform for Cambodia's Science, Technology and Innovation National Laboratory under MISTI.",
    tags: ["MISTI", "Web Platform", "Multilingual CMS"],
    image: "portfolio-stinl.jpg",
  },
  {
    id: "baby-outlet",
    number: "05",
    title: "Baby Outlet Mobile App & POS System",
    summary:
      "End-to-end retail commerce ecosystem combining a customer mobile shopping app with an integrated bilingual tablet point-of-sale system.",
    tags: ["Mobile App", "POS System", "Retail Tech"],
    image: "portfolio-baby-outlet.jpg",
  },
]

const carouselItemVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    scale: 0.78,
    x: dir > 0 ? 84 : -84,
  }),
  center: {
    opacity: 1,
    scale: 1,
    x: 0,
  },
  exit: (dir: number) => ({
    opacity: 0,
    scale: 0.78,
    x: dir > 0 ? -84 : 84,
    zIndex: 0,
  }),
}

function PortfolioSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [activeQuote, setActiveQuote] = useState(0)
  const reduce = useReducedMotion()

  const total = PORTFOLIO_PROJECTS.length
  const activeProject = PORTFOLIO_PROJECTS[activeIndex]
  const nextIdx1 = (activeIndex + 1) % total
  const nextIdx2 = (activeIndex + 2) % total
  const visibleSlots = [
    { project: PORTFOLIO_PROJECTS[activeIndex], idx: activeIndex, slot: 0 as const },
    { project: PORTFOLIO_PROJECTS[nextIdx1], idx: nextIdx1, slot: 1 as const },
    { project: PORTFOLIO_PROJECTS[nextIdx2], idx: nextIdx2, slot: 2 as const },
  ]

  const goPrev = () => {
    setDirection(-1)
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }
  const goNext = () => {
    setDirection(1)
    setActiveIndex((prev) => (prev + 1) % total)
  }
  const jumpTo = (targetIdx: number) => {
    setDirection(1)
    setActiveIndex(targetIdx)
  }

  return (
    <section id="portfolio" className="mx-auto max-w-[1500px] px-6 py-28 sm:px-10 lg:px-16">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <Reveal>
          <p className="ax-label">our portfolio</p>
          <h2 className="mt-6 text-[clamp(2.6rem,5vw,5rem)] font-semibold leading-[.94] tracking-[-.055em] text-white">
            Highlighted Works
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-4 lg:items-end">
          <p className="max-w-xl text-sm leading-7 text-white/85 sm:text-base lg:text-right">
            We pride ourselves on quality. Click Next, Prev, or any upcoming preview card
            to promote that project into focus.
          </p>
          <Link
            to="/portfolio"
            className="inline-flex h-11 w-fit items-center gap-2 rounded-xl border border-white/25 bg-white/[0.05] px-4 text-sm font-semibold text-white transition hover:border-[#ff859d] hover:bg-white/[0.1]"
          >
            All Projects
            <ArrowUpRight className="size-4 text-[#ff859d]" />
          </Link>
        </Reveal>
      </div>

      {/* Desktop & Wide Carousel: Slow layout-projected slide + scale growth/shrink transition, zero image crop */}
      <div className="mt-12 hidden overflow-hidden lg:block">
        <LayoutGroup id="portfolio-carousel">
          <motion.div
            layout
            className="grid grid-cols-12 items-start gap-6"
            transition={{ duration: reduce ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence mode="popLayout" custom={direction} initial={false}>
              {visibleSlots.map(({ project, idx, slot }) => {
                const isFeatured = slot === 0
                const colClass =
                  slot === 0
                    ? "col-span-6 z-20"
                    : slot === 1
                      ? "col-span-4 z-10"
                      : "col-span-2 z-0"

                return (
                  <motion.div
                    key={project.id}
                    layout
                    custom={direction}
                    variants={reduce ? undefined : carouselItemVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      layout: { duration: reduce ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: reduce ? 0 : 0.72, ease: "easeInOut" },
                      scale: { duration: reduce ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] },
                      x: { duration: reduce ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] },
                    }}
                    className={colClass}
                  >
                    {isFeatured ? (
                      <div className="group overflow-hidden rounded-[22px] border border-[#ff6b86]/45 bg-[#070609] shadow-[0_20px_40px_-18px_rgba(229,34,70,.32),inset_0_1px_0_rgba(255,255,255,.2)]">
                        {/* Exact 16:9 container with object-contain -> 100% full width & full height visible */}
                        <div className="relative aspect-video w-full bg-[#060508]">
                          <img
                            src={asset(project.image)}
                            alt={project.title}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </div>

                        {/* Signature crimson bar docked cleanly beneath image so zero image info is covered */}
                        <div className="flex items-center justify-between gap-4 border-t border-[#ff9eb0]/35 bg-[linear-gradient(125deg,#df274a_0%,#b51d39_58%,#8d1229_100%)] px-6 py-4">
                          <div className="min-w-0">
                            <p className="truncate text-lg font-semibold leading-snug text-white">
                              {project.title}
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {project.tags.slice(0, 2).map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full border border-white/55 px-3 py-0.5 text-[11px] font-medium text-white"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                          <Link
                            to="/portfolio"
                            aria-label={`View ${project.title} details`}
                            className="grid size-10 shrink-0 place-items-center rounded-full border border-white/75 text-white transition hover:scale-105 hover:bg-white hover:text-[#9c122d]"
                          >
                            <ArrowRight className="size-4" />
                          </Link>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => jumpTo(idx)}
                        aria-label={`Preview ${project.title}`}
                        className={`group block w-full overflow-hidden rounded-[20px] border bg-[#070609] text-left transition duration-300 hover:-translate-y-0.5 hover:border-[#ff859d]/65 ${
                          slot === 1
                            ? "border-white/22 opacity-95 shadow-[0_14px_30px_-14px_rgba(0,0,0,.75)] hover:opacity-100"
                            : "border-white/14 opacity-70 hover:opacity-100"
                        }`}
                      >
                        <div className="relative aspect-video w-full bg-[#060508]">
                          <img
                            src={asset(project.image)}
                            alt={project.title}
                            loading="lazy"
                            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                      </button>
                    )}
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      {/* Mobile & Tablet Carousel: Full 16:9 active card + clickable 16:9 previews */}
      <div className="mt-10 space-y-4 lg:hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeProject.id}
            initial={reduce ? false : { opacity: 0, scale: 0.96, x: direction > 0 ? 32 : -32 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.94, x: direction > 0 ? -32 : 32 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-[22px] border border-[#ff6b86]/45 bg-[#070609] shadow-[0_18px_36px_-18px_rgba(229,34,70,.32)]"
          >
            <div className="relative aspect-video w-full bg-[#060508]">
              <img
                src={asset(activeProject.image)}
                alt={activeProject.title}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-[#ff9eb0]/35 bg-[linear-gradient(125deg,#df274a_0%,#b51d39_58%,#8d1229_100%)] px-5 py-4">
              <div className="min-w-0">
                <p className="truncate text-base font-semibold text-white">{activeProject.title}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeProject.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="rounded-full border border-white/55 px-2.5 py-0.5 text-[11px] font-medium text-white">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                to="/portfolio"
                aria-label={`View ${activeProject.title} details`}
                className="grid size-10 shrink-0 place-items-center rounded-full border border-white/75 text-white"
              >
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {PORTFOLIO_PROJECTS.map((project, idx) => {
            if (idx === activeIndex) return null
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => jumpTo(idx)}
                aria-label={`Preview ${project.title}`}
                className="group relative aspect-video overflow-hidden rounded-xl border border-white/20 bg-[#060508] transition hover:border-[#ff859d]"
              >
                <img
                  src={asset(project.image)}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
            )
          })}
        </div>
      </div>

      {/* Centered Prev & Next Controls Directly Under Portfolio */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous project"
          className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/30 bg-white/[0.07] px-6 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,.2)] transition duration-200 hover:-translate-y-0.5 hover:border-[#ff859d] hover:bg-[#B51D39]/80"
        >
          <ChevronLeft className="size-4" />
          Prev
        </button>

        <span className="inline-flex h-12 items-center rounded-xl border border-white/18 bg-white/[0.04] px-5 font-mono text-xs font-semibold tracking-[0.14em] text-white/90">
          {activeProject.number} / 0{total}
        </span>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next project"
          className="inline-flex h-12 items-center gap-2 rounded-xl border border-[#ff869e]/50 bg-[linear-gradient(180deg,#e0274a_0%,#b51d39_100%)] px-6 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(218,28,66,.55),inset_0_1px_0_rgba(255,224,230,.32)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
        >
          Next
          <ChevronRight className="size-4" />
        </button>
      </div>

      {/* Client Testimonials Row (staggered height matching mockup) */}
      <div className="mt-12 flex flex-col gap-5 lg:flex-row lg:items-start">
        {testimonials.map((item, i) => {
          const isSelected = i === activeQuote
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setActiveQuote(i)}
              className={`ax-panel flex flex-col justify-between rounded-2xl p-6 text-left transition-all duration-300 ${
                isSelected
                  ? "border-[#ff6b86]/65 bg-[linear-gradient(140deg,rgba(255,255,255,.14)_0%,rgba(24,15,22,.94)_48%,rgba(181,29,57,.26)_100%)] lg:flex-[1.35]"
                  : "hover:border-white/30 lg:flex-1"
              }`}
            >
              <div>
                <Quote className="size-4 text-[#ff7a92]" />
                <p
                  className={`mt-4 text-sm leading-7 ${
                    isSelected ? "text-white/95" : "line-clamp-4 text-white/85"
                  }`}
                >
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3.5 border-t border-white/15 pt-5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#ff7a92]/45 bg-white text-[#B51D39]">
                  <User className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    {item.name}{" "}
                    <span className="font-normal text-white/75">({item.country})</span>
                  </p>
                  <p className="mt-0.5 truncate text-xs text-white/75">{item.role}</p>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}

/* ============================================================
   COMPANY INTRODUCTION
   ============================================================ */
function CompanySection() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-5%", "5%"])

  return (
    <section className="px-6 pb-28 pt-10 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <p className="text-lg text-white/85 sm:text-xl">
            We guarantee timely commitment and cost-effective results.
          </p>
          <h2 className="mt-6 max-w-4xl text-[clamp(2.2rem,4.4vw,4.2rem)] font-semibold leading-[1.02] tracking-[-.05em]">
            From <span className="ax-grad">Concept</span> to{" "}
            <span className="ax-grad">Completion</span>,
            <br />
            You Need Resourceful Experts - We Got You All
          </h2>
          <Link to="/contact" className="ax-btn ax-btn-primary mt-10">
            <span>Get In Touch</span>
            <span className="ax-btn-chip" aria-hidden="true">
              <ArrowRight className="size-4" />
            </span>
          </Link>
        </Reveal>

        <div
          ref={ref}
          className="relative mt-20 aspect-[16/9] w-full overflow-hidden rounded-[28px] border border-white/10 sm:aspect-[21/9]"
        >
          <motion.img
            style={{ y }}
            src={asset("36258.png")}
            alt="ADITI team in Phnom Penh"
            loading="lazy"
            className="absolute inset-0 h-[110%] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050506]/60 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   INSIGHTS
   ============================================================ */
function InsightsSection() {
  return (
    <section id="insights" className="mx-auto max-w-[1500px] px-6 py-28 sm:px-10 lg:px-16">
      <Reveal>
        <p className="ax-label">Perspectives &amp; Innovation</p>
        <h2 className="mt-5 text-[clamp(2.6rem,5vw,5rem)] font-semibold leading-[.94] tracking-[-.055em] text-white">
          Insight &amp; Innovation
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {articles.map((article, i) => (
          <Reveal key={`${article.image}-${i}`} delay={i * 0.1}>
            <Link to="/perspectives-innovation" className="group ax-panel block h-full overflow-hidden rounded-[24px] transition hover:border-[#ff859d]/45">
              <div className="h-56 overflow-hidden bg-black">
                <img
                  src={asset(article.image)}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[.18em] text-[#ff859d]">
                  Software System
                </p>
                <div className="mt-4 flex items-start gap-4">
                  <h3 className="flex-1 text-lg font-semibold leading-7 text-white">{article.title}</h3>
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-white/75 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </div>
                <div className="mt-7 flex items-center gap-3 border-t border-white/15 pt-5">
                  <span className="grid size-8 place-items-center rounded-full bg-[#B51D39]/35 text-[#ff859d]">
                    <Braces className="size-3.5" />
                  </span>
                  <div className="text-[11px]">
                    <p className="font-semibold text-white">Author Name</p>
                    <p className="mt-0.5 text-white/70">{article.date}</p>
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <Link to="/contact" className="ax-btn ax-btn-primary mt-12">
          <span>Get In Touch</span>
          <span className="ax-btn-chip" aria-hidden="true">
            <ArrowRight className="size-4" />
          </span>
        </Link>
      </Reveal>
    </section>
  )
}

/* ============================================================
   CONTACT CTA
   ============================================================ */
function CtaSection() {
  return (
    <section className="px-6 pb-28 sm:px-10 lg:px-16">
      <Reveal>
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] border border-[#ff6b86]/25 bg-[radial-gradient(circle_at_85%_18%,rgba(240,42,78,.28),rgba(130,14,38,.12)_45%,#070406_82%)] p-10 shadow-[0_18px_38px_-16px_rgba(229,34,70,.30),inset_0_1px_0_rgba(255,255,255,.22)] sm:p-16 lg:p-20">
          <div className="ax-grid absolute inset-0 opacity-35" />
          <div className="relative max-w-4xl">
            <p className="ax-label">Contact Us</p>
            <h2 className="mt-6 text-[clamp(2.6rem,5.4vw,5.6rem)] font-semibold leading-[.95] tracking-[-.06em]">
              Your Vision, Our Expertise, <span className="ax-grad">Let&apos;s Connect</span>
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="group relative inline-flex h-14 items-center gap-4 rounded-xl border border-white/90 bg-[linear-gradient(180deg,#ffffff_0%,#f1ebee_100%)] pl-6 pr-2 text-[15px] font-semibold tracking-[-0.01em] text-[#090507] shadow-[0_14px_30px_-8px_rgba(0,0,0,0.68),0_0_26px_-6px_rgba(240,50,85,0.34),inset_0_1px_0_#ffffff] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-8px_rgba(0,0,0,0.78),0_0_36px_-4px_rgba(240,50,85,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff859d]"
              >
                <span>Get In Touch</span>
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-lg bg-[linear-gradient(180deg,#e0274a_0%,#ab1734_100%)] text-white shadow-[0_4px_12px_rgba(181,29,57,0.42),inset_0_1px_0_rgba(255,255,255,0.28)] transition-transform duration-300 group-hover:scale-[1.03]"
                >
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </Link>
              <a
                href="#portfolio"
                className="inline-flex h-14 items-center gap-2.5 rounded-xl border border-white/22 bg-white/[0.05] px-6 text-[15px] font-medium text-white/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ff859d]/55 hover:bg-white/[0.1] hover:text-white"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight className="size-4 text-[#ff859d]" />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/* ============================================================
   HOME PAGE
   ============================================================ */
const CREDIBILITY_METRICS: Array<{
  tag: string
  number: string
  unit: string
  title: string
  detail: string
}> = [
  {
    tag: "01 · Experience",
    number: "10+",
    unit: "Years",
    title: "Engineering Excellence",
    detail: "Enterprise software & digital delivery",
  },
  {
    tag: "02 · Trust",
    number: "100+",
    unit: "Clients",
    title: "Businesses Trusted",
    detail: "Organizations across Asia & Europe",
  },
  {
    tag: "03 · Retention",
    number: "3+",
    unit: "Years",
    title: "Long-Term Partnerships",
    detail: "Sustained multi-year client retention",
  },
  {
    tag: "04 · Reach",
    number: "3",
    unit: "Regions",
    title: "Global Delivery",
    detail: "Japan · Singapore · Netherlands",
  },
]

export function HomePage() {
  const reduce = useReducedMotion()

  return (
    <main className="overflow-x-clip bg-[#050506] text-white">
      <style>{STYLES}</style>

      <section
        id="home"
        className="relative flex min-h-[calc(100svh-5rem)] flex-col justify-center overflow-hidden bg-[#050506] pt-24 pb-16 lg:pt-28 lg:pb-20"
      >
        {/* Integrated dark charcoal backdrop + luminous crimson rim lighting */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 56% at 72% 48%, rgba(229, 34, 70, 0.24) 0%, rgba(181, 29, 57, 0.08) 46%, transparent 76%), radial-gradient(circle at 18% 22%, rgba(255, 255, 255, 0.04) 0%, transparent 42%), linear-gradient(180deg, #050507 0%, #10060a 60%, #050507 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="ax-grid pointer-events-none absolute inset-0 opacity-[0.42] [mask-image:radial-gradient(ellipse_at_68%_48%,#000_20%,transparent_74%)]"
          aria-hidden="true"
        />
        <HeroScan />

        <div className="relative z-10 mx-auto grid w-full max-w-[1520px] items-center gap-12 px-6 sm:px-10 lg:grid-cols-[minmax(0,43%)_minmax(0,57%)] lg:gap-6 lg:px-14 xl:px-16">
          {/* Left: Enterprise value proposition & clear hierarchy */}
          <div className="text-left">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90"
            >
              <span className="h-px w-6 bg-gradient-to-r from-[#ff7a92] to-[#B51D39]" aria-hidden="true" />
              Asia Digital Technology &amp; Innovation
            </motion.p>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-[clamp(2.35rem,4.2vw,4.15rem)] font-semibold leading-[1.07] tracking-[-0.035em] text-white"
            >
              Technology That Connects{" "}
              <span className="ax-grad">Ideas to Impact.</span>
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-[510px] text-[15px] leading-[1.72] text-white/85 sm:text-[17px]"
            >
              We engineer software, enable digital transformation, and develop technology
              solutions that help organizations solve complex challenges and move forward
              with confidence.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/contact"
                className="group inline-flex h-[52px] items-center gap-3.5 rounded-xl border border-[#ff869e]/45 bg-[linear-gradient(180deg,#e0274a_0%,#b51d39_100%)] pl-6 pr-2.5 text-[15px] font-semibold tracking-[-0.01em] text-white shadow-[0_10px_24px_-8px_rgba(218,28,66,.55),inset_0_1px_0_rgba(255,224,230,.32)] transition duration-200 hover:-translate-y-0.5 hover:border-[#ffacbc]/75 hover:bg-[linear-gradient(180deg,#ec2f53_0%,#c1203e_100%)] sm:text-base"
              >
                <span>Start a Project</span>
                <span
                  aria-hidden="true"
                  className="grid size-8 place-items-center rounded-lg border border-white/25 bg-white/15"
                >
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </Link>
              <a
                href="#services"
                className="inline-flex h-[52px] items-center gap-2 rounded-xl border border-white/25 bg-white/[0.06] px-6 text-[15px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,.16)] transition duration-200 hover:-translate-y-0.5 hover:border-[#ff859d]/60 hover:bg-white/[0.11] sm:text-base"
              >
                Explore Our Solutions
              </a>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="mt-10 flex items-center gap-3 border-t border-white/15 pt-6 text-xs tracking-[0.04em] text-white/85"
            >
              <span className="size-2 rounded-full bg-[#ff5c7c]" aria-hidden="true" />
              <span className="font-medium text-white">10+ Years of Technology Experience</span>
            </motion.div>
          </div>

          {/* Right: CSS 3D Connected Digital Infrastructure */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <HeroInfrastructure />
          </motion.div>
        </div>
      </section>

      {/* Standout Architectural Credibility Showcase (Icon-free editorial cards) */}
      <section
        aria-label="Verified company track record"
        className="relative border-y border-white/10 bg-[linear-gradient(180deg,#080608_0%,#050507_100%)] py-12 sm:py-14"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 px-6 sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:gap-5 lg:px-16">
          {CREDIBILITY_METRICS.map((item) => (
            <div
              key={item.title}
              className="group relative rounded-2xl bg-[linear-gradient(145deg,rgba(255,255,255,0.34)_0%,rgba(255,92,124,0.38)_48%,rgba(181,29,57,0.65)_100%)] p-px transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[radial-gradient(circle_at_92%_10%,rgba(229,34,70,0.24),transparent_58%),linear-gradient(155deg,#1b1921_0%,#0b090e_58%,#1c0910_100%)] p-6 sm:p-7">
                {/* Top editorial tag & hairline indicator */}
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff8aa0]">
                    {item.tag}
                  </span>
                  <span className="h-px w-8 bg-gradient-to-r from-[#ff5c7c]/70 to-transparent transition-all duration-300 group-hover:w-12" />
                </div>

                {/* Hero metric */}
                <div className="mt-6 flex items-baseline gap-2.5">
                  <span className="bg-gradient-to-br from-white via-white to-[#ff859d] bg-clip-text text-[clamp(2.4rem,3.4vw,3.2rem)] font-semibold leading-none tracking-[-0.04em] text-transparent">
                    {item.number}
                  </span>
                  <span className="text-sm font-semibold uppercase tracking-[0.14em] text-white/90">
                    {item.unit}
                  </span>
                </div>

                {/* Bottom structured summary */}
                <div className="mt-6 border-t border-white/15 pt-4">
                  <p className="text-[15px] font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-[13px] leading-5 text-white/85">{item.detail}</p>
                </div>

                {/* Subtle bottom specular crimson sweep on hover */}
                <div className="mt-4 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#ff4d6d] to-[#ff9eb0]/70 transition-all duration-300 group-hover:w-full" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <ServicesSection />
      <PortfolioSection />
      <CompanySection />
      <InsightsSection />
      <CtaSection />
    </main>
  )
}

export default HomePage