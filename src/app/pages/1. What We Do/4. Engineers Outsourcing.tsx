import type { ReactNode } from "react"
import { Link } from "react-router"
import { motion, useReducedMotion } from "motion/react"
import {
  ArrowRight,
  Check,
  ChevronRight,
  Code2,
  ServerCog,
  ShieldCheck,
} from "lucide-react"
import { ServicePortfolio } from "../../components/ServicePortfolio"

/* Same base structure as the template, recolored green (#86f4be / #4ade98 / #1ad17a) for Engineers Outsourcing. */
const STYLES = `
.ax-label {
  display: inline-flex; align-items: center; gap: .65rem;
  font-size: 11px; font-weight: 600; letter-spacing: .24em; text-transform: uppercase; color: #86f4be;
}
.ax-label::before {
  content: ""; width: 28px; height: 1px;
  background: linear-gradient(90deg, transparent, #4ade98);
}
.ax-panel {
  background: linear-gradient(140deg, rgba(255,255,255,.09) 0%, rgba(12,18,15,.84) 48%, rgba(26,209,122,.08) 100%);
  border: 1px solid rgba(255,255,255,.14);
  box-shadow: 0 14px 28px -14px rgba(0,0,0,.85), inset 0 1px 0 rgba(255,255,255,.18);
}
.ax-grad {
  background: linear-gradient(102deg, #ffffff 0%, #86f4be 42%, #1ad17a 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.eo-grad {
  background: linear-gradient(102deg, #ffffff 0%, #86f4be 42%, #1ad17a 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.eo-panel {
  background: linear-gradient(140deg, rgba(26,209,122,.12) 0%, rgba(6,12,9,.85) 48%, rgba(26,209,122,.06) 100%);
  border: 1px solid rgba(74,222,152,.26);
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
const EYEBROW = "text-[11px] font-semibold uppercase tracking-[0.18em] text-[#86f4be]"
const ACCENT_LABEL = "text-[#86f4be]"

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

const ROLES = [
  {
    icon: Code2,
    title: "Developers",
    text: "Build features inside your codebase, in your sprints.",
  },
  {
    icon: ShieldCheck,
    title: "QA engineers",
    text: "Test every release against the criteria you define.",
  },
  {
    icon: ServerCog,
    title: "DevOps engineers",
    text: "Run deployment, monitoring and infrastructure.",
  },
]

const TEAM_PILLS = [
  "Scale up or down",
  "Work in your tools",
  "One point of contact",
]

const HOW_IT_WORKS = [
  {
    title: "Define the roles",
    text: "Skills, seniority and team size you need.",
  },
  {
    title: "Match and onboard",
    text: "We select engineers and onboard them to your tools and rituals.",
  },
  {
    title: "Work inside your process",
    text: "They join your standups, sprints and code reviews.",
  },
  {
    title: "Report regularly",
    text: "Weekly progress and a single point of contact.",
  },
  {
    title: "Adjust the team",
    text: "Add or remove people as priorities change.",
  },
]

const OUTCOMES = [
  "More shipped work from day one",
  "Engineers who know your code over time",
  "Capacity without a long hiring cycle",
]

const HANDOVER = [
  "Dedicated developers, QA and DevOps",
  "Team size that scales up or down",
  "Work inside your tools and rituals",
  "Regular reporting and a single point of contact",
]

/* ============================================================
   SHARED UI
   ============================================================ */
function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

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
            "radial-gradient(ellipse 50% 56% at 72% 48%, rgba(26,209,122,0.20) 0%, rgba(14,110,64,0.08) 46%, transparent 76%), linear-gradient(180deg,#050507 0%,#06110b 60%,#050507 100%)",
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
            <span className="text-[#86f4be]">Engineers Outsourcing</span>
          </motion.nav>

          <motion.p {...fade(0.05)} className={`ax-label mt-10 ${ACCENT_LABEL}`}>
            04 · Engineers outsourcing
          </motion.p>

          <motion.h1
            {...fade(0.1)}
            className="mt-6 text-[clamp(2.35rem,4.2vw,4.15rem)] font-semibold leading-[1.07] tracking-[-0.035em] text-white"
          >
            Engineers who join your team <span className="eo-grad">and ship with it.</span>
          </motion.h1>

          <motion.p {...fade(0.15)} className="mt-6 max-w-[510px] text-[15px] leading-[1.72] text-white/85 sm:text-[17px]">
            Dedicated developers, QA and DevOps work inside your process and tools. You set the
            priorities; we supply reliable people and keep communication open.
          </motion.p>

          <motion.div {...fade(0.2)} className="mt-9">
            <ButtonGroup>
              <Btn to="/contact">Build your team</Btn>
              <Btn href="#approach" variant="ghost">How it works</Btn>
            </ButtonGroup>
          </motion.div>

          <motion.div {...fade(0.28)} className="mt-10 flex items-center gap-3 border-t border-white/15 pt-6 text-xs tracking-[0.04em] text-white/85">
            <span className="size-2 rounded-full bg-[#4ade98]" aria-hidden="true" />
            <span className="font-medium text-white">Capacity without a long hiring cycle</span>
          </motion.div>
        </div>

        <motion.div {...fade(0.2)} className="w-full">
          <div className="eo-panel rounded-[28px] p-3">
            <img
              src={asset("service-04-outsourcing.jpg")}
              alt="Dedicated engineering team collaborating"
              className="block h-auto w-full rounded-[20px] object-contain"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ============================================================
   METRICS
   ============================================================ */
function Metrics() {
  return (
    <section aria-label="Verified company track record" className="relative border-y border-white/10 bg-[linear-gradient(180deg,#080608_0%,#050507_100%)] py-12 sm:py-14">
      <div className={BAND_WRAP}>
        {METRICS.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06}>
            <div className="group relative h-full rounded-2xl bg-[linear-gradient(145deg,rgba(255,255,255,0.28)_0%,rgba(74,222,152,0.34)_48%,rgba(26,209,122,0.52)_100%)] p-px transition-transform duration-300 hover:-translate-y-0.5">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[radial-gradient(circle_at_92%_10%,rgba(26,209,122,0.20),transparent_58%),linear-gradient(155deg,#131b17_0%,#070c0a_58%,#0b2116_100%)] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#86f4be]">{item.tag}</span>
                  <span className="h-px w-8 bg-gradient-to-r from-[#4ade98]/70 to-transparent transition-all duration-300 group-hover:w-12" />
                </div>
                <div className="mt-6 flex items-baseline gap-2.5">
                  <span className="bg-gradient-to-br from-white via-white to-[#86f4be] bg-clip-text text-[clamp(2.4rem,3.4vw,3.2rem)] font-semibold leading-none tracking-[-0.04em] text-transparent">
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
   WHO YOU GET (3 dedicated role cards + 3 pills)
   ============================================================ */
function TeamSection() {
  return (
    <section className={SECTION_WRAP} aria-labelledby="who-you-get-title">
      <SectionHeader
        label="Who you get"
        accent
        title={<span id="who-you-get-title">Dedicated specialists, not a rotating bench.</span>}
      />

      <div className="mt-16 grid gap-6 lg:grid-cols-3">
        {ROLES.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.06}>
            <article className="eo-panel flex h-full flex-col rounded-[24px] p-8 sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-xl border border-[#4ade98]/45 bg-[#1ad17a]/15">
                  <Icon className="size-5 text-[#86f4be]" strokeWidth={1.6} />
                </span>
                <span className="rounded-full border border-[#4ade98]/45 bg-[#1ad17a]/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#86f4be]">
                  Dedicated
                </span>
              </div>
              <h3 className="mt-8 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                {title}
              </h3>
              <p className="mt-4 text-[15px] leading-7 text-white/85">{text}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.12}>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {TEAM_PILLS.map((pill) => (
            <span
              key={pill}
              className="rounded-full border border-[#4ade98]/35 bg-[#1ad17a]/10 px-4 py-2 text-sm font-medium text-[#86f4be]"
            >
              {pill}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

/* ============================================================
   HOW IT WORKS (5-step vertical stepper)
   ============================================================ */
function HowItWorks() {
  return (
    <section id="approach" className={`${SECTION_WRAP} scroll-mt-24`} aria-labelledby="how-it-works-title">
      <div className="grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
          <p className={`ax-label ${ACCENT_LABEL}`}>How it works</p>
          <h2 id="how-it-works-title" className={H2}>From request to a working team in five steps.</h2>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-white/85">
            Straightforward onboarding, transparent weekly reporting, and engineers embedded
            directly inside your team rituals.
          </p>
        </Reveal>

        <ol className="relative lg:col-span-7">
          <span className="absolute bottom-3 left-[19px] top-3 w-px bg-gradient-to-b from-[#86f4be] via-[#1ad17a]/40 to-transparent" aria-hidden="true" />
          {HOW_IT_WORKS.map((step, i) => (
            <li key={step.title} className="relative pb-12 pl-16 last:pb-0">
              <Reveal delay={i * 0.06}>
                <span className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-[#4ade98]/50 bg-[#06110b] font-mono text-xs font-semibold text-[#86f4be] shadow-[0_0_18px_-4px_rgba(26,209,122,.65)]">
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
   FIT AND OUTCOME
   ============================================================ */
function FitAndOutcome() {
  return (
    <section className={SECTION_WRAP} aria-label="Fit and outcome">
      <div className="grid gap-6 lg:grid-cols-3">
        {OUTCOMES.map((o, i) => (
          <Reveal key={o} delay={i * 0.06} className="eo-panel flex flex-col rounded-[24px] p-8">
            <span className="grid size-11 place-items-center rounded-xl border border-[#4ade98]/45 bg-[#1ad17a]/15">
              <Check className="size-5 text-[#86f4be]" strokeWidth={2} />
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
              Overseas and local teams that need capacity without a long hiring cycle.
            </p>
          </div>
          <div className="border-t border-white/15 pt-10">
            <p className={EYEBROW}>Outcome</p>
            <p className="mt-4 text-lg leading-8 text-white">
              More shipped work from day one, with long-term engineers who know your code.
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
                <Check className="mt-0.5 size-4 shrink-0 text-[#86f4be]" strokeWidth={2.2} />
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
        <div className="relative overflow-hidden rounded-[36px] border border-[#4ade98]/25 bg-[radial-gradient(circle_at_85%_18%,rgba(26,209,122,.26),rgba(14,110,64,.12)_45%,#040907_82%)] p-10 shadow-[0_18px_38px_-16px_rgba(26,209,122,.28),inset_0_1px_0_rgba(255,255,255,.22)] sm:p-16 lg:p-20">
          <p className={`ax-label ${ACCENT_LABEL}`}>Start here</p>
          <h2 className="mt-6 max-w-4xl text-[clamp(2.6rem,5.4vw,5.6rem)] font-semibold leading-[.95] tracking-[-0.06em] text-white">
            Need engineers without a long hiring cycle? <span className="eo-grad">Let&apos;s talk.</span>
          </h2>
          <div className="mt-10">
            <ButtonGroup>
              <Btn to="/contact">Talk to us about your team</Btn>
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
export function EngineersOutsourcingPage() {
  return (
    <main className="w-full overflow-x-clip bg-[#050506] text-white">
      <style>{STYLES}</style>
      <Hero />
      <Metrics />
      <TeamSection />
      <HowItWorks />
      <FitAndOutcome />
      <ServicePortfolio
        eyebrow="Engineering team portfolio"
        title="Projects built by our dedicated teams"
        description="Projects delivered by engineering teams that work inside client processes and tools, from build through long-term support."
      />
      <ClosingCta />
    </main>
  )
}

export default EngineersOutsourcingPage
