import { useState, type ReactNode } from "react"
import { Link } from "react-router"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronRight,
  CloudCog,
  Compass,
  Network,
  ShieldCheck,
  Workflow,
  X,
} from "lucide-react"
import { ServicePortfolio } from "../../components/ServicePortfolio"

/* Same class names as the home page, plus the blue accent for this service. */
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
.dt-grad {
  background: linear-gradient(102deg, #ffffff 0%, #bfdcff 34%, #60a5fa 68%, #2b7fff 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.dt-panel {
  background: linear-gradient(140deg, rgba(43,127,255,.12) 0%, rgba(10,14,24,.85) 48%, rgba(43,127,255,.06) 100%);
  border: 1px solid rgba(96,165,250,.26);
  box-shadow: 0 14px 28px -14px rgba(0,0,0,.85), inset 0 1px 0 rgba(255,255,255,.18);
}
`

/* ============================================================
   LAYOUT TOKENS
   ============================================================ */
const WRAP = "mx-auto w-full max-w-[1500px] px-6 sm:px-10 lg:px-16"
const HERO_WRAP = `relative z-10 ${WRAP} grid items-center gap-12 lg:grid-cols-[minmax(0,43%)_minmax(0,57%)] lg:gap-6`
const SECTION_WRAP = `${WRAP} py-28`
const BAND_WRAP = `${WRAP} grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5`
const H2 = "mt-5 text-[clamp(2.6rem,5vw,5rem)] font-semibold leading-[.94] tracking-[-.055em] text-white"
const EYEBROW = "text-[11px] font-semibold uppercase tracking-[0.18em] text-[#93c5fd]"
const ACCENT_LABEL = "text-[#60a5fa]"

const asset = (name: string) => `/assets/${name}`

/* ============================================================
   DATA
   ============================================================ */
const METRICS = [
  { tag: "01 · Experience", number: "10+", unit: "Years", title: "Engineering Excellence", detail: "Enterprise software & digital delivery" },
  { tag: "02 · Trust", number: "100+", unit: "Clients", title: "Businesses Trusted", detail: "Organizations across Asia & Europe" },
  { tag: "03 · Retention", number: "3+", unit: "Years", title: "Long-Term Partnerships", detail: "Sustained multi-year client retention" },
  { tag: "04 · Reach", number: "3", unit: "Regions", title: "Global Delivery", detail: "Japan · Singapore · Netherlands" },
]

const LEGACY = [
  "Paper forms and manual approvals",
  "Spreadsheets used as the system of record",
  "Reports built by hand, often days late",
  "Data scattered across tools that do not talk",
]

const DIGITAL = [
  "Digital workflows with clear approval steps",
  "One connected source of truth for your data",
  "Live dashboards for faster decisions",
  "Systems that share data automatically",
]

const CAPABILITIES = [
  {
    icon: Workflow,
    title: "Process automation",
    text: "Streamline repetitive workflows and business operations with intelligent automation, improving efficiency and accuracy.",
    points: ["Approval and routing workflows", "Document and data entry automation", "Exception alerts for staff"],
  },
  {
    icon: Network,
    title: "Business system integration",
    text: "Connect internal tools, third-party platforms, APIs and cloud services into one ecosystem where data flows without manual copying.",
    points: ["API and middleware design", "Legacy system connectors", "Single sign-on across tools"],
  },
  {
    icon: BarChart3,
    title: "Data & analytics solutions",
    text: "Turn business data into actionable insight with centralized dashboards, reporting systems and analytics platforms.",
    points: ["Management dashboards", "Automated reporting schedules", "Clean, validated data pipelines"],
  },
  {
    icon: CloudCog,
    title: "Cloud & digital infrastructure",
    text: "Build reliable cloud environments, deployment pipelines and infrastructure designed for scale, security and remote access.",
    points: ["Cloud migration planning", "Secure hosting and backups", "Monitoring and cost visibility"],
  },
  {
    icon: Compass,
    title: "Digital strategy & consulting",
    text: "Align technology investment with business goals through strategic planning, digital roadmaps and transformation strategy.",
    points: ["Current-state process mapping", "Prioritized digital roadmap", "Vendor and tool evaluation"],
  },
  {
    icon: ShieldCheck,
    title: "Governance & security",
    text: "Compliance frameworks, data governance policies and security improvements built into every stage of the transformation.",
    points: ["Access control and audit trails", "Data governance policies", "Compliance review before rollout"],
  },
]

const APPROACH = [
  { title: "Map current processes", text: "We document how work actually moves through your business, including the manual steps staff have learned to work around." },
  { title: "Design the target state", text: "We agree on the future workflows, systems and reports, and rank the changes by value and risk." },
  { title: "Migrate and integrate", text: "We move data and connect systems in stages, so the business keeps running while the change happens." },
  { title: "Automate and measure", text: "We automate the highest-volume steps and track the metrics you agreed on, so the results are visible." },
  { title: "Train and roll out", text: "We train your team, support the first weeks of use and hand over documentation and ownership." },
]

const OUTCOMES = [
  "Fewer manual errors in daily operations",
  "Faster reporting for management decisions",
  "One source of truth for your business data",
]

const HANDOVER = [
  "Process review and transformation roadmap",
  "Legacy system migration to the cloud",
  "Workflow automation and live dashboards",
  "Staff training and rollout support",
]

/* ============================================================
   SHARED UI
   ============================================================ */
function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* One button style for the page: same height, radius, padding and arrow. */
function Btn({ to, href, variant = "primary", children }: { to?: string; href?: string; variant?: "primary" | "ghost"; children: ReactNode }) {
  const base =
    "group inline-flex h-[52px] items-center justify-center gap-3 rounded-xl px-6 text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap transition duration-200 hover:-translate-y-0.5"
  const tone =
    variant === "primary"
      ? "border border-[#ff869e]/45 bg-[linear-gradient(180deg,#e0274a_0%,#b51d39_100%)] text-white shadow-[0_10px_24px_-8px_rgba(218,28,66,.55),inset_0_1px_0_rgba(255,224,230,.32)] hover:border-[#ffacbc]/75 hover:bg-[linear-gradient(180deg,#ec2f53_0%,#c1203e_100%)]"
      : "border border-white/25 bg-white/[0.06] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.16)] hover:border-[#ff859d]/60 hover:bg-white/[0.11]"
  const content = (
    <>
      <span>{children}</span>
      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </>
  )
  return to ? (
    <Link to={to} className={`${base} ${tone}`}>{content}</Link>
  ) : (
    <a href={href} className={`${base} ${tone}`}>{content}</a>
  )
}

/* Stacks full-width on mobile, sits side by side from sm up. */
function ButtonGroup({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center [&>*]:w-full sm:[&>*]:w-auto">
      {children}
    </div>
  )
}

function SectionHeader({ label, title, aside, accent = false }: { label: string; title: ReactNode; aside?: string; accent?: boolean }) {
  return (
    <Reveal>
      <div className="grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className={accent ? `ax-label ${ACCENT_LABEL}` : "ax-label"}>{label}</p>
          <h2 className={H2}>{title}</h2>
        </div>
        {aside && <p className="max-w-md text-[15px] leading-7 text-white/85 lg:col-span-5 lg:justify-self-end">{aside}</p>}
      </div>
    </Reveal>
  )
}

/* ============================================================
   HERO
   ============================================================ */
function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section className="relative flex min-h-[calc(100svh-5rem)] flex-col justify-center overflow-hidden bg-[#050506] pb-20 pt-28 lg:pb-28 lg:pt-36">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 56% at 72% 48%, rgba(43,127,255,0.22) 0%, rgba(20,70,160,0.08) 46%, transparent 76%), linear-gradient(180deg,#050507 0%,#06090f 60%,#050507 100%)",
        }}
        aria-hidden="true"
      />

      <div className={HERO_WRAP}>
        <div>
          <motion.nav {...fade(0)} aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[12px] text-white/70">
            <Link to="/" className="transition hover:text-white">Home</Link>
            <ChevronRight className="size-3.5" />
            <span>What We Do</span>
            <ChevronRight className="size-3.5" />
            <span className="text-[#60a5fa]">Digital Transformation</span>
          </motion.nav>

          <motion.p {...fade(0.05)} className={`ax-label mt-10 ${ACCENT_LABEL}`}>
            02 · Digital transformation
          </motion.p>

          <motion.h1
            {...fade(0.1)}
            className="mt-6 text-[clamp(2.35rem,4.2vw,4.15rem)] font-semibold leading-[1.07] tracking-[-0.035em] text-white"
          >
            From legacy operations to <span className="dt-grad">digital ecosystems.</span>
          </motion.h1>

          <motion.p {...fade(0.15)} className="mt-6 max-w-[510px] text-[15px] leading-[1.72] text-white/85 sm:text-[17px]">
            We map how your business actually runs, then replace the manual steps with software
            your staff will use. Fewer errors, faster reports and one source of truth for your data.
          </motion.p>

          <motion.div {...fade(0.2)} className="mt-9">
            <ButtonGroup>
              <Btn to="/contact">Start your transformation</Btn>
              <Btn href="#capabilities" variant="ghost">Explore capabilities</Btn>
            </ButtonGroup>
          </motion.div>

          <motion.div {...fade(0.28)} className="mt-10 flex items-center gap-3 border-t border-white/15 pt-6 text-xs tracking-[0.04em] text-white/85">
            <span className="size-2 rounded-full bg-[#60a5fa]" aria-hidden="true" />
            <span className="font-medium text-white">Built for SMEs and enterprises</span>
          </motion.div>
        </div>

        <motion.div {...fade(0.2)} className="w-full">
          <div className="dt-panel rounded-[28px] p-3">
            <img
              src={asset("service-02-transformation.jpg")}
              alt="Digital transformation of business operations"
              className="block h-auto w-full rounded-[20px] object-contain"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ============================================================
   TRACK RECORD
   ============================================================ */
function Metrics() {
  return (
    <section aria-label="Verified company track record" className="relative border-y border-white/10 bg-[linear-gradient(180deg,#080608_0%,#050507_100%)] py-12 sm:py-14">
      <div className={BAND_WRAP}>
        {METRICS.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06}>
            <div className="group relative h-full rounded-2xl bg-[linear-gradient(145deg,rgba(255,255,255,0.34)_0%,rgba(255,92,124,0.38)_48%,rgba(181,29,57,0.65)_100%)] p-px transition-transform duration-300 hover:-translate-y-0.5">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[radial-gradient(circle_at_92%_10%,rgba(229,34,70,0.24),transparent_58%),linear-gradient(155deg,#1b1921_0%,#0b090e_58%,#1c0910_100%)] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff8aa0]">{item.tag}</span>
                  <span className="h-px w-8 bg-gradient-to-r from-[#ff5c7c]/70 to-transparent transition-all duration-300 group-hover:w-12" />
                </div>
                <div className="mt-6 flex items-baseline gap-2.5">
                  <span className="bg-gradient-to-br from-white via-white to-[#ff859d] bg-clip-text text-[clamp(2.4rem,3.4vw,3.2rem)] font-semibold leading-none tracking-[-0.04em] text-transparent">
                    {item.number}
                  </span>
                  <span className="text-sm font-semibold uppercase tracking-[0.14em] text-white/90">{item.unit}</span>
                </div>
                <div className="mt-6 border-t border-white/15 pt-4">
                  <p className="text-[15px] font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-[13px] leading-5 text-white/85">{item.detail}</p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ============================================================
   LEGACY VS DIGITAL
   ============================================================ */
function Comparison() {
  return (
    <section className={SECTION_WRAP} aria-labelledby="compare-title">
      <SectionHeader
        label="Where you are today"
        accent
        title={<span id="compare-title">Most businesses still run on manual steps.</span>}
        aside="Transformation starts by naming the manual work, then replacing it step by step with systems your team trusts."
      />

      <div className="mt-16 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-stretch">
        <Reveal className="rounded-[24px] border border-white/10 bg-black/35 p-8 sm:p-10">
          <p className={EYEBROW}>Legacy operations</p>
          <ul className="mt-8 space-y-5">
            {LEGACY.map((item) => (
              <li key={item} className="flex items-start gap-4 text-[15px] leading-7 text-white/80">
                <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full border border-white/15 text-white/60">
                  <X className="size-3.5" strokeWidth={2} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
          <span className="grid size-14 place-items-center rounded-full border border-[#60a5fa]/50 bg-[#60a5fa]/10 text-[#93c5fd]">
            <ArrowRight className="size-5" />
          </span>
        </div>

        <Reveal delay={0.08} className="dt-panel rounded-[24px] p-8 sm:p-10">
          <p className={`${EYEBROW} text-[#60a5fa]`}>Digital ecosystem</p>
          <ul className="mt-8 space-y-5">
            {DIGITAL.map((item) => (
              <li key={item} className="flex items-start gap-4 text-[15px] leading-7 text-white/95">
                <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-[#2b7fff]/25 text-[#bfdcff]">
                  <Check className="size-3.5" strokeWidth={2.4} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

/* ============================================================
   CAPABILITIES (interactive selector)
   ============================================================ */
function Capabilities() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const item = CAPABILITIES[active]
  const Icon = item.icon

  return (
    <section id="capabilities" className={`${SECTION_WRAP} scroll-mt-24`} aria-labelledby="capabilities-title">
      <SectionHeader
        label="What we do"
        accent
        title={<span id="capabilities-title">Six areas, one connected transformation.</span>}
        aside="Choose an area to see what it covers. Most projects combine two or three of these."
      />

      <div className="mt-16 grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-5">
          {CAPABILITIES.map((c, i) => {
            const isActive = i === active
            const RowIcon = c.icon
            return (
              <button
                key={c.title}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={isActive}
                className={`group flex items-center justify-between gap-4 rounded-2xl border px-6 py-5 text-left transition duration-300 ${
                  isActive
                    ? "border-[#60a5fa]/60 bg-[#2b7fff]/12"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]"
                }`}
              >
                <span className="flex items-center gap-4">
                  <span
                    className={`grid size-10 place-items-center rounded-lg border transition duration-300 ${
                      isActive ? "border-[#60a5fa]/60 bg-[#2b7fff]/20 text-[#bfdcff]" : "border-white/10 text-white/60"
                    }`}
                  >
                    <RowIcon className="size-4" strokeWidth={1.6} />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] font-semibold tracking-[0.16em] text-white/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`block text-base font-semibold ${isActive ? "text-white" : "text-white/80"}`}>
                      {c.title}
                    </span>
                  </span>
                </span>
                <ArrowRight
                  className={`size-4 shrink-0 transition duration-300 ${
                    isActive ? "translate-x-0 text-[#bfdcff]" : "-translate-x-1 text-white/30 group-hover:translate-x-0"
                  }`}
                />
              </button>
            )
          })}
        </div>

        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="dt-panel flex h-full flex-col rounded-[24px] p-8 sm:p-12"
            >
              <span className="grid size-14 place-items-center rounded-2xl border border-[#60a5fa]/45 bg-[#2b7fff]/15">
                <Icon className="size-6 text-[#bfdcff]" strokeWidth={1.6} />
              </span>
              <h3 className="mt-8 text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold tracking-[-0.03em] text-white">
                {item.title}
              </h3>
              <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/85">{item.text}</p>

              <ul className="mt-10 grid gap-4 border-t border-white/12 pt-8 sm:grid-cols-3">
                {item.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm leading-6 text-white/90">
                    <Check className="mt-1 size-4 shrink-0 text-[#60a5fa]" strokeWidth={2.2} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   APPROACH (vertical stepper)
   ============================================================ */
function Approach() {
  return (
    <section id="approach" className={`${SECTION_WRAP} scroll-mt-24`} aria-labelledby="approach-title">
      <div className="grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
          <p className={`ax-label ${ACCENT_LABEL}`}>Our approach</p>
          <h2 id="approach-title" className={H2}>Five steps, staged so the business keeps running.</h2>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-white/85">
            Each step ends with a decision you approve. Changes go live in stages, so you can
            measure results before the next one starts.
          </p>
        </Reveal>

        <ol className="relative lg:col-span-7">
          <span className="absolute bottom-3 left-[19px] top-3 w-px bg-gradient-to-b from-[#60a5fa] via-[#2b7fff]/40 to-transparent" aria-hidden="true" />
          {APPROACH.map((step, i) => (
            <li key={step.title} className="relative pb-12 pl-16 last:pb-0">
              <Reveal delay={i * 0.06}>
                <span className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-[#60a5fa]/50 bg-[#06090f] font-mono text-xs font-semibold text-[#bfdcff] shadow-[0_0_18px_-4px_rgba(43,127,255,.7)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="pt-1.5 text-xl font-semibold tracking-[-0.02em] text-white">{step.title}</h3>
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
   OUTCOMES + FIT + DELIVERABLES
   ============================================================ */
function OutcomesAndFit() {
  return (
    <section className={SECTION_WRAP} aria-label="Outcomes and fit">
      <div className="grid gap-6 lg:grid-cols-3">
        {OUTCOMES.map((o, i) => (
          <Reveal key={o} delay={i * 0.06} className="dt-panel flex flex-col rounded-[24px] p-8">
            <span className="grid size-11 place-items-center rounded-xl border border-[#60a5fa]/40 bg-[#2b7fff]/15">
              <Check className="size-5 text-[#bfdcff]" strokeWidth={2} />
            </span>
            <p className="mt-10 text-lg font-semibold leading-snug text-white">{o}</p>
          </Reveal>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <Reveal className="ax-panel flex flex-col gap-10 rounded-[24px] p-8 sm:p-10 lg:col-span-5">
          <div>
            <p className={EYEBROW}>Best for</p>
            <p className="mt-4 text-lg leading-8 text-white">
              SMEs and enterprises still running on manual or fragmented tools.
            </p>
          </div>
          <div className="border-t border-white/15 pt-10">
            <p className={EYEBROW}>Outcome</p>
            <p className="mt-4 text-lg leading-8 text-white">
              Fewer manual errors, faster reporting and one source of truth for your data.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="rounded-[24px] border border-white/10 bg-black/35 p-8 sm:p-10 lg:col-span-7">
          <p className={EYEBROW}>What you receive</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {HANDOVER.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/35 px-5 py-4 text-[15px] leading-6 text-white/90"
              >
                <Check className="mt-0.5 size-4 shrink-0 text-[#60a5fa]" strokeWidth={2.2} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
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
        <div className="relative overflow-hidden rounded-[36px] border border-[#60a5fa]/25 bg-[radial-gradient(circle_at_85%_18%,rgba(43,127,255,.28),rgba(20,70,160,.12)_45%,#050810_82%)] p-10 shadow-[0_18px_38px_-16px_rgba(43,127,255,.30),inset_0_1px_0_rgba(255,255,255,.22)] sm:p-16 lg:p-20">
          <p className={`ax-label ${ACCENT_LABEL}`}>Start here</p>
          <h2 className="mt-6 max-w-4xl text-[clamp(2.6rem,5.4vw,5.6rem)] font-semibold leading-[.95] tracking-[-0.06em] text-white">
            Ready to digitize how your <span className="dt-grad">business runs?</span>
          </h2>
          <div className="mt-10">
            <ButtonGroup>
              <Btn to="/contact">Talk to us about transformation</Btn>
              <Btn to="/#services" variant="ghost">All services</Btn>
            </ButtonGroup>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/* ============================================================
   PAGE
   ============================================================ */
export function DigitalTransformationPage() {
  return (
    <main className="overflow-x-clip bg-[#050506] text-white">
      <style>{STYLES}</style>
      <Hero />
      <Metrics />
      <Comparison />
      <Capabilities />
      <Approach />
      <OutcomesAndFit />
      <ServicePortfolio
        eyebrow="Digital transformation portfolio"
        title="Digital transformation projects"
        description="These projects moved public services, retail operations and business data from manual processes to connected systems."
      />
      <ClosingCta />
    </main>
  )
}

export default DigitalTransformationPage