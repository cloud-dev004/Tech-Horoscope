import { Outlet, Link, useLocation } from "react-router-dom";
import { Menu, X, Download } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Footer from "./Footer";
import CustomCursor from "./CustomCursor";
import { Github, Linkedin } from "./icons/SocialIcons";
import { personalInfo } from "../data/profile";

const navLinks = [
  { to: "/#projects", label: "Projects" },
  { to: "/#experience", label: "Experience" },
  { to: "/#skills", label: "Skills" },
  { to: "/#education", label: "Education" },
  { to: "/contact", label: "Contact" },
];

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 24);
          ticking = false;
        });
        ticking = true;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Handle hash scrolling and route navigation
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 50);
      setIsMenuOpen(false);
      return;
    }
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-[100dvh] flex flex-col overflow-x-hidden w-full relative z-10 bg-[#FFF3E0] text-[#111111]">
      <CustomCursor />
      {/* ── Animated Navbar ─────────────────────────────────────────────────── */}
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#FFF3E0]/90 backdrop-blur-xl border-b border-[#D72638]/15 shadow-[0_4px_24px_rgba(215,38,56,0.08)]"
            : "bg-[#FFF3E0]/80 backdrop-blur-md border-b border-[#111111]/[0.08]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo mark */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.05, ease: "easeOut" }}
            >
              <Link
                to="/"
                className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D72638] rounded-lg p-1 -ml-1"
                aria-label="Peratchi Manikandan Home"
              >
                <motion.span
                  whileHover={{ scale: 1.08, rotate: -4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="w-8 h-8 rounded-lg bg-[#D72638] flex items-center justify-center font-mono text-xs font-bold text-[#FFF3E0] shadow-sm"
                >
                  PM
                </motion.span>
                <span className="flex flex-col text-left">
                  <span className="font-bold text-sm tracking-tight text-[#111111] group-hover:text-[#D72638] transition-colors">
                    Peratchi Manikandan
                  </span>
                  <span className="font-mono text-[10px] text-[#555555] tracking-wider">
                    Full-Stack &amp; Cloud
                  </span>
                </span>
              </Link>
            </motion.div>

            {/* Desktop nav */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Main Navigation"
            >
              {navLinks.map((link, idx) => {
                const isHash = link.to.includes("#");
                const hashName = isHash ? link.to.split("#")[1] : "";
                const isActive = isHash
                  ? location.hash === `#${hashName}`
                  : location.pathname === link.to;

                return (
                  <motion.div
                    key={link.to}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0 }
                    }
                    animate={{ opacity: 1 }}
                    transition={{
                      duration: 0.25,
                      delay: 0.05 + idx * 0.03,
                      ease: "easeOut",
                    }}
                  >
                    <Link
                      to={link.to}
                      className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        isActive
                          ? "text-[#D72638] bg-[#D72638]/10 border border-[#D72638]/20"
                          : "text-[#333333] hover:text-[#D72638] hover:bg-[#D72638]/5"
                      }`}
                    >
                      <span>{link.label}</span>
                    </Link>
                  </motion.div>
                );
              })}

              <div
                className="h-4 w-[1px] bg-[#111111]/15 mx-1.5"
                aria-hidden="true"
              />

              {/* GitHub Link */}
              <motion.a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                initial={
                  prefersReducedMotion ? false : { opacity: 0 }
                }
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, delay: 0.2 }}
                className="p-1.5 rounded-lg text-[#333333] hover:text-[#D72638] hover:bg-black/5 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </motion.a>

              {/* LinkedIn Link */}
              <motion.a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                initial={
                  prefersReducedMotion ? false : { opacity: 0 }
                }
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, delay: 0.24 }}
                className="p-1.5 rounded-lg text-[#333333] hover:text-[#D72638] hover:bg-black/5 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </motion.a>

              <div
                className="h-4 w-[1px] bg-[#111111]/15 mx-1"
                aria-hidden="true"
              />

              {/* Download Resume Button */}
              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0 }
                }
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, delay: 0.28, ease: "easeOut" }}
              >
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold text-[#FFF3E0] bg-[#D72638] hover:bg-[#b81d2d] transition-colors shadow-sm"
                  aria-label="Download Resume PDF"
                >
                  <Download size={13} />
                  <span>Download Resume</span>
                </a>
              </motion.div>

              {/* Cinematic Mode Trigger */}
              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0 }
                }
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, delay: 0.32, ease: "easeOut" }}
              >
                <Link
                  to="/cinematic"
                  className="inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium text-[#111111] bg-black/5 border border-black/10 hover:border-[#D72638] hover:text-[#D72638] transition-colors"
                  title="View Cinematic Intro"
                >
                  Cinematic Intro
                </Link>
              </motion.div>
            </nav>

            {/* Mobile menu toggle */}
            <motion.div
              className="lg:hidden flex items-center gap-2"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 rounded-md text-[11px] font-mono font-bold text-[#FFF3E0] bg-[#D72638] inline-flex items-center gap-1"
              >
                <Download size={11} />
                <span>Resume</span>
              </a>

              <motion.button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                whileTap={{ scale: 0.92 }}
                className="p-2 text-[#111111] hover:text-[#D72638] rounded-lg border border-black/10 bg-white/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D72638] transition-colors"
                aria-label={
                  isMenuOpen ? "Close navigation menu" : "Open navigation menu"
                }
                aria-expanded={isMenuOpen}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isMenuOpen ? (
                    <motion.span
                      key="x"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <X size={20} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Menu size={20} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden bg-[#FFF3E0]/98 backdrop-blur-2xl border-b border-[#D72638]/20"
            >
              <div className="px-4 pt-3 pb-4 space-y-1">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.to}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -12 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: idx * 0.04,
                      duration: 0.2,
                      ease: "easeOut",
                    }}
                  >
                    <Link
                      to={link.to}
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#333333] hover:text-[#D72638] hover:bg-[#D72638]/5 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                <div className="pt-2 flex items-center gap-3 px-3">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-[#333333] hover:text-[#D72638] bg-black/5"
                    aria-label="GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-[#333333] hover:text-[#D72638] bg-black/5"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <Link
                    to="/cinematic"
                    onClick={() => setIsMenuOpen(false)}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-[#111111] bg-black/5 border border-black/10"
                  >
                    Cinematic Intro
                  </Link>
                </div>

                <div className="pt-2">
                  <a
                    href={personalInfo.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-xs font-mono font-bold text-[#FFF3E0] bg-[#D72638] shadow-sm"
                  >
                    <Download size={14} />
                    <span>Download Resume</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ── Main Content ────────────────────────────────────────────────────── */}
      <main className="flex-grow w-full pt-16">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
