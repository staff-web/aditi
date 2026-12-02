import type { ReactNode } from "react"
import { Link } from "react-router"
import { motion, useReducedMotion } from "motion/react"
import {
  ArrowRight,
  Building2,
  Check,
  ChevronRight,
  Cloud,
  PenTool,
  Plug,
  Smartphone,
  Sparkles,
} from "lucide-react"
import { ServicePortfolio } from "../../components/ServicePortfolio"

/* Same class names as the home page. */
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
`

/* ============================================================
   LAYOUT TOKENS (same as the home page)
   ============================================================ */
const WRAP = "mx-auto w-full max-w-[1500px] px-6 sm:px-10 lg:px-16"
const HERO_WRAP = `relative z-10 ${WRAP} grid items-center gap-12 lg:grid-cols-[minmax(0,43%)_minmax(0,57%)] lg:gap-6`
const SECTION_WRAP = `${WRAP} py-28`
const BAND_WRAP = `${WRAP} grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5`
const H2 = "mt-5 text-[clamp(2.6rem,5vw,5rem)] font-semibold leading-[.94] tracking-[-.055em] text-white"
const EYEBROW = "text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff8aa0]"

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

const CAPABILITIES = [
  { icon: Smartphone, title: "Web & mobile applications", text: "Responsive web apps and mobile apps built from one shared codebase where it makes sense." },
  { icon: Building2, title: "Enterprise systems", text: "Internal platforms for operations, approvals, reporting and role-based access." },
  { icon: Sparkles, title: "AI-powered features", text: "Search, automation and assistants connected to your real data, with clear limits." },
  { icon: Plug, title: "APIs & microservices", text: "Documented, versioned interfaces that scale and integrate with the tools you already use." },
  { icon: PenTool, title: "UX/UI design", text: "Research-led interfaces, prototyped and tested with real users before development starts." },
  { icon: Cloud, title: "Cloud hosting", text: "Secure deployment, monitoring and backups on the cloud provider you choose." },
]

const APPROACH = [
  { title: "Discovery & scoping", text: "We align on business goals, user needs and technical constraints before a single line of code is written." },
  { title: "Architecture design", text: "Our engineers design a system architecture that supports today's requirements and leaves room for growth." },
  { title: "Iterative development", text: "Short sprints with weekly updates, demos and fast feedback loops, so you always know what is being built." },
  { title: "Quality assurance", text: "Automated and manual testing, performance benchmarking and a security review before every release." },
  { title: "Launch & handover", text: "We manage the deployment, monitor the system and transfer documentation and knowledge to your team." },
]

const HANDOVER = [
  "Source code and repository access",
  "Architecture and API documentation",
  "Test results and coverage reports",
  "Deployment and recovery runbook",
  "Team training and a post-launch support plan",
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

/* Static for now. Later, fetch from the backend and filter by service. */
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
  enter: (dir: number) => ({ opacity: 0, scale: 0.78, x: dir > 0 ? 84 : -84 }),
  center: { opacity: 1, scale: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, scale: 0.78, x: dir > 0 ? -84 : 84, zIndex: 0 }),
}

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

function SectionHeader({ label, title, aside }: { label: string; title: ReactNode; aside?: string }) {
  return (
    <Reveal>
      <div className="grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="ax-label">{label}</p>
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
            "radial-gradient(ellipse 50% 56% at 72% 48%, rgba(229,34,70,0.24) 0%, rgba(181,29,57,0.08) 46%, transparent 76%), linear-gradient(180deg,#050507 0%,#10060a 60%,#050507 100%)",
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
            <span className="text-[#ff859d]">Software Development</span>
          </motion.nav>

          <motion.p {...fade(0.05)} className="ax-label mt-10">
            01 · Software development
          </motion.p>

          <motion.h1
            {...fade(0.1)}
            className="mt-6 text-[clamp(2.35rem,4.2vw,4.15rem)] font-semibold leading-[1.07] tracking-[-0.035em] text-white"
          >
            Software your users rely on, <span className="ax-grad">built to last.</span>
          </motion.h1>

          <motion.p {...fade(0.15)} className="mt-6 max-w-[510px] text-[15px] leading-[1.72] text-white/85 sm:text-[17px]">
            We design and build the product end to end: architecture, interface, backend and
            deployment. Every release is tested, documented and ready for your team to own.
          </motion.p>

          <motion.div {...fade(0.2)} className="mt-9">
            <ButtonGroup>
              <Btn to="/contact">Start a project</Btn>
              <Btn href="#approach" variant="ghost">See our approach</Btn>
            </ButtonGroup>
          </motion.div>

          <motion.div {...fade(0.28)} className="mt-10 flex items-center gap-3 border-t border-white/15 pt-6 text-xs tracking-[0.04em] text-white/85">
            <span className="size-2 rounded-full bg-[#ff5c7c]" aria-hidden="true" />
            <span className="font-medium text-white">10+ Years of Technology Experience</span>
          </motion.div>
        </div>

        <motion.div {...fade(0.2)} className="w-full">
          <div className="ax-panel rounded-[28px] p-3">
            <img
              src={asset("service-01-software.jpg")}
              alt="Software development team reviewing a product interface"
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
   WHAT WE BUILD
   ============================================================ */
function Capabilities() {
  return (
    <section className={SECTION_WRAP} aria-labelledby="scope-title">
      <SectionHeader
        label="What we build"
        title={<span id="scope-title">Six capabilities, one accountable team.</span>}
        aside="Most products need more than one of these. We scope the combination that fits your users and budget, then deliver it under one plan."
      />

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {CAPABILITIES.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={(i % 3) * 0.06}>
            <article className="ax-panel flex h-full flex-col rounded-[24px] p-8">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl border border-[#ff6b86]/35 bg-[#B51D39]/20">
                  <Icon className="size-5 text-[#ff8aa0]" strokeWidth={1.6} />
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#ff859d]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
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
   APPROACH
   ============================================================ */
function Approach() {
  return (
    <section id="approach" className={`${SECTION_WRAP} scroll-mt-24`} aria-labelledby="approach-title">
      <SectionHeader
        label="Our approach"
        title={<span id="approach-title">Five phases, from idea to handover.</span>}
        aside="Each phase ends with a review you can see and approve. Nothing moves forward on assumptions."
      />

      <ol className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
        {APPROACH.map((step, i) => (
          <li key={step.title}>
            <Reveal delay={i * 0.06}>
              <div className="relative h-3">
                <span className="absolute left-0 top-1/2 size-3 -translate-y-1/2 rounded-full bg-[#ff5c7c] shadow-[0_0_14px_3px_rgba(229,34,70,.45)]" />
                {i < APPROACH.length - 1 && (
                  <span className="absolute left-5 right-0 top-1/2 h-px -translate-y-1/2 bg-white/15" />
                )}
              </div>
              <p className="mt-6 font-mono text-xs font-medium text-white/80">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/80">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ============================================================
   FIT + HANDOVER
   ============================================================ */
function FitAndHandover() {
  return (
    <section className={SECTION_WRAP} aria-label="Fit and deliverables">
      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal className="ax-panel flex flex-col gap-10 rounded-[24px] p-8 sm:p-10">
          <div>
            <p className={EYEBROW}>Best for</p>
            <p className="mt-4 text-lg leading-8 text-white">
              Companies launching a new product or replacing one that no longer fits.
            </p>
          </div>
          <div className="border-t border-white/15 pt-10">
            <p className={EYEBROW}>Outcome</p>
            <p className="mt-4 text-lg leading-8 text-white">
              A production system your users rely on, with source code and docs handed over.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="rounded-[24px] border border-white/10 bg-black/35 p-8 sm:p-10 lg:col-span-2">
          <p className={EYEBROW}>What you receive</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {HANDOVER.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/35 px-5 py-4 text-[15px] leading-6 text-white/90"
              >
                <Check className="mt-0.5 size-4 shrink-0 text-[#ff8aa0]" strokeWidth={2.2} />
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
   PORTFOLIO + TESTIMONIALS (copied from the home page)
   ============================================================ */


/* ============================================================
   CLOSING CTA
   ============================================================ */
function ClosingCta() {
  return (
    <section className={`${WRAP} pb-28`}>
      <Reveal>
        <div className="relative overflow-hidden rounded-[36px] border border-[#ff6b86]/25 bg-[radial-gradient(circle_at_85%_18%,rgba(240,42,78,.28),rgba(130,14,38,.12)_45%,#070406_82%)] p-10 shadow-[0_18px_38px_-16px_rgba(229,34,70,.30),inset_0_1px_0_rgba(255,255,255,.22)] sm:p-16 lg:p-20">
          <p className="ax-label">Start here</p>
          <h2 className="mt-6 max-w-4xl text-[clamp(2.6rem,5.4vw,5.6rem)] font-semibold leading-[.95] tracking-[-0.06em] text-white">
            Have a product in mind? <span className="ax-grad">Let&apos;s scope it.</span>
          </h2>
          <div className="mt-10">
            <ButtonGroup>
              <Btn to="/contact">Talk to us about software</Btn>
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
export function SoftwareDevelopmentPage() {
  return (
    <main className="overflow-x-clip bg-[#050506] text-white">
      <style>{STYLES}</style>
      <Hero />
      <Metrics />
      <Capabilities />
      <Approach />
      <FitAndHandover />
      <ServicePortfolio
  eyebrow="Software development portfolio"
  title="Software projects we have delivered"
  description="These projects include software development work for government, hospitality and retail clients."
/>
      <ClosingCta />
    </main>
  )
}

export default SoftwareDevelopmentPage