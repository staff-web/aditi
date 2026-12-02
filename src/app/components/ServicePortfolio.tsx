import { useState } from "react"
import { Link } from "react-router"
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react"
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Quote, User } from "lucide-react"

export type ServicePortfolioProject = {
  id: string
  number: string
  title: string
  tags: string[]
  image: string
}

const asset = (name: string) => `/assets/${name}`

// Static placeholder projects. Replace with service-filtered projects from the backend later.
const PORTFOLIO_PROJECTS: ServicePortfolioProject[] = [
  {
    id: "moeys-undp",
    number: "01",
    title: "System Mock UP 2025 Website Development",
    tags: ["UX/UI Design", "Website Development"],
    image: "36717.png",
  },
  {
    id: "grand-royal",
    number: "02",
    title: "Grand Royal Golf & Resorts Digital Platform",
    tags: ["UX/UI Design", "Responsive Web"],
    image: "portfolio-grand-royal.jpg",
  },
  {
    id: "moc-ip",
    number: "03",
    title: "Department of Intellectual Property Portal",
    tags: ["Government Portal", "Software System"],
    image: "portfolio-moc-ip.jpg",
  },
  {
    id: "stinl-misti",
    number: "04",
    title: "STINL National Laboratory Web System",
    tags: ["MISTI", "Web Platform"],
    image: "portfolio-stinl.jpg",
  },
  {
    id: "baby-outlet",
    number: "05",
    title: "Baby Outlet Mobile App & POS System",
    tags: ["Mobile App", "POS System"],
    image: "portfolio-baby-outlet.jpg",
  },
]

const TESTIMONIALS = [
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

export function ServicePortfolio({
  eyebrow,
  title,
  description,
  projects = PORTFOLIO_PROJECTS,
}: {
  eyebrow: string
  title: string
  description: string
  projects?: ServicePortfolioProject[]
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [activeQuote, setActiveQuote] = useState(0)
  const reduce = useReducedMotion()

  const list = projects.length > 0 ? projects : PORTFOLIO_PROJECTS
  const total = list.length
  const activeProject = list[activeIndex]
  const nextIdx1 = (activeIndex + 1) % total
  const nextIdx2 = (activeIndex + 2) % total
  const visibleSlots = [
    { project: list[activeIndex], idx: activeIndex, slot: 0 as const },
    { project: list[nextIdx1], idx: nextIdx1, slot: 1 as const },
    { project: list[nextIdx2], idx: nextIdx2, slot: 2 as const },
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
    <section className="mx-auto max-w-[1500px] px-6 py-28 sm:px-10 lg:px-16" aria-labelledby="service-portfolio-title">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] as const }}
        >
          <p className="ax-label">{eyebrow}</p>
          <h2
            id="service-portfolio-title"
            className="mt-5 text-[clamp(2.6rem,5vw,5rem)] font-semibold leading-[.94] tracking-[-.055em] text-white"
          >
            {title}
          </h2>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] as const }}
          className="flex flex-col gap-4 lg:items-end"
        >
          <p className="max-w-xl text-sm leading-7 text-white/85 sm:text-base lg:text-right">
            {description}
          </p>
          <Link
            to="/portfolio"
            className="group inline-flex h-[52px] w-fit items-center justify-center gap-3 rounded-xl border border-white/25 bg-white/[0.06] px-6 text-[15px] font-semibold tracking-[-0.01em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.16)] transition duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/[0.11]"
          >
            <span>All projects</span>
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>

      {/* Desktop Carousel: slow layout slide + grow/shrink, uncropped 16:9 images */}
      <div className="mt-12 hidden overflow-hidden lg:block">
        <LayoutGroup id={`service-portfolio-${eyebrow.toLowerCase().replace(/\s+/g, "-")}`}>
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
                      <div className="overflow-hidden rounded-[22px] border border-white/25 bg-[#070609] shadow-[0_20px_40px_-18px_rgba(0,0,0,.7),inset_0_1px_0_rgba(255,255,255,.18)]">
                        <div className="relative aspect-video w-full bg-[#060508]">
                          <img
                            src={asset(project.image)}
                            alt={project.title}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-4 border-t border-white/15 bg-white/[0.04] px-6 py-4">
                          <div className="min-w-0">
                            <p className="truncate text-lg font-semibold leading-snug text-white">
                              {project.title}
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {project.tags.slice(0, 2).map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full border border-white/35 px-3 py-0.5 text-[11px] font-medium text-white/90"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                          <Link
                            to="/portfolio"
                            aria-label={`View ${project.title} details`}
                            className="grid size-10 shrink-0 place-items-center rounded-full border border-white/60 text-white transition hover:scale-105 hover:bg-white hover:text-[#050506]"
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
                        className={`group block w-full overflow-hidden rounded-[20px] border bg-[#070609] text-left transition duration-300 hover:-translate-y-0.5 hover:border-white/50 ${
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

      {/* Mobile & Tablet Carousel */}
      <div className="mt-10 space-y-4 lg:hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeProject.id}
            initial={reduce ? false : { opacity: 0, scale: 0.96, x: direction > 0 ? 32 : -32 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.94, x: direction > 0 ? -32 : 32 }}
            transition={{ duration: reduce ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-[22px] border border-white/25 bg-[#070609]"
          >
            <div className="relative aspect-video w-full bg-[#060508]">
              <img
                src={asset(activeProject.image)}
                alt={activeProject.title}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-white/15 bg-white/[0.04] px-5 py-4">
              <div className="min-w-0">
                <p className="truncate text-base font-semibold text-white">{activeProject.title}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeProject.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="rounded-full border border-white/35 px-2.5 py-0.5 text-[11px] font-medium text-white/90">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                to="/portfolio"
                aria-label={`View ${activeProject.title} details`}
                className="grid size-10 shrink-0 place-items-center rounded-full border border-white/60 text-white"
              >
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {list.map((project, idx) => {
            if (idx === activeIndex) return null
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => jumpTo(idx)}
                aria-label={`Preview ${project.title}`}
                className="group relative aspect-video overflow-hidden rounded-xl border border-white/20 bg-[#060508] transition hover:border-white/50"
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

      {/* Centered Prev & Next Controls */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous project"
          className="inline-flex h-[52px] items-center gap-2.5 rounded-xl border border-white/25 bg-white/[0.06] px-6 text-[15px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,.16)] transition duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/[0.11]"
        >
          <ChevronLeft className="size-4" />
          <span>Prev</span>
        </button>

        <span className="inline-flex h-[52px] items-center rounded-xl border border-white/18 bg-white/[0.04] px-5 font-mono text-xs font-semibold tracking-[0.14em] text-white/90">
          {activeProject.number} / 0{total}
        </span>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next project"
          className="inline-flex h-[52px] items-center gap-2.5 rounded-xl border border-[#ff869e]/45 bg-[linear-gradient(180deg,#e0274a_0%,#b51d39_100%)] px-6 text-[15px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(218,28,66,.55),inset_0_1px_0_rgba(255,224,230,.32)] transition duration-200 hover:-translate-y-0.5 hover:border-[#ffacbc]/75 hover:bg-[linear-gradient(180deg,#ec2f53_0%,#c1203e_100%)]"
        >
          <span>Next</span>
          <ChevronRight className="size-4" />
        </button>
      </div>

      {/* Interactive Testimonials Row */}
      <div className="mt-12 flex flex-col gap-5 lg:flex-row lg:items-start">
        {TESTIMONIALS.map((item, i) => {
          const isSelected = i === activeQuote
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setActiveQuote(i)}
              className={`ax-panel flex flex-col justify-between rounded-2xl p-6 text-left transition-all duration-300 ${
                isSelected ? "border-white/45 lg:flex-[1.35]" : "hover:border-white/30 lg:flex-1"
              }`}
            >
              <div>
                <Quote className="size-4 text-white/75" />
                <p
                  className={`mt-4 text-sm leading-7 ${
                    isSelected ? "text-white/95" : "line-clamp-4 text-white/85"
                  }`}
                >
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3.5 border-t border-white/15 pt-5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/30 bg-white text-[#050506]">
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

export default ServicePortfolio
