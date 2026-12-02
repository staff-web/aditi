import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown, MapPin, Phone, Mail } from "lucide-react";
import Div from "../../imports/Div/Div";

export function ModernNavigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isLanding = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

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
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled || !isLanding
            ? "bg-white shadow-lg"
            : "bg-white/95 backdrop-blur-xl"
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group relative z-10">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-800 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl font-bold">A</span>
                </div>
              </motion.div>

              <div>
                <div className="text-black font-bold text-xl tracking-tight leading-none">
                  ADITI
                </div>
                <div className="text-red-600 text-xs tracking-[0.15em] font-medium mt-0.5">
                  BUSINESS SOLUTIONS
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <DropdownMenu title="What we do">
                <DropdownLink to="/software-development" label="Software Development" />
                <DropdownLink to="/digital-transformation" label="Digital Transformation" />
                <DropdownLink to="/cloud-solutions" label="Cloud Solutions" />
                <DropdownLink to="/engineering-outsourcing" label="Engineer Outsourcing" />
              </DropdownMenu>

              <DropdownMenu title="Who we are">
                <DropdownLink to="/about" label="About ADITI" />
                <DropdownLink to="/awards" label="Award & Recognition" />
                <DropdownLink to="/team" label="Our Team" />
              </DropdownMenu>

              <NavLink to="/customers" label="Customer & Partner" />
              <NavLink to="/insights" label="Insight & Innovation" />
              <NavLink to="/portfolio" label="Portfolio" />
              <NavLink to="/esg" label="ESG & SDG" />
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 rounded-lg transition-colors">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                  <text x="12" y="16" fontSize="12" textAnchor="middle" fill="currentColor">EN</text>
                </svg>
                <span className="text-sm font-medium">English</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              <Link
                to="/contact"
                className="px-6 py-3 bg-white border-2 border-red-600 text-red-600 font-semibold rounded-lg transition-all duration-300 hover:bg-red-600 hover:text-white"
              >
                Get In Touch
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-3 hover:bg-gray-100 rounded-lg transition-colors relative z-10"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <motion.span
                  animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                  className="w-full h-0.5 bg-black block transition-all"
                />
                <motion.span
                  animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="w-full h-0.5 bg-black block transition-all"
                />
                <motion.span
                  animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                  className="w-full h-0.5 bg-black block transition-all"
                />
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Fullscreen Dropdown Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-gradient-to-br from-red-600 via-red-700 to-red-900"
          >
            <div className="h-full overflow-y-auto">
              <div className="min-h-full pt-24 pb-12 px-8 lg:px-16">
                <div className="max-w-7xl mx-auto">
                  <div className="grid lg:grid-cols-3 gap-12">
                    {/* What We Do Section */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <h3 className="text-white text-sm font-bold mb-6 uppercase tracking-wider">
                        What We Do
                      </h3>
                      <div className="space-y-3">
                        <MenuLink to="/software-development" label="Software Development" />
                        <MenuLink to="/digital-transformation" label="Digital Transformation" />
                        <MenuLink to="/cloud-solutions" label="Cloud Solutions" />
                        <MenuLink to="/engineering-outsourcing" label="Engineer Outsourcing" />
                      </div>
                    </motion.div>

                    {/* Who We Are Section */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <h3 className="text-white text-sm font-bold mb-6 uppercase tracking-wider">
                        Who We Are
                      </h3>
                      <div className="space-y-3 mb-8">
                        <MenuLink to="/about" label="About ADITI" />
                        <MenuLink to="/awards" label="Award & Recognition" />
                        <MenuLink to="/team" label="Our Team" />
                      </div>

                      <h3 className="text-white text-sm font-bold mb-6 uppercase tracking-wider">
                        Ecosystem
                      </h3>
                      <div className="space-y-3">
                        <MenuLink to="/customers" label="Customer & Partner" />
                        <MenuLink to="/insights" label="Insight & Innovation" />
                        <MenuLink to="/portfolio" label="Portfolio" />
                      </div>
                    </motion.div>

                    {/* Contact Section */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h3 className="text-white text-sm font-bold mb-6 uppercase tracking-wider">
                        Contact Us
                      </h3>
                      <div className="space-y-4 mb-8">
                        <a
                          href="mailto:hello@aditiglobal.com"
                          className="flex items-start gap-3 text-white/90 hover:text-white transition-colors group"
                        >
                          <Mail className="w-5 h-5 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">hello@aditiglobal.com</span>
                        </a>
                        <a
                          href="tel:+628117355207"
                          className="flex items-start gap-3 text-white/90 hover:text-white transition-colors group"
                        >
                          <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">(+62) 811 735 5207</span>
                        </a>
                      </div>

                      <h3 className="text-white text-sm font-bold mb-6 uppercase tracking-wider">
                        Our Offices
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-start gap-3 text-white/90">
                          <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                          <div className="text-sm">
                            <p className="font-semibold text-white mb-1">Jakarta Office</p>
                            <p>Jl. Gatot Subroto Kav. 42-43, Jakarta 12710</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8">
                        <Link
                          to="/contact"
                          className="inline-block px-8 py-3 bg-white text-red-600 font-semibold rounded-lg hover:bg-gray-100 transition-all"
                        >
                          Get In Touch
                        </Link>
                      </div>
                    </motion.div>
                  </div>

                  {/* Bottom Links */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mt-16 pt-8 border-t border-white/20"
                  >
                    <div className="flex flex-wrap gap-6 text-sm">
                      <Link to="/esg" className="text-white/80 hover:text-white transition-colors">
                        ESG & SDG
                      </Link>
                      <Link to="/careers" className="text-white/80 hover:text-white transition-colors">
                        Careers
                      </Link>
                      <Link to="/newsroom" className="text-white/80 hover:text-white transition-colors">
                        Newsroom
                      </Link>
                    </div>
                    <p className="text-white/60 text-xs mt-6">
                      © 2026 ADITI. All rights reserved
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ to, label }: { to: string; label: string }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`font-medium transition-colors text-sm ${
        isActive ? "text-black" : "text-gray-600 hover:text-black"
      }`}
    >
      {label}
    </Link>
  );
}

function DropdownMenu({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="flex items-center gap-1 font-medium text-sm text-gray-600 hover:text-black transition-colors">
        {title}
        <ChevronDown className="w-4 h-4" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DropdownLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
    >
      {label}
    </Link>
  );
}

function MenuLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="block text-white/90 hover:text-white text-lg transition-colors hover:translate-x-2 transform duration-300"
    >
      {label}
    </Link>
  );
}
