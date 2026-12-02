// components/HeroHologram.tsx
import type { ReactNode } from "react"
import { motion, useReducedMotion, useTransform, type MotionValue } from "motion/react"
import { CloudCog, Database, Layers3, ServerCog, ShieldCheck, type LucideIcon } from "lucide-react"

/* ============================================================
   CSS — real volumetric boxes made of six faces each.
   Only transform and opacity are animated. All animations
   run once; nothing loops, so nothing needs pausing.
   ============================================================ */
const CSS = `
.hx-stage {
  position: relative; width: 100%; max-width: 620px; height: 560px;
  margin: 0 auto; perspective: 1500px; perspective-origin: 50% 35%;
}
.hx-world {
  position: absolute; left: 50%; top: 50%; width: 0; height: 0;
  transform-style: preserve-3d;
}
.hx-box {
  position: absolute; left: 0; top: 0; width: 0; height: 0;
  transform-style: preserve-3d;
}
.hx-face {
  position: absolute; box-sizing: border-box; overflow: hidden;
  backface-visibility: hidden; -webkit-backface-visibility: hidden;
}
/* Lighting: top faces catch the key light, sides fall into shadow */
.hx-face-top   { background: linear-gradient(160deg, #4b4b54 0%, #2e2e35 70%); box-shadow: inset 0 0 0 1px rgba(255,255,255,.08); }
.hx-face-front { background: linear-gradient(180deg, #2b2b32 0%, #17171c 100%); box-shadow: inset 0 0 0 1px rgba(255,255,255,.06); }
.hx-face-side  { background: linear-gradient(90deg, #1d1d24 0%, #0f0f13 100%); }
.hx-face-glass {
  background: linear-gradient(135deg, rgba(255,255,255,.12), rgba(255,255,255,.02) 60%);
  border: 1px solid rgba(255,255,255,.16);
}
.hx-rim { box-shadow: inset 0 0 0 1px rgba(224,86,110,.55); }

.hx-floor {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px);
  background-size: 40px 40px;
  -webkit-mask-image: radial-gradient(ellipse at center, #000 25%, transparent 70%);
          mask-image: radial-gradient(ellipse at center, #000 25%, transparent 70%);
}

/* Scan plane: a horizontal sheet with a single bright line */
.hx-scan {
  position: absolute; left: -300px; top: -300px; width: 600px; height: 600px;
  background: linear-gradient(to bottom,
    rgba(181,29,57,0) 0%, rgba(181,29,57,.05) 45%,
    rgba(224,86,110,.9) 49.8%, rgba(255,255,255,.55) 50%, rgba(224,86,110,.9) 50.2%,
    rgba(181,29,57,.05) 55%, rgba(181,29,57,0) 100%);
  opacity: 0;
  animation: hx-scan 3.6s linear .4s forwards;
}
@keyframes hx-scan {
  0%   { transform: translate3d(0, 230px, 0) rotateX(90deg); opacity: 0; }
  4%   { opacity: 1; }
  96%  { opacity: 1; }
  100% { transform: translate3d(0, -380px, 0) rotateX(90deg); opacity: 0; }
}

/* Lit overlay: warms a surface briefly as the scan passes it */
.hx-hi {
  position: absolute; inset: 0; pointer-events: none; opacity: 0;
  background: linear-gradient(180deg, rgba(224,86,110,0), rgba(224,86,110,.3) 50%, rgba(224,86,110,0));
  animation: hx-hi 1.8s ease forwards;
}
@keyframes hx-hi {
  0%   { opacity: 0; }
  30%  { opacity: 1; }
  100% { opacity: .35; }
}

.hx-note { opacity: 0; animation: hx-fade .9s ease forwards; }
@keyframes hx-fade { to { opacity: 1; } }

@media (prefers-reduced-motion: reduce) {
  .hx-scan { display: none; }
  .hx-hi { animation: none; opacity: .25; }
  .hx-note { animation: none; opacity: 1; }
}
`

/* ============================================================
   SCAN TIMING — computed from the same geometry as the keyframes
   so each layer lights up exactly when the plane crosses it.
   ============================================================ */
const SCAN_START = 0.4
const SCAN_DUR = 3.6
const SCAN_FROM = 230
const SCAN_TO = -380
function hitTime(y: number) {
  return SCAN_START + (SCAN_DUR * (SCAN_FROM - y)) / (SCAN_FROM - SCAN_TO)
}

/* ============================================================
   VOLUMETRIC BOX — six faces positioned in 3D
   Coordinates: the box is centered at (x, y, z) in world space.
   Negative y is up.
   ============================================================ */
function Face({
  w,
  h,
  t,
  cls,
  children,
}: {
  w: number
  h: number
  t: string
  cls: string
  children?: ReactNode
}) {
  return (
    <div
      className={`hx-face ${cls}`}
      style={{ width: w, height: h, left: -w / 2, top: -h / 2, transform: t }}
    >
      {children}
    </div>
  )
}

function Hi({ delay }: { delay: number }) {
  return <span className="hx-hi" style={{ animationDelay: `${delay}s` }} />
}

type BoxProps = {
  x?: number
  y?: number
  z?: number
  rotY?: number
  w: number
  h: number
  d: number
  glass?: boolean
  rim?: boolean
  lit?: number
  top?: ReactNode
  front?: ReactNode
}

function Box({ x = 0, y = 0, z = 0, rotY = 0, w, h, d, glass, rim, lit, top, front }: BoxProps) {
  const side = glass ? "hx-face-glass" : "hx-face-side"
  const frontCls = glass ? "hx-face-glass" : `hx-face-front${rim ? " hx-rim" : ""}`
  const topCls = glass ? "hx-face-glass" : `hx-face-top${rim ? " hx-rim" : ""}`

  const frontNode = (
    <>
      {front}
      {lit !== undefined && <Hi delay={lit} />}
    </>
  )
  const topNode = (
    <>
      {top}
      {lit !== undefined && <Hi delay={lit} />}
    </>
  )

  return (
    <div
      className="hx-box"
      style={{ transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotY}deg)` }}
    >
      <Face w={w} h={h} t={`translateZ(${d / 2}px)`} cls={frontCls}>{frontNode}</Face>
      <Face w={w} h={h} t={`rotateY(180deg) translateZ(${d / 2}px)`} cls={side} />
      <Face w={d} h={h} t={`rotateY(90deg) translateZ(${w / 2}px)`} cls={side} />
      <Face w={d} h={h} t={`rotateY(-90deg) translateZ(${w / 2}px)`} cls={side} />
      <Face w={w} h={d} t={`rotateX(90deg) translateZ(${h / 2}px)`} cls={topCls}>{topNode}</Face>
      <Face w={w} h={d} t={`rotateX(-90deg) translateZ(${h / 2}px)`} cls={side} />
    </div>
  )
}

/* ============================================================
   FACE CONTENT — generic placeholders, not claims about ADITI products
   ============================================================ */
function ScreenUI() {
  return (
    <div className="absolute inset-0 p-3">
      <div className="flex items-center gap-1.5">
        <span className="size-1.5 rounded-full bg-white/35" />
        <span className="size-1.5 rounded-full bg-white/20" />
        <span className="size-1.5 rounded-full bg-white/20" />
      </div>
      <div className="mt-3 flex gap-2" style={{ height: "calc(100% - 1.5rem)" }}>
        <div className="w-9 rounded bg-white/[.05]" />
        <div className="grid flex-1 grid-cols-2 content-start gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`h-9 rounded ${i === 0 ? "bg-[#B51D39]/50" : "bg-white/[.07]"}`} />
          ))}
        </div>
      </div>
    </div>
  )
}

function RackFront() {
  return (
    <div className="absolute inset-0 flex flex-col justify-evenly p-3">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center justify-between">
          <span className="h-px w-10 bg-white/15" />
          <span className={`size-1.5 rounded-full ${i === 0 ? "bg-[#E0566E]" : "bg-white/50"}`} />
        </div>
      ))}
    </div>
  )
}

/* ============================================================
   SCENE GEOMETRY
   ============================================================ */
const CLOUD_TOP = 133
const DATA_TOP = -5
const INTEG_TOP = -135
const APP_TOP = -229

const COLUMN_HEIGHTS = [30, 56, 84, 46, 102, 66]
const COLUMN_X = [-140, -84, -28, 28, 84, 140]

const NODES: Array<[number, number]> = [
  [-150, -90],
  [150, -90],
  [-150, 90],
  [150, 90],
]

const notes: Array<{
  label: string
  note: string
  icon: LucideIcon
  pos: string
  top: number
}> = [
  { label: "Application layer", note: "Products & interfaces", icon: Layers3, pos: "right-0 top-[2%]", top: APP_TOP },
  { label: "Integration layer", note: "APIs & service connections", icon: ServerCog, pos: "left-0 top-[36%]", top: INTEG_TOP },
  { label: "Data layer", note: "Storage & analytics", icon: Database, pos: "right-0 top-[54%]", top: DATA_TOP },
  { label: "Cloud layer", note: "Hosting & infrastructure", icon: CloudCog, pos: "left-0 bottom-[6%]", top: CLOUD_TOP },
  { label: "Security layer", note: "Access · Policy · Encryption", icon: ShieldCheck, pos: "right-0 bottom-[20%]", top: -110 },
]

/* ============================================================
   HERO HOLOGRAM
   Three depth worlds share one perspective and move at different
   speeds: background floor slowest, main stack medium, glass
   security pane fastest. Motion values only; no React re-renders.
   ============================================================ */
export function HeroHologram({ progress }: { progress: MotionValue<number> }) {
  const reduce = useReducedMotion()
  const on = !reduce

  const rotX = useTransform(progress, [0, 1], on ? [54, 46] : [54, 54])
  const bgY = useTransform(progress, [0, 1], on ? [0, 60] : [0, 0])
  const mainY = useTransform(progress, [0, 1], on ? [0, -30] : [0, 0])
  const fgY = useTransform(progress, [0, 1], on ? [0, -90] : [0, 0])
  const noteY = useTransform(progress, [0, 1], on ? [0, -50] : [0, 0])

  return (
    <>
      <style>{CSS}</style>

      {/* Desktop and tablet: volumetric scene */}
      <div className="hidden md:block">
        <div
          className="hx-stage"
          role="img"
          aria-label="Layered diagram of ADITI's application, integration, data, cloud and security layers"
        >
          {/* Background: floor */}
          <motion.div className="hx-world" style={{ y: bgY, rotateX: rotX, rotateZ: -16 }}>
            <Box y={200} w={560} h={4} d={560} top={<div className="hx-floor" />} />
          </motion.div>

          {/* Main: stacked architecture */}
          <motion.div className="hx-world" style={{ y: mainY, rotateX: rotX, rotateZ: -16 }}>
            {/* Cloud layer: base slab with server racks */}
            <Box x={0} y={150} w={400} h={34} d={260} lit={hitTime(CLOUD_TOP)} />
            {[-120, 0, 120].map((x) => (
              <Box
                key={`rack-${x}`}
                x={x}
                y={CLOUD_TOP - 30}
                w={96}
                h={60}
                d={80}
                front={<RackFront />}
                lit={hitTime(CLOUD_TOP)}
              />
            ))}

            {/* Data layer: slab with analytics columns */}
            <Box x={0} y={10} w={360} h={30} d={240} lit={hitTime(DATA_TOP)} />
            {COLUMN_HEIGHTS.map((h, i) => {
              const accent = i === 4
              return (
                <Box
                  key={`col-${i}`}
                  x={COLUMN_X[i]}
                  y={DATA_TOP - h / 2}
                  z={i % 2 ? 30 : -30}
                  w={26}
                  h={h}
                  d={26}
                  rim={accent}
                  lit={accent ? hitTime(DATA_TOP) : undefined}
                />
              )
            })}

            {/* Integration layer: glass plate with connection nodes */}
            <Box x={0} y={INTEG_TOP + 5} w={340} h={10} d={220} glass />
            {NODES.map(([x, z], i) => (
              <Box
                key={`node-${i}`}
                x={x}
                y={INTEG_TOP - 8}
                z={z}
                w={16}
                h={16}
                d={16}
                rim={i === 3}
                lit={hitTime(INTEG_TOP)}
              />
            ))}

            {/* Connection pillars: data to integration, integration to application */}
            {NODES.map(([x, z], i) => (
              <Box
                key={`pillar-down-${i}`}
                x={x}
                y={(INTEG_TOP + DATA_TOP) / 2}
                z={z}
                w={3}
                h={INTEG_TOP * -1 + DATA_TOP * -1 + 0 + Math.abs(INTEG_TOP - DATA_TOP) - Math.abs(INTEG_TOP - DATA_TOP) + 130}
                d={3}
              />
            ))}

            {/* Application layer: plate with three interface screens */}
            <Box x={0} y={APP_TOP + 4} w={380} h={8} d={200} lit={hitTime(APP_TOP)} />
            <Box x={-120} y={APP_TOP - 60} z={30} rotY={20} w={180} h={120} d={6} front={<ScreenUI />} lit={hitTime(APP_TOP)} />
            <Box x={120} y={APP_TOP - 60} z={30} rotY={-20} w={180} h={120} d={6} front={<ScreenUI />} lit={hitTime(APP_TOP)} />
            <Box x={0} y={APP_TOP - 60} z={0} w={200} h={120} d={6} rim front={<ScreenUI />} lit={hitTime(APP_TOP)} />

            {/* Scan plane sweeps the whole stack once */}
            <div className="hx-scan" />
          </motion.div>

          {/* Foreground: security pane closest to the viewer, moves fastest */}
          <motion.div className="hx-world" style={{ y: fgY, rotateX: rotX, rotateZ: -16 }}>
            <Box x={0} y={-110} z={170} w={460} h={300} d={4} glass rotY={-8} />
          </motion.div>

          {/* Annotations: flat overlay, moves on its own speed */}
          <motion.div className="absolute inset-0" style={{ y: noteY }}>
            {notes.map((n) => {
              const Icon = n.icon
              return (
                <div
                  key={n.label}
                  className={`hx-note absolute z-20 flex items-center gap-3 ${n.pos}`}
                  style={{ animationDelay: `${hitTime(n.top) + 0.3}s` }}
                >
                  <span className="grid size-7 place-items-center rounded-md border border-[#B51D39]/50 bg-[#B51D39]/15">
                    <Icon className="size-3.5 text-[#E0566E]" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[.18em] text-white/85">{n.label}</p>
                    <p className="mt-0.5 text-[10px] text-white/45">{n.note}</p>
                  </div>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>

      {/* Mobile: static list, no 3D, no scan */}
      <div className="grid gap-3 md:hidden">
        {notes.map((n) => {
          const Icon = n.icon
          return (
            <div key={n.label} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.03] p-5">
              <span className="grid size-10 place-items-center rounded-lg border border-[#B51D39]/50 bg-[#B51D39]/15">
                <Icon className="size-4 text-[#E0566E]" strokeWidth={1.5} />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[.16em] text-white/90">{n.label}</p>
                <p className="mt-1 text-xs text-white/50">{n.note}</p>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default HeroHologram