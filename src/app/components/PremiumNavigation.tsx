import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Globe2, Mail, MapPin, Phone, Send } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router";
import { ADITILogo } from "./ADITILogo";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import teamPhoto from "../../imports/LandingPage-2/32660629bd0f0116a11d9889ba05db131078502a.png";

const groups = [
  {
    label: "What We Do",
    matchPrefix: "/what-we-do",
    links: [
      ["Software Development", "/what-we-do/software-development"],
      ["Digital Transformation", "/what-we-do/digital-transformation"],
      ["Research & Development", "/what-we-do/research-and-development"],
      ["Engineers Outsourcing", "/what-we-do/engineers-outsourcing"],
    ],
  },
  {
    label: "Who We Are",
    matchPrefix: "/who-we-are",
    links: [
      ["About ADITI", "/who-we-are/about-aditi"],
      ["Award & Recognition", "/who-we-are/award-and-recognition"],
      ["Life at ADITI", "/who-we-are/life-at-aditi"],
      ["ESG & SDG", "/who-we-are/esg-sdg"],
    ],
  },
] as const;

const primaryLinks = [
  ["Customer & Partner", "/customer-partner"],
  ["Portfolio", "/portfolio"],
  ["Insight & Innovation", "/insight-innovation"],
  ["ESG & SDG", "/who-we-are/esg-sdg"],
] as const;

const overlayGroups = [
  ...groups,
  {
    label: "More About Us",
    links: [
      ["Customer & Partner", "/customer-partner"],
      ["Insight & Innovation", "/insight-innovation"],
      ["Portfolio", "/portfolio"],
    ],
  },
  {
    label: "Ecosystem",
    links: [
      ["ADITI", "/"],
      ["Products", "/products"],
      ["Perspectives & Innovation", "/perspectives-innovation"],
      ["Careers", "/careers"],
    ],
  },
] as const;

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-4 w-6">
      <span className={`absolute left-0 top-0 h-px w-6 bg-current transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
      <span className={`absolute left-0 top-[7px] h-px w-6 bg-current transition-all duration-200 ${open ? "scale-x-0 opacity-0" : ""}`} />
      <span className={`absolute bottom-0 left-0 h-px w-6 bg-current transition-transform duration-300 ${open ? "-translate-y-[8px] -rotate-45" : ""}`} />
    </span>
  );
}

export function PremiumNavigation() {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [language, setLanguage] = useState<"English" | "ខ្មែរ">("English");
  const [preview, setPreview] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    setActiveDropdown(null);
    setLangOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const close = () => {
    setOpen(false);
    setActiveDropdown(null);
    setLangOpen(false);
  };

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${open ? "bg-[#a91632]" : scrolled ? "border-b border-white/10 bg-[#060607]/88 backdrop-blur-2xl" : "bg-transparent"}`}>
        <div className="mx-auto flex h-20 max-w-[1500px] items-center px-6 sm:px-10 lg:px-16">
          <Link to="/" onClick={close} aria-label="ADITI home" className="shrink-0">
            <ADITILogo light={open} />
          </Link>

          <nav className="ml-10 hidden items-center gap-7 xl:flex" aria-label="Primary navigation">
            {groups.map((group) => {
              const isSectionActive = location.pathname.startsWith(group.matchPrefix);
              const isOpen = activeDropdown === group.label;
              return (
                <div
                  key={group.label}
                  className="group relative"
                  onMouseEnter={() => setActiveDropdown(group.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveDropdown(isOpen ? null : group.label)}
                    className={`flex items-center gap-1.5 py-7 text-sm font-medium transition-colors hover:text-[#ff9eb0] ${
                      isSectionActive ? "text-[#ff9eb0] font-semibold" : "text-white/95"
                    }`}
                  >
                    {group.label}
                    <ChevronDown className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : "group-hover:rotate-180"}`} />
                  </button>

                  <div
                    className={`absolute left-0 top-[64px] w-64 rounded-xl border border-white/15 bg-[#0c0c0f]/96 p-2 shadow-2xl backdrop-blur-2xl transition-all duration-200 ${
                      isOpen
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-2 opacity-0 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100"
                    }`}
                  >
                    {group.links.map(([label, path]) => (
                      <NavLink
                        key={path}
                        to={path}
                        onClick={close}
                        className={({ isActive }) =>
                          `block rounded-lg px-4 py-3 text-sm transition-colors ${
                            isActive
                              ? "bg-[#B51D39]/30 font-semibold text-[#ff9eb0]"
                              : "text-white/85 hover:bg-white/[.08] hover:text-white"
                          }`
                        }
                      >
                        {label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              );
            })}

            {primaryLinks.slice(0, 2).map(([label, path]) => (
              <NavLink
                key={path}
                to={path}
                onClick={close}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-[#ff9eb0] ${
                    isActive ? "font-semibold text-[#ff9eb0]" : "text-white/95"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            {primaryLinks.slice(2).map(([label, path]) => (
              <NavLink
                key={path}
                to={path}
                onClick={close}
                className={({ isActive }) =>
                  `hidden text-sm font-medium transition-colors hover:text-[#ff9eb0] 2xl:block ${
                    isActive ? "font-semibold text-[#ff9eb0]" : "text-white/95"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}

            <div className="relative hidden lg:block">
              <button
                type="button"
                aria-expanded={langOpen}
                aria-label="Select language"
                onClick={() => setLangOpen((prev) => !prev)}
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-white/90 transition-colors hover:bg-white/[.08]"
              >
                <Globe2 className="size-4" />
                {language}
                <ChevronDown className={`size-3.5 transition-transform ${langOpen ? "rotate-180" : ""}`} />
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-2 w-40 rounded-xl border border-white/15 bg-[#0c0c0f]/96 p-1.5 shadow-2xl">
                  {(["English", "ខ្មែរ"] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setLanguage(opt);
                        setLangOpen(false);
                      }}
                      className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                        language === opt ? "bg-[#B51D39]/30 font-semibold text-[#ff9eb0]" : "text-white/85 hover:bg-white/[.08] hover:text-white"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/contact"
              onClick={close}
              className="hidden rounded-xl border border-[#ff869e]/45 bg-[linear-gradient(180deg,#e0274a_0%,#b51d39_100%)] px-5 py-2.5 text-sm font-semibold tracking-[-0.01em] text-white shadow-[0_8px_20px_-6px_rgba(218,28,66,.52),inset_0_1px_0_rgba(255,224,230,.32)] transition duration-200 hover:-translate-y-0.5 hover:border-[#ffacbc]/75 sm:block"
            >
              Get In Touch
            </Link>

            <button
              type="button"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              onMouseEnter={() => setPreview(true)}
              onMouseLeave={() => setPreview(false)}
              onFocus={() => setPreview(true)}
              onBlur={() => setPreview(false)}
              className="grid size-11 place-items-center text-white"
            >
              <MenuIcon open={open} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {preview && !open && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: 6 }}
              exit={{ height: 0 }}
              className="absolute inset-x-0 top-full bg-[#b51d39]"
            />
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[70] grid overflow-y-auto bg-[#b51435] pt-20 lg:grid-cols-[52%_48%]"
          >
            <section className="relative hidden min-h-[calc(100svh-80px)] overflow-hidden bg-[#fbf8f8] lg:block">
              <div className="absolute left-[13%] top-1/2 h-[42vw] max-h-[590px] w-[42vw] max-w-[590px] -translate-y-1/2 rounded-full bg-[#d7244b]/20 blur-[80px]" />
              <div className="absolute left-[29%] top-[23%] h-[48%] w-[43%] -rotate-[5deg] bg-white shadow-[0_24px_80px_rgba(91,7,26,.12)]" />
              <div className="absolute left-[12%] top-[31%] h-[38%] w-[70%] rotate-[2deg] bg-white shadow-[0_24px_80px_rgba(91,7,26,.13)]" />
              <motion.div
                initial={{ opacity: 0, x: -40, rotate: -5 }}
                animate={{ opacity: 1, x: 0, rotate: -2 }}
                transition={{ delay: 0.28, duration: 0.7 }}
                className="absolute left-[11%] top-[35%] h-[36%] w-[73%] overflow-hidden bg-white p-2 shadow-[0_28px_70px_rgba(67,0,17,.22)]"
              >
                <ImageWithFallback src={teamPhoto} alt="ADITI business team" className="h-full w-full object-cover object-center" />
              </motion.div>
            </section>

            <section className="flex min-h-[calc(100svh-80px)] flex-col bg-gradient-to-br from-[#bd1839] via-[#b51435] to-[#990c29] px-6 pb-7 pt-6 text-white sm:px-10 lg:px-12 xl:px-16">
              <div className="grid flex-1 grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2">
                {overlayGroups.map((group, index) => (
                  <motion.div
                    key={group.label}
                    initial={{ opacity: 0, y: -18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.18 + index * 0.07 }}
                    className="border-t border-white/15 pt-4 sm:border-0 sm:pt-0"
                  >
                    <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">
                      {group.label}
                    </p>
                    <div className="space-y-2.5">
                      {group.links.map(([label, path]) => (
                        <Link
                          key={label}
                          to={path}
                          onClick={close}
                          className="group flex w-fit items-center text-[15px] font-semibold leading-6 text-white transition-transform hover:translate-x-1"
                        >
                          <span className="mr-0 h-px w-0 bg-white transition-all group-hover:mr-2 group-hover:w-4" />
                          {label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 grid gap-7 border-t border-white/15 pt-7 sm:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-sm font-semibold">Contact Us</h3>
                  <div className="space-y-2 text-xs leading-5 text-white/85">
                    <a className="flex items-center gap-2 hover:text-white" href="mailto:tech.consult@aditi.com.kh"><Mail className="size-3.5" /> tech.consult@aditi.com.kh</a>
                    <a className="flex items-center gap-2 hover:text-white" href="tel:+85511326231"><Phone className="size-3.5" /> (+855) 11-326-231</a>
                    <a className="flex items-center gap-2 hover:text-white" href="https://t.me/ADITI_CAMSOLUTION" target="_blank" rel="noreferrer"><Send className="size-3.5" /> @ADITI_CAMSOLUTION</a>
                  </div>
                </div>
                <Link to="/contact" onClick={close} className="group">
                  <h3 className="mb-3 text-sm font-semibold">Our Office</h3>
                  <p className="flex max-w-[260px] gap-2 text-xs leading-5 text-white/85 group-hover:text-white"><MapPin className="mt-0.5 size-3.5 shrink-0" /> Phnom Penh, Cambodia</p>
                </Link>
              </div>
              <p className="mt-7 text-[11px] text-white/70">© ADITI. All rights reserved.</p>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
