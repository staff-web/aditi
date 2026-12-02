import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, X, Phone, Mail, MapPin } from "lucide-react";
import svgPaths from "../../imports/Div-2/svg-zw5ghilh9k";

export function FinalNavigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center relative z-50">
              <div className="h-[40px] w-[84px] sm:h-[57px] sm:w-[120px]">
                <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 120 57">
                  <g>
                    <path d={svgPaths.p37bc7b80} fill="#B51D39" />
                    <path d={svgPaths.pbb73880} fill="#B51D39" />
                    <path d={svgPaths.p1a427180} fill="#B51D39" />
                    <path d={svgPaths.p2ff60a00} fill="#B51D39" />
                    <path d={svgPaths.p33e1700} fill="#B51D39" />
                    <path d={svgPaths.p19633f00} fill="#B51D39" />
                    <path d={svgPaths.p366d6300} fill="#B51D39" />
                    <path d={svgPaths.p26d65410} fill="#B51D39" />
                    <path d={svgPaths.p319f3080} fill="#B51D39" />
                    <path d={svgPaths.p30c6e780} fill="#B51D39" />
                    <path d={svgPaths.p1b71fb80} fill="#B51D39" />
                    <path d={svgPaths.p214dbb00} fill="#B51D39" />
                    <path d={svgPaths.p610b300} fill="#B51D39" />
                  </g>
                </svg>
              </div>
            </Link>

            {/* Desktop Menu - Hidden on Mobile */}
            <div className="hidden xl:flex items-center gap-6 2xl:gap-9">
              <button className="flex items-center gap-2 text-black text-sm 2xl:text-base font-normal hover:text-red-600 transition-colors">
                What we do
                <ChevronDown className="w-3 h-3" />
              </button>
              <button className="flex items-center gap-2 text-black text-sm 2xl:text-base font-normal hover:text-red-600 transition-colors">
                Who we are
                <ChevronDown className="w-3 h-3" />
              </button>
              <Link to="/customers" className="text-black text-sm 2xl:text-base font-normal hover:text-red-600 transition-colors whitespace-nowrap">
                Customer & Partner
              </Link>
              <Link to="/insights" className="text-black text-sm 2xl:text-base font-normal hover:text-red-600 transition-colors whitespace-nowrap">
                Insight & Innovation
              </Link>
            </div>

            {/* Right Side Desktop */}
            <div className="hidden xl:flex items-center gap-4 2xl:gap-9">
              <Link to="/portfolio" className="text-black text-sm 2xl:text-base font-normal hover:text-red-600 transition-colors">
                Portfolio
              </Link>
              <Link to="/esg" className="text-black text-sm 2xl:text-base font-normal hover:text-red-600 transition-colors whitespace-nowrap">
                ESG & SDG
              </Link>

              <button className="flex items-center gap-2 text-black text-xs 2xl:text-sm hover:text-red-600 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                </svg>
                English
                <ChevronDown className="w-3 h-3" />
              </button>

              <Link
                to="/contact"
                className="px-3 py-2 2xl:px-4 2xl:py-2 bg-white border-2 border-red-600 text-red-600 rounded-xl font-medium text-sm 2xl:text-base hover:bg-red-600 hover:text-white transition-all"
              >
                Get In Touch
              </Link>

              {/* Hamburger Button */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative z-50"
                aria-label="Menu"
              >
                <div className="w-7 h-5 flex flex-col justify-between">
                  <motion.span
                    animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                    className={`w-full h-0.5 block transition-colors ${scrolled ? 'bg-black' : 'bg-white'}`}
                  />
                  <motion.span
                    animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                    className={`w-full h-0.5 block transition-colors ${scrolled ? 'bg-black' : 'bg-white'}`}
                  />
                  <motion.span
                    animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                    className={`w-full h-0.5 block transition-colors ${scrolled ? 'bg-black' : 'bg-white'}`}
                  />
                </div>
              </button>
            </div>

            {/* Mobile Hamburger - Visible on Mobile */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="xl:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors relative z-50"
              aria-label="Menu"
            >
              <div className="w-7 h-5 flex flex-col justify-between">
                <motion.span
                  animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                  className={`w-full h-0.5 block transition-colors ${scrolled || menuOpen ? 'bg-black' : 'bg-white'}`}
                />
                <motion.span
                  animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                  className={`w-full h-0.5 block transition-colors ${scrolled || menuOpen ? 'bg-black' : 'bg-white'}`}
                />
                <motion.span
                  animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                  className={`w-full h-0.5 block transition-colors ${scrolled || menuOpen ? 'bg-black' : 'bg-white'}`}
                />
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Dropdown Menu Panel */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/20 z-[60] backdrop-blur-sm"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-full md:w-[500px] bg-gradient-to-br from-red-600 via-red-700 to-red-800 z-[70] overflow-y-auto shadow-2xl"
            >
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-8 sm:mb-12">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-sm">A</span>
                    </div>
                    <span className="text-white font-bold text-base sm:text-lg">ADITI</span>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4">
                    <button className="flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-full text-white text-xs sm:text-sm">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                      </svg>
                      English
                    </button>
                    <button
                      onClick={() => setMenuOpen(false)}
                      className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/10 rounded-lg"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 mb-8 sm:mb-12">
                  <div>
                    <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-4">
                      What We Do
                    </h3>
                    <div className="space-y-3">
                      <MenuLink to="/software-development" label="Software Development" onClick={() => setMenuOpen(false)} />
                      <MenuLink to="/digital-transformation" label="Digital Transformation" onClick={() => setMenuOpen(false)} />
                      <MenuLink to="/cloud-solutions" label="Cloud Solutions" onClick={() => setMenuOpen(false)} />
                      <MenuLink to="/engineering-outsourcing" label="Engineer Outsourcing" onClick={() => setMenuOpen(false)} />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-4">
                      Who We Are
                    </h3>
                    <div className="space-y-3">
                      <MenuLink to="/about" label="About ADITI" onClick={() => setMenuOpen(false)} />
                      <MenuLink to="/awards" label="Award & Recognition" onClick={() => setMenuOpen(false)} />
                      <MenuLink to="/team" label="Our Team" onClick={() => setMenuOpen(false)} />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8 sm:mb-12">
                  <div>
                    <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-4">
                      Ecosystem
                    </h3>
                    <div className="space-y-3">
                      <MenuLink to="/customers" label="Customer & Partner" onClick={() => setMenuOpen(false)} />
                      <MenuLink to="/insights" label="Insight & Innovation" onClick={() => setMenuOpen(false)} />
                      <MenuLink to="/portfolio" label="Portfolio" onClick={() => setMenuOpen(false)} />
                      <MenuLink to="/esg" label="ESG & SDG" onClick={() => setMenuOpen(false)} />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-4">
                      Company
                    </h3>
                    <div className="space-y-3">
                      <MenuLink to="/newsroom" label="Newsroom" onClick={() => setMenuOpen(false)} />
                      <MenuLink to="/careers" label="Careers" onClick={() => setMenuOpen(false)} />
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/20 pt-6 sm:pt-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                    <div>
                      <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-4">
                        Contact Us
                      </h3>
                      <div className="space-y-3">
                        <a href="mailto:hello@aditiglobal.com" className="flex items-center gap-2 text-white text-sm">
                          <Mail className="w-4 h-4" />
                          hello@aditiglobal.com
                        </a>
                        <a href="tel:+628117355207" className="flex items-center gap-2 text-white text-sm">
                          <Phone className="w-4 h-4" />
                          (+62) 811 735 5207
                        </a>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-4">
                        Our Office
                      </h3>
                      <div className="text-white text-sm space-y-1">
                        <p>Jakarta, Indonesia</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 sm:mt-8 text-center text-white/60 text-xs">
                    © 2026 ADITI. All rights reserved
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function MenuLink({ to, label, onClick }: { to: string; label: string; onClick: () => void }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="block text-white text-sm hover:text-white/80 transition-colors"
    >
      {label}
    </Link>
  );
}
