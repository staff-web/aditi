import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, X, Phone, Mail, MapPin } from "lucide-react";
import svgPaths from "../../imports/Div-1/svg-xkmnnxw9xr";

export function FigmaNavigation() {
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
        initial={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <div className="h-[57px] w-[120px]">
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

            {/* Desktop Menu Items */}
            <div className="hidden xl:flex items-center gap-9">
              <DropdownItem title="What we do" />
              <DropdownItem title="Who we are" />
              <NavItem to="/customers" label="Customer & Partner" />
              <NavItem to="/insights" label="Insight & Innovation" />
            </div>

            {/* Right Side */}
            <div className="hidden xl:flex items-center gap-9">
              <NavItem to="/portfolio" label="Portfolio" />
              <NavItem to="/esg" label="ESG & SDG" />

              {/* Language Selector */}
              <button className="flex items-center gap-2 px-2 py-2 hover:opacity-70 transition-opacity">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <span className="text-sm font-normal">English</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {/* Get In Touch Button */}
              <Link
                to="/contact"
                className="px-4 py-2 bg-white border-2 border-red-600 text-red-600 rounded-xl font-medium text-base hover:bg-red-600 hover:text-white transition-all duration-300"
              >
                Get In Touch
              </Link>

              {/* Hamburger Menu Button */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 hover:opacity-70 transition-opacity"
                aria-label="Menu"
              >
                <div className="w-8 h-6 flex flex-col justify-between">
                  <span className="w-full h-0.5 bg-black block"></span>
                  <span className="w-full h-0.5 bg-black block"></span>
                  <span className="w-full h-0.5 bg-black block"></span>
                </div>
              </button>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="xl:hidden p-2"
              aria-label="Menu"
            >
              <div className="w-8 h-6 flex flex-col justify-between">
                <span className="w-full h-0.5 bg-black block"></span>
                <span className="w-full h-0.5 bg-black block"></span>
                <span className="w-full h-0.5 bg-black block"></span>
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Dropdown Menu Panel */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/20 z-[60] backdrop-blur-sm"
            />

            {/* Dropdown Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-full md:w-[500px] bg-gradient-to-br from-red-600 via-red-700 to-red-800 z-[70] overflow-y-auto shadow-2xl"
            >
              <div className="p-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-12">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-sm">A</span>
                    </div>
                    <span className="text-white font-bold text-lg">ADITI</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-full text-white text-sm">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                      </svg>
                      English
                    </button>
                    <button
                      onClick={() => setMenuOpen(false)}
                      className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/10 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-12 mb-12">
                  {/* What We Do */}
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

                  {/* Who We Are */}
                  <div>
                    <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-4">
                      Who We Are
                    </h3>
                    <div className="space-y-3">
                      <MenuLink to="/about" label="About ADITI" onClick={() => setMenuOpen(false)} />
                      <MenuLink to="/awards" label="Award & Recognition" onClick={() => setMenuOpen(false)} />
                      <MenuLink to="/team" label="Our Team" onClick={() => setMenuOpen(false)} />
                    </div>

                    <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-4 mt-8">
                      ESG & SDG
                    </h3>
                    <div className="space-y-3">
                      <MenuLink to="/esg" label="ESG & SDG" onClick={() => setMenuOpen(false)} />
                    </div>
                  </div>
                </div>

                {/* Team Image Section */}
                <div className="mb-12">
                  <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-4">
                    Meet About Us
                  </h3>
                  <div className="relative rounded-2xl overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
                      alt="Team"
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-red-900/50 to-transparent"></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 mb-12">
                  {/* More Links */}
                  <div>
                    <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-4">
                      Ecosystem
                    </h3>
                    <div className="space-y-3">
                      <MenuLink to="/customers" label="Customer & Partner" onClick={() => setMenuOpen(false)} />
                      <MenuLink to="/insights" label="Insight & Innovation" onClick={() => setMenuOpen(false)} />
                      <MenuLink to="/portfolio" label="Portfolio" onClick={() => setMenuOpen(false)} />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-4">
                      ADITI
                    </h3>
                    <div className="space-y-3">
                      <MenuLink to="/newsroom" label="ADITI Academy" onClick={() => setMenuOpen(false)} />
                      <MenuLink to="/newsroom" label="Newsroom" onClick={() => setMenuOpen(false)} />
                    </div>
                  </div>
                </div>

                {/* Contact Section */}
                <div className="border-t border-white/20 pt-8">
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-4">
                        Contact Us
                      </h3>
                      <div className="space-y-3">
                        <a href="mailto:hello@aditiglobal.com" className="flex items-center gap-2 text-white text-sm hover:text-white/80 transition-colors">
                          <Mail className="w-4 h-4" />
                          hello@aditiglobal.com
                        </a>
                        <a href="tel:+628117355207" className="flex items-center gap-2 text-white text-sm hover:text-white/80 transition-colors">
                          <Phone className="w-4 h-4" />
                          (+62) 811 735 5207
                        </a>
                        <div className="flex items-start gap-2 text-white text-sm">
                          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <span>ADITI GLOBAL SOLUTION</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-4">
                        Our Offices
                      </h3>
                      <div className="text-white text-sm space-y-2">
                        <p>Jl. Otto Iskandardinata Ruko B1, No. 15-17, RT 001/RW 008</p>
                        <p>Kel. Pondok Bambu, Kec. Duren Sawit, Jakarta Timur, DKI Jakarta 13430</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 text-center text-white/60 text-xs">
                    © ADITI. All rights reserved
                  </div>

                  <div className="mt-6 flex justify-center gap-4">
                    <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                      <Phone className="w-5 h-5 text-white" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                      <Mail className="w-5 h-5 text-white" />
                    </a>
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

function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="text-black text-base font-normal hover:opacity-70 transition-opacity whitespace-nowrap"
    >
      {label}
    </Link>
  );
}

function DropdownItem({ title }: { title: string }) {
  return (
    <button className="flex items-center gap-2 text-black text-base font-normal hover:opacity-70 transition-opacity">
      {title}
      <ChevronDown className="w-4 h-4" />
    </button>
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
