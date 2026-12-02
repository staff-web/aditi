import { useEffect, useRef, useState, type ReactNode } from "react"
import { Link } from "react-router"
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react"
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Handshake,
} from "lucide-react"

const STYLES = `
.ax-label {
  display: inline-flex; align-items: center; gap: .65rem;
  font-size: 11px; font-weight: 600; letter-spacing: .24em; text-transform: uppercase; color: #ff859d;
}
.ax-label::before {
  content: ""; width: 28px; height: 1px;
  background: linear-gradient(90deg, transparent, #ff5c7c);
}
.ax-panel {
  background: linear-gradient(140deg, rgba(255,255,255,.10) 0%, rgba(18,16,22,.82) 48%, rgba(181,29,57,.14) 100%);
  border: 1px solid rgba(255,105,135,.22);
  box-shadow: 0 14px 28px -14px rgba(0,0,0,.85), inset 0 1px 0 rgba(255,255,255,.22), inset 0 -1px 0 rgba(181,29,57,.28);
}
.ax-grad {
  background: linear-gradient(102deg, #ffffff 0%, #ffb5c3 34%, #ff3b62 68%, #b51d39 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.ab-marquee { animation: ab-marquee 40s linear infinite; }
@keyframes ab-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.ab-shimmer {
  background: linear-gradient(110deg, transparent 30%, rgba(255,255,255,.07) 50%, transparent 70%);
  background-size: 200% 100%; animation: ab-shimmer 3.4s ease-in-out infinite;
}
@keyframes ab-shimmer { from { background-position: 150% 0; } to { background-position: -50% 0; } }
.ab-glow { animation: ab-glow 10s ease-in-out infinite alternate; }
@keyframes ab-glow { from { opacity: .5; transform: scale(1); } to { opacity: 1; transform: scale(1.08); } }
@media (prefers-reduced-motion: reduce) {
  .ab-marquee, .ab-shimmer, .ab-glow { animation: none; }
}
`

const WRAP = "mx-auto w-full max-w-[1500px] px-6 sm:px-10 lg:px-16"
const HERO_WRAP = `relative z-10 ${WRAP} grid items-center gap-12 lg:grid-cols-[minmax(0,43%)_minmax(0,57%)] lg:gap-6`
const SECTION_WRAP = `${WRAP} py-28`
const H2 = "mt-5 text-[clamp(2.6rem,5vw,5rem)] font-semibold leading-[.96] tracking-[-.055em] text-white"

const asset = (name: string) => `/assets/${name}`
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

/* ============================================================
   DATA
   ============================================================ */
const STATS: { to: number; suffix: string; label: string }[] = [
  { to: 170, suffix: "+", label: "Local Projects" },
  { to: 28, suffix: "+", label: "International Projects in Cambodia" },
  { to: 20, suffix: "+", label: "Overseas Projects" },
  { to: 10, suffix: "+", label: "Years of Experience" },
  { to: 8, suffix: "+", label: "Countries Reached" },
  { to: 3, suffix: "", label: "Award Winning" },
]

const VALUES = [
  { icon: Handshake, title: "Harmony", text: "Strong teams and partnerships are built through respect, collaboration and open communication." },
  { icon: ClipboardCheck, title: "Accountability", text: "We take ownership of our commitments and deliver with transparency at every stage." },
  { icon: BadgeCheck, title: "Integrity", text: "We act with honesty and fairness toward every client, partner and member of our team." },
]

const JOURNEY = [
  { year: "2017", title: "The beginning", text: "ADITI was founded in Cambodia by a team of just two software engineers with a shared ambition to use technology as a force for growth and innovation." },
  { year: "2019", title: "Expanding beyond borders", text: "As our expertise and network grew, we extended our reach into Singapore and began working with regional partners." },
  { year: "2020", title: "Building global technology partnerships", text: "We started collaborating with Japanese companies on cross-border projects and shared engineering standards." },
  { year: "2022", title: "Investing in future talent", text: "We launched ADITI Academy to train the next generation of technology professionals in Cambodia." },
  { year: "2024", title: "Entering the European market", text: "We expanded into Europe, supporting clients in the Netherlands and beyond." },
  { year: "2025", title: "Driving innovation in digital health", text: "We extended our work into digital health, bringing better services to more people." },
  { year: "Today", title: "The journey continues", text: "We keep building technology solutions for organizations across Asia and Europe, with the same commitment to quality." },
]

const LEADERS = [
  { name: "[Leader name]", role: "[Job title]", image: "leader-1.jpg" },
  { name: "[Leader name]", role: "[Job title]", image: "leader-2.jpg" },
  { name: "[Leader name]", role: "[Job title]", image: "leader-3.jpg" },
  { name: "[Leader name]", role: "[Job title]", image: "leader-4.jpg" },
  { name: "[Leader name]", role: "[Job title]", image: "leader-5.jpg" },
]

const WHY = [
  { title: "Government strategic partnership", text: "We work closely with the Ministry of Education, Youth and Sport on quality technology education initiatives and contribute to the development of Cambodia's digital future." },
  { title: "Strong academic and technology network", text: "ADITI has established strategic partnerships with leading technology institutes and universities in Cambodia, helping develop technology talent for the next generation." },
  { title: "More than 10 years of technology experience", text: "Our team brings experience from startups, fast-growing businesses, enterprises and international projects, combining technical depth with practical business understanding." },
  { title: "Supporting the technology ecosystem", text: "We actively contribute to digital transformation, technology education, innovation development and global technology empowerment initiatives." },
]

const PARTNER_LOGOS = [1, 2, 3, 4, 5, 6]

/* ============================================================
   SHARED UI
   ============================================================ */
function Reveal({
  children,
  delay = 0,
  className,
  variant = "up",
}: {
  children: ReactNode
  delay?: number
  className?: string
  variant?: "up" | "clip"
}) {
  const reduce = useReducedMotion()
  const hidden = variant === "clip" ? { clipPath: "inset(0 0 100% 0)" } : { opacity: 0, y: 40 }
  const shown = variant === "clip" ? { clipPath: "inset(0 0 0% 0)" } : { opacity: 1, y: 0 }
  return (
    <motion.div
      initial={reduce ? false : hidden}
      whileInView={shown}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* Headline where each word rises into place. `immediate` plays on load instead of on scroll. */
function Heading({
  lead,
  accent,
  className,
  immediate = false,
}: {
  lead: string
  accent?: string
  className?: string
  immediate?: boolean
}) {
  const reduce = useReducedMotion()

  const word = (t: string, cls: string, delay: number) => (
    <span className="inline-block overflow-hidden align-bottom pb-[0.1em]">
      <motion.span
        className={`inline-block ${cls}`}
        initial={reduce ? false : { y: "110%" }}
        {...(immediate
          ? { animate: { y: "0%" } }
          : { whileInView: { y: "0%" }, viewport: { once: true, margin: "-5%" } })}
        transition={{ duration: 0.9, delay: reduce ? 0 : delay, ease }}
      >
        {t}
      </motion.span>
    </span>
  )

  const words = lead.split(" ")
  return (
    <h2 className={className}>
      {words.map((w, i) => (
        <span key={i}>
          {word(w, "", i * 0.05)}
          {" "}
        </span>
      ))}
      {accent && word(accent, "ax-grad", words.length * 0.05)}
    </h2>
  )
}

/* Counts from 0 to the target. Starts on load when `immediate`, otherwise when scrolled into view. */
function Count({ to, suffix = "", immediate = false }: { to: number; suffix?: string; immediate?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-10%" })
  const reduce = useReducedMotion()
  const [val, setVal] = useState(reduce ? to : 0)
  const go = immediate || inView

  useEffect(() => {
    if (!go || reduce) return
    const controls = animate(0, to, {
      duration: 1.8,
      ease,
      onUpdate: (v) => setVal(Math.round(v)),
    })
    return () => controls.stop()
  }, [go, reduce, to])

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  )
}

/* One button style for the whole page. */
function Btn({ to, href, variant = "primary", children }: { to?: string; href?: string; variant?: "primary" | "ghost"; children: ReactNode }) {
  const base =
    "group inline-flex h-[52px] items-center justify-center gap-3 rounded-xl px-6 text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap transition duration-300 hover:-translate-y-0.5"
  const tone =
    variant === "primary"
      ? "border border-[#ff869e]/45 bg-[linear-gradient(180deg,#e0274a_0%,#b51d39_100%)] text-white shadow-[0_10px_24px_-8px_rgba(218,28,66,.55),inset_0_1px_0_rgba(255,224,230,.32)] hover:border-[#ffacbc]/75 hover:bg-[linear-gradient(180deg,#ec2f53_0%,#c1203e_100%)] hover:shadow-[0_16px_34px_-8px_rgba(240,42,78,.6)]"
      : "border border-white/25 bg-white/[0.06] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.16)] hover:border-[#ff859d]/60 hover:bg-white/[0.11]"
  const content = (
    <>
      <span>{children}</span>
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </>
  )
  return to ? (
    <Link to={to} className={`${base} ${tone}`}>{content}</Link>
  ) : (
    <a href={href} className={`${base} ${tone}`}>{content}</a>
  )
}

function ButtonGroup({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center [&>*]:w-full sm:[&>*]:w-auto">
      {children}
    </div>
  )
}

/* Shows /public/assets/{name}. Until the file exists, shows a clearly labeled placeholder. */
function Media({ name, alt, aspect }: { name: string; alt: string; aspect: string }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`${aspect} ab-shimmer relative flex w-full items-center justify-center overflow-hidden rounded-[20px] border border-dashed border-[#ff6b86]/50 bg-[linear-gradient(135deg,#1a1520,#0c0a10)] p-6 text-center`}>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#ff859d]">Image placeholder</p>
          <p className="mt-2 break-all text-xs text-white/80">{name}</p>
          <p className="mt-1 text-[11px] text-white/50">Add this file to public/assets/</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`${aspect} relative w-full overflow-hidden rounded-[20px] bg-[#070609]`}>
      <img
        src={asset(name)}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain transition-transform duration-700 hover:scale-[1.02]"
      />
    </div>
  )
}

/* ============================================================
   HERO (text, stats and image all animate on load)
   ============================================================ */
function Hero() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const glowY = useTransform(scrollYProgress, [0, 0.35], ["0%", "30%"])

  const show = (delay: number, y = 18) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease },
        }

  return (
    <section className="relative flex min-h-[calc(100svh-5rem)] flex-col justify-center overflow-hidden bg-[#050506] pb-20 pt-28 lg:pb-28 lg:pt-36">
      <motion.div className="pointer-events-none absolute inset-0" style={{ y: glowY }} aria-hidden="true">
        <div className="ab-glow absolute inset-0 bg-[radial-gradient(ellipse_50%_56%_at_72%_48%,rgba(229,34,70,0.24)_0%,rgba(181,29,57,0.08)_46%,transparent_76%)]" />
      </motion.div>

      <div className={HERO_WRAP}>
        <div>
          <motion.nav {...show(0)} aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[12px] text-white/70">
            <Link to="/" className="transition hover:text-white">Home</Link>
            <ChevronRight className="size-3.5" />
            <span>Who We Are</span>
            <ChevronRight className="size-3.5" />
            <span className="text-[#ff859d]">About ADITI</span>
          </motion.nav>

          <motion.p {...show(0.1)} className="ax-label mt-10">
            About ADITI
          </motion.p>

          <Heading
            immediate
            lead="We believe technology should create"
            accent="meaningful impact."
            className="mt-6 text-[clamp(2.4rem,4.4vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-white"
          />

          <motion.p {...show(0.4)} className="mt-6 max-w-[510px] text-[15px] leading-[1.72] text-white/85 sm:text-[17px]">
            ADITI builds software, drives digital transformation and grows local engineering talent,
            so organizations can solve real problems and move forward with confidence.
          </motion.p>

          <motion.div {...show(0.5)} className="mt-9">
            <ButtonGroup>
              <Btn to="/portfolio">Our works</Btn>
              <Btn href="#journey" variant="ghost">Our story</Btn>
            </ButtonGroup>
          </motion.div>

          <motion.div
            {...show(0.6)}
            className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/12 pt-10 sm:grid-cols-3"
          >
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="text-[clamp(2rem,2.8vw,2.8rem)] font-semibold leading-none tracking-[-0.04em] text-white">
                  <Count to={s.to} suffix={s.suffix} immediate />
                </p>
                <p className="mt-2 text-[13px] leading-5 text-white/70">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div {...show(0.25, 0)} className="ax-panel w-full rounded-[28px] p-3">
          <Media name="about-hero.jpg" alt="ADITI team working together" aspect="aspect-[4/3]" />
        </motion.div>
      </div>
    </section>
  )
}

/* ============================================================
   MISSION AND VISION
   ============================================================ */
function MissionVision() {
  return (
    <section className={SECTION_WRAP} aria-label="Mission and vision">
      <div className="grid gap-8 border-t border-white/10 py-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="ax-label">Our mission</p>
        </Reveal>
        <div className="lg:col-span-8">
          <Heading
            lead="To provide customers with excellent experiences, innovative solutions, and cost-effective results."
            className="text-[clamp(1.8rem,2.8vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-white"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-3xl text-[15px] leading-7 text-white/85">
              We combine technical expertise, innovation-driven thinking, industry collaboration and talent
              development to solve real-world challenges and help organizations achieve lasting success.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="grid gap-8 border-t border-white/10 py-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="ax-label">Our vision</p>
        </Reveal>
        <div className="lg:col-span-8">
          <Heading
            lead="To become a world-class trusted technology solutions partner and innovation ecosystem that empowers organizations and communities"
            accent="globally."
            className="text-[clamp(1.8rem,2.8vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-white"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-3xl text-[15px] leading-7 text-white/85">
              We believe technology helps businesses grow, people build careers and communities thrive.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   CORE VALUES
   ============================================================ */
function CoreValues() {
  return (
    <section className={SECTION_WRAP} aria-labelledby="values-title">
      <Reveal>
        <p className="ax-label">Our core value</p>
      </Reveal>
      <Heading lead="Three principles guide every decision." className={H2} />

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {VALUES.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.1}>
            <article className="ax-panel group flex h-full flex-col rounded-[24px] p-8 transition duration-500 hover:-translate-y-1 hover:border-[#ff859d]/50">
              <span className="grid size-12 place-items-center rounded-xl border border-[#ff6b86]/35 bg-[#B51D39]/20 transition duration-500 group-hover:bg-[#B51D39]/40">
                <Icon className="size-5 text-[#ff8aa0]" strokeWidth={1.6} />
              </span>
              <h3 className="mt-10 text-xl font-semibold tracking-[-0.02em] text-white">{title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-white/85">{text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ============================================================
   GALLERY
   ============================================================ */
function Gallery() {
  return (
    <section className="mx-auto w-full max-w-[1500px] px-6 pb-28 sm:px-10 lg:px-16" aria-label="ADITI gallery">
      <div className="grid gap-6 md:grid-cols-3">
        {[1, 2, 3].map((n, i) => (
          <Reveal key={n} variant="clip" delay={i * 0.12}>
            <Media name={`about-gallery-${n}.jpg`} alt={`ADITI team moment ${n}`} aspect="aspect-video" />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ============================================================
   JOURNEY (line draws as you scroll)
   ============================================================ */
function Journey() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] })

  return (
    <section id="journey" className={`${SECTION_WRAP} scroll-mt-24`} aria-labelledby="journey-title">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="ax-label">Our journey</p>
          </Reveal>
          <Heading lead="From two engineers to a regional technology partner." className={H2} />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-[15px] leading-7 text-white/85">
              From a small team of passionate technologists to a growing innovation ecosystem, ADITI's
              journey has been driven by one belief: technology should create opportunities and empower people.
            </p>
          </Reveal>
          <div className="mt-10">
            <Reveal variant="clip">
              <Media name="about-journey.jpg" alt="ADITI team at work" aspect="aspect-[4/3]" />
            </Reveal>
          </div>
        </div>

        <ol ref={listRef} className="relative lg:col-span-7">
          <span className="absolute bottom-3 left-[19px] top-3 w-px bg-white/10" aria-hidden="true" />
          <motion.span
            className="absolute bottom-3 left-[19px] top-3 w-px origin-top bg-gradient-to-b from-[#ff5c7c] via-[#ff5c7c] to-[#B51D39]/30"
            style={{ scaleY: scrollYProgress }}
            aria-hidden="true"
          />
          {JOURNEY.map((step) => (
            <li key={step.year + step.title} className="relative pb-14 pl-16 last:pb-0">
              <Reveal delay={0.05}>
                <span className="absolute left-[13px] top-2 size-3 rounded-full bg-[#ff5c7c] shadow-[0_0_14px_3px_rgba(229,34,70,.45)]" aria-hidden="true" />
                <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#ff8aa0]">{step.year}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-white">{step.title}</h3>
                <p className="mt-3 max-w-xl text-[15px] leading-7 text-white/80">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ============================================================
   CEO LETTER
   ============================================================ */
function CeoLetter() {
  return (
    <section className={SECTION_WRAP} aria-labelledby="ceo-title">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <Reveal variant="clip" className="lg:col-span-5">
          <Media name="ceo-portrait.jpg" alt="ADITI CEO" aspect="aspect-[3/4]" />
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="ax-label">CEO's letter</p>
          </Reveal>
          <Heading lead="A message from our CEO" className={H2} />

          <Reveal delay={0.1}>
            <div className="mt-10 space-y-6 text-[15px] leading-7 text-white/85">
              <p className="font-semibold text-white">Dear Valued Visitors, Clients, and Partners,</p>
              <p>Welcome to ADITI.</p>
              <p className="rounded-xl border border-dashed border-[#ff6b86]/40 p-4 font-mono text-xs text-[#ff8aa0]">
                [Paste the full CEO letter here.]
              </p>
            </div>
            <div className="mt-10 border-t border-white/15 pt-6">
              <p className="text-sm font-semibold text-white">[CEO name]</p>
              <p className="mt-1 text-xs text-white/75">Chief Executive Officer, ADITI</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   LEADERSHIP
   ============================================================ */
function Leadership() {
  return (
    <section className={SECTION_WRAP} aria-labelledby="leadership-title">
      <Reveal>
        <p className="ax-label">Our leadership team</p>
      </Reveal>
      <Heading lead="The people leading ADITI." className={H2} />

      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {LEADERS.map((leader, i) => (
          <Reveal key={leader.image} delay={i * 0.08}>
            <article className="ax-panel flex h-full flex-col rounded-[22px] p-4 transition duration-500 hover:-translate-y-1.5">
              <Media name={leader.image} alt={leader.name} aspect="aspect-[3/4]" />
              <div className="px-2 pb-2 pt-5">
                <p className="text-base font-semibold text-white">{leader.name}</p>
                <p className="mt-1 text-sm text-white/75">{leader.role}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ============================================================
   PARTNERS (logo marquee)
   ============================================================ */
function Partners() {
  const row = [...PARTNER_LOGOS, ...PARTNER_LOGOS]
  return (
    <section className={`${SECTION_WRAP} overflow-hidden`} aria-labelledby="partners-title">
      <Reveal>
        <p className="ax-label">Trusted by 100+ businesses</p>
      </Reveal>
      <Heading lead="Trusted by 100+ businesses." className={H2} />

      <div className="mt-16 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="ab-marquee flex w-max gap-6">
          {row.map((n, i) => (
            <div key={`${n}-${i}`} className="w-52 shrink-0">
              <Media name={`partner-${n}.png`} alt={`Partner logo ${n}`} aspect="aspect-[3/2]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   WHY CHOOSE US (accordion with smooth height)
   ============================================================ */
function WhyChooseUs() {
  const [open, setOpen] = useState(0)

  return (
    <section className={SECTION_WRAP} aria-labelledby="why-title">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="ax-label">Why choose us</p>
          </Reveal>
          <Heading lead="Local roots, regional reach." className={H2} />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-[15px] leading-7 text-white/85">
              Our strength comes from working closely with government, universities and businesses to
              build the technology ecosystem Cambodia needs.
            </p>
          </Reveal>
        </div>

        <div className="space-y-3 lg:col-span-7">
          {WHY.map((item, i) => {
            const isOpen = open === i
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="ax-panel overflow-hidden rounded-[22px]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`why-panel-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 px-7 py-6 text-left"
                  >
                    <span className="flex items-center gap-5">
                      <span className="font-mono text-xs font-semibold text-[#ff859d]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-lg font-semibold text-white">{item.title}</span>
                    </span>
                    <ChevronDown
                      className={`size-5 shrink-0 text-[#ff859d] transition-transform duration-500 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`why-panel-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease }}
                        className="overflow-hidden"
                      >
                        <p className="px-7 pb-7 pl-[4.5rem] text-[15px] leading-7 text-white/85">{item.text}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   CLOSING CTA
   ============================================================ */
function ClosingCta() {
  return (
    <section className={`${WRAP} pb-28`}>
      <Reveal>
        <div className="relative overflow-hidden rounded-[36px] border border-[#ff6b86]/25 bg-[radial-gradient(circle_at_85%_18%,rgba(240,42,78,.28),rgba(130,14,38,.12)_45%,#070406_82%)] p-10 shadow-[0_18px_38px_-16px_rgba(229,34,70,.30),inset_0_1px_0_rgba(255,255,255,.22)] sm:p-16 lg:p-20">
          <div className="ab-shimmer pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <p className="ax-label">Work with us</p>
            <Heading
              lead="Let's build the future"
              accent="together."
              className="mt-6 max-w-4xl text-[clamp(2.6rem,5.4vw,5.6rem)] font-semibold leading-[.98] tracking-[-0.06em] text-white"
            />
            <div className="mt-10">
              <ButtonGroup>
                <Btn to="/contact">Start your journey with ADITI</Btn>
                <Btn to="/careers" variant="ghost">Explore careers</Btn>
              </ButtonGroup>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/* ============================================================
   PAGE
   ============================================================ */
export function AboutAditiPage() {
  return (
    <main className="w-full overflow-x-clip bg-[#050506] text-white">
      <style>{STYLES}</style>
      <Hero />
      <MissionVision />
      <CoreValues />
      <Gallery />
      <Journey />
      <CeoLetter />
      <Leadership />
      <Partners />
      <WhyChooseUs />
      <ClosingCta />
    </main>
  )
}

export default AboutAditiPage