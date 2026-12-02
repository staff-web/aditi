import type { ReactNode } from "react"
import { Link } from "react-router"
import { motion, useReducedMotion } from "motion/react"
import {
  ArrowRight,
  Check,
  ChevronRight,
  Cpu,
  FileText,
  FlaskConical,
  Layers,
  X,
} from "lucide-react"
import { ServicePortfolio } from "../../components/ServicePortfolio"

/* Same base structure as the template, recolored purple (#d4bfff / #b388ff / #8d4eff) for R&D. */
const STYLES = `
.ax-label {
  display: inline-flex; align-items: center; gap: .65rem;
  font-size: 11px; font-weight: 600; letter-spacing: .24em; text-transform: uppercase; color: #d4bfff;
}
.ax-label::before {
  content: ""; width: 28px; height: 1px;
  background: linear-gradient(90deg, transparent, #b388ff);
}
.ax-panel {
  background: linear-gradient(140deg, rgba(255,255,255,.09) 0%, rgba(16,14,22,.84) 48%, rgba(141,78,255,.08) 100%);
  border: 1px solid rgba(255,255,255,.14);
  box-shadow: 0 14px 28px -14px rgba(0,0,0,.85), inset 0 1px 0 rgba(255,255,255,.18);
}
.ax-grad {
  background: linear-gradient(102deg, #ffffff 0%, #d4bfff 42%, #8d4eff 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.rd-grad {
  background: linear-gradient(102deg, #ffffff 0%, #d4bfff 42%, #8d4eff 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.rd-panel {
  background: linear-gradient(140deg, rgba(141,78,255,.12) 0%, rgba(10,8,16,.85) 48%, rgba(141,78,255,.06) 100%);
  border: 1px solid rgba(179,136,255,.26);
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
const EYEBROW = "text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d4bfff]"
const ACCENT_LABEL = "text-[#d4bfff]"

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

const EXPERIMENTS = [
  {
    number: "01",
    icon: FlaskConical,
    title: "Feasibility studies and proofs of concept",
    question: "Can this be built at all, and what would it take?",
  },
  {
    number: "02",
    icon: Cpu,
    title: "AI and data experiments",
    question: "Does the model perform on your real data?",
  },
  {
    number: "03",
    icon: Layers,
    title: "Architecture and vendor evaluation",
    question: "Which approach and which vendor fit your constraints?",
  },
  {
    number: "04",
    icon: FileText,
    title: "Technical reports",
    question: "A written recommendation you can take to your board or team.",
  },
]

const APPROACH = [
  {
    title: "Frame the question",
    text: "Define what must be proven and the cost of being wrong.",
  },
  {
    title: "Build the smallest test",
    text: "A prototype or spike scoped to answer only that question.",
  },
  {
    title: "Measure against criteria",
    text: "Agreed metrics for accuracy, cost, speed and risk.",
  },
  {
    title: "Recommend",
    text: "A written go or no-go with reasoning and the next step.",
  },
]

const OUTCOMES = [
  "A working prototype you can evaluate",
  "A go or no-go recommendation with reasons",
  "Lower risk before you commit a full budget",
]

const HANDOVER = [
  "Feasibility study and proof of concept",
  "Experiment results and metrics",
  "Architecture and vendor evaluation",
  "Technical report with a clear recommendation",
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
            "radial-gradient(ellipse 50% 56% at 72% 48%, rgba(141,78,255,0.22) 0%, rgba(80,32,168,0.08) 46%, transparent 76%), linear-gradient(180deg,#050507 0%,#0a0712 60%,#050507 100%)",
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
            <span className="text-[#d4bfff]">Research &amp; Development</span>
          </motion.nav>

          <motion.p {...fade(0.05)} className={`ax-label mt-10 ${ACCENT_LABEL}`}>
            03 · Research &amp; development
          </motion.p>

          <motion.h1
            {...fade(0.1)}
            className="mt-6 text-[clamp(2.35rem,4.2vw,4.15rem)] font-semibold leading-[1.07] tracking-[-0.035em] text-white"
          >
            Test the idea before you <span className="rd-grad">fund the build.</span>
          </motion.h1>

          <motion.p {...fade(0.15)} className="mt-6 max-w-[510px] text-[15px] leading-[1.72] text-white/85 sm:text-[17px]">
            We run short, focused experiments to find out what is feasible, what it costs and
            which approach to take, so the decision to build rests on evidence.
          </motion.p>

          <motion.div {...fade(0.2)} className="mt-9">
            <ButtonGroup>
              <Btn to="/contact">Start an experiment</Btn>
              <Btn href="#approach" variant="ghost">See how we work</Btn>
            </ButtonGroup>
          </motion.div>

          <motion.div {...fade(0.28)} className="mt-10 flex items-center gap-3 border-t border-white/15 pt-6 text-xs tracking-[0.04em] text-white/85">
            <span className="size-2 rounded-full bg-[#b388ff]" aria-hidden="true" />
            <span className="font-medium text-white">Built for teams exploring AI and new technology</span>
          </motion.div>
        </div>

        <motion.div {...fade(0.2)} className="w-full">
          <div className="rd-panel rounded-[28px] p-3">
            <img
              src={asset("service-03-rnd.jpg")}
              alt="Research and development lab workspace"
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
            <div className="group relative h-full rounded-2xl bg-[linear-gradient(145deg,rgba(255,255,255,0.28)_0%,rgba(179,136,255,0.34)_48%,rgba(141,78,255,0.55)_100%)] p-px transition-transform duration-300 hover:-translate-y-0.5">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[radial-gradient(circle_at_92%_10%,rgba(141,78,255,0.22),transparent_58%),linear-gradient(155deg,#191722_0%,#0a090f_58%,#140b24_100%)] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d4bfff]">{item.tag}</span>
                  <span className="h-px w-8 bg-gradient-to-r from-[#b388ff]/70 to-transparent transition-all duration-300 group-hover:w-12" />
                </div>
                <div className="mt-6 flex items-baseline gap-2.5">
                  <span className="bg-gradient-to-br from-white via-white to-[#d4bfff] bg-clip-text text-[clamp(2.4rem,3.4vw,3.2rem)] font-semibold leading-none tracking-[-0.04em] text-transparent">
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
   WHAT WE TEST (4 experiment cards)
   ============================================================ */
function Experiments() {
  return (
    <section className={SECTION_WRAP} aria-labelledby="what-we-test-title">
      <SectionHeader
        label="What we test"
        accent
        title={<span id="what-we-test-title">Four kinds of experiment, each ending in a clear answer.</span>}
      />

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {EXPERIMENTS.map(({ number, icon: Icon, title, question }, i) => (
          <Reveal key={number} delay={i * 0.06}>
            <article className="rd-panel flex h-full flex-col rounded-[24px] p-8 sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-xl border border-[#b388ff]/45 bg-[#8d4eff]/15">
                  <Icon className="size-5 text-[#d4bfff]" strokeWidth={1.6} />
                </span>
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#d4bfff]">
                  {number}
                </span>
              </div>
              <h3 className="mt-8 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                {title}
              </h3>
              <p className="mt-4 text-[15px] leading-7 text-white/85">{question}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ============================================================
   APPROACH (4-stage vertical stepper)
   ============================================================ */
function Approach() {
  return (
    <section id="approach" className={`${SECTION_WRAP} scroll-mt-24`} aria-labelledby="approach-title">
      <div className="grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
          <p className={`ax-label ${ACCENT_LABEL}`}>Approach</p>
          <h2 id="approach-title" className={H2}>Four stages, each ending in a decision.</h2>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-white/85">
            Each experiment stays small, time-boxed and tied to agreed criteria so you get clarity
            without committing an entire engineering budget upfront.
          </p>
        </Reveal>

        <ol className="relative lg:col-span-7">
          <span className="absolute bottom-3 left-[19px] top-3 w-px bg-gradient-to-b from-[#d4bfff] via-[#8d4eff]/40 to-transparent" aria-hidden="true" />
          {APPROACH.map((step, i) => (
            <li key={step.title} className="relative pb-12 pl-16 last:pb-0">
              <Reveal delay={i * 0.06}>
                <span className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-[#b388ff]/50 bg-[#0a0712] font-mono text-xs font-semibold text-[#d4bfff] shadow-[0_0_18px_-4px_rgba(141,78,255,.7)]">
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
   DECISION (No-go vs Go two-panel comparison)
   ============================================================ */
function Decision() {
  return (
    <section className={SECTION_WRAP} aria-labelledby="decision-title">
      <SectionHeader
        label="Decision"
        accent
        title={<span id="decision-title">Every experiment ends with a decision, not a sales pitch.</span>}
      />

      <div className="mt-16 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-stretch">
        <Reveal className="ax-panel flex flex-col justify-between rounded-[24px] p-8 sm:p-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">No-go</p>
            <p className="mt-6 text-lg leading-8 text-white/85">
              The idea is not worth building now. You keep the budget and the reasons.
            </p>
          </div>
          <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6 text-sm text-white/70">
            <span className="grid size-6 shrink-0 place-items-center rounded-full border border-white/20 text-white/60">
              <X className="size-3.5" strokeWidth={2} />
            </span>
            <span>Evidence recorded before major spend</span>
          </div>
        </Reveal>

        <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
          <span className="grid size-14 place-items-center rounded-full border border-[#b388ff]/50 bg-[#8d4eff]/15 text-[#d4bfff]">
            <ArrowRight className="size-5" />
          </span>
        </div>

        <Reveal delay={0.08} className="rd-panel flex flex-col justify-between rounded-[24px] p-8 sm:p-10">
          <div>
            <p className={EYEBROW}>Go</p>
            <p className="mt-6 text-lg leading-8 text-white">
              The idea is proven. You get a working prototype, a costed plan and the architecture to build from.
            </p>
          </div>
          <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-6 text-sm text-white/90">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#8d4eff]/25 text-[#d4bfff]">
              <Check className="size-3.5" strokeWidth={2.4} />
            </span>
            <span>Ready for scoped production delivery</span>
          </div>
        </Reveal>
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
          <Reveal key={o} delay={i * 0.06} className="rd-panel flex flex-col rounded-[24px] p-8">
            <span className="grid size-11 place-items-center rounded-xl border border-[#b388ff]/45 bg-[#8d4eff]/15">
              <Check className="size-5 text-[#d4bfff]" strokeWidth={2} />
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
              Teams exploring AI or new technology without a proven path yet.
            </p>
          </div>
          <div className="border-t border-white/15 pt-10">
            <p className={EYEBROW}>Outcome</p>
            <p className="mt-4 text-lg leading-8 text-white">
              A working prototype and a go or no-go recommendation.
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
                <Check className="mt-0.5 size-4 shrink-0 text-[#d4bfff]" strokeWidth={2.2} />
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
        <div className="relative overflow-hidden rounded-[36px] border border-[#b388ff]/25 bg-[radial-gradient(circle_at_85%_18%,rgba(141,78,255,.28),rgba(80,32,168,.12)_45%,#07050c_82%)] p-10 shadow-[0_18px_38px_-16px_rgba(141,78,255,.30),inset_0_1px_0_rgba(255,255,255,.22)] sm:p-16 lg:p-20">
          <p className={`ax-label ${ACCENT_LABEL}`}>Start here</p>
          <h2 className="mt-6 max-w-4xl text-[clamp(2.6rem,5.4vw,5.6rem)] font-semibold leading-[.95] tracking-[-0.06em] text-white">
            Not sure it can be built? <span className="rd-grad">Let&apos;s find out.</span>
          </h2>
          <div className="mt-10">
            <ButtonGroup>
              <Btn to="/contact">Talk to us about an experiment</Btn>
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
export function ResearchDevelopmentPage() {
  return (
    <main className="w-full overflow-x-clip bg-[#050506] text-white">
      <style>{STYLES}</style>
      <Hero />
      <Metrics />
      <Experiments />
      <Approach />
      <Decision />
      <OutcomesAndFit />
      <ServicePortfolio
        eyebrow="Research & development portfolio"
        title="Research and prototype projects"
        description="Projects where we tested an idea, validated the technology, and recommended the next step before full delivery."
      />
      <ClosingCta />
    </main>
  )
}

export default ResearchDevelopmentPage
