import { Outlet, Link, useLocation } from "react-router-dom";
import { Menu, X, Download } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Footer from "./Footer";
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
  const menuContainerRef = useRef(null);

  const isHome = location.pathname === "/";

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on outside click or Escape key
  useEffect(() => {
    if (!isMenuOpen) return;

    const handlePointerDown = (e) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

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

  const showBarBackdrop = scrolled || !isHome;

  return (
    <div className="min-h-[100dvh] flex flex-col overflow-x-hidden w-full relative z-10 bg-[#FFF3E0] text-[#111111]">
      {/* ── Minimalist Navbar (PM Monogram + Collapsible Hamburger Menu) ──── */}
      <motion.header
        ref={menuContainerRef}
        initial={prefersReducedMotion ? false : { y: -48, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#FFF3E0]/92 backdrop-blur-xl border-b border-[#D72638]/15 shadow-[0_4px_24px_rgba(215,38,56,0.08)]"
            : showBarBackdrop
              ? "bg-[#FFF3E0]/85 backdrop-blur-md border-b border-[#111111]/[0.08]"
              : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">
          <div className="flex justify-between h-16 items-center">
            {/* Minimalist Slanted Two-Tone PM Monogram */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
            >
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D72638] rounded-lg px-1.5 py-1 -ml-1.5"
                aria-label="Peratchi Manikandan Home"
              >
                <span
                  className="inline-flex items-baseline -skew-x-[12deg] text-2xl sm:text-[1.7rem] leading-none tracking-tight select-none transition-transform duration-200 group-hover:scale-105"
                  style={{
                    fontFamily: "var(--font-hero)",
                    fontWeight: "normal",
                    fontSynthesis: "none",
                  }}
                >
                  <span className="text-[#D72638]">P</span>
                  <span className="text-[#111111] -ml-[0.03em]">M</span>
                </span>
              </Link>
            </motion.div>

            {/* Universal Hamburger Toggle Button (All Viewports) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="relative flex items-center"
            >
              <motion.button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                whileTap={prefersReducedMotion ? {} : { scale: 0.92 }}
                className={`p-2 rounded-xl transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D72638] ${
                  isMenuOpen
                    ? "bg-[#D72638] text-[#FFF3E0] shadow-sm"
                    : "text-[#111111] hover:text-[#D72638] hover:bg-[#111111]/5"
                }`}
                aria-label={
                  isMenuOpen ? "Close navigation menu" : "Open navigation menu"
                }
                aria-expanded={isMenuOpen}
                aria-controls="primary-navigation-drawer"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isMenuOpen ? (
                    <motion.span
                      key="x"
                      initial={
                        prefersReducedMotion
                          ? false
                          : { rotate: -90, opacity: 0 }
                      }
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { rotate: 90, opacity: 0 }
                      }
                      transition={{ duration: 0.18 }}
                      className="flex items-center justify-center"
                    >
                      <X size={22} strokeWidth={2} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={
                        prefersReducedMotion
                          ? false
                          : { rotate: 90, opacity: 0 }
                      }
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { rotate: -90, opacity: 0 }
                      }
                      transition={{ duration: 0.18 }}
                      className="flex items-center justify-center"
                    >
                      <Menu size={22} strokeWidth={2} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Collapsible Navigation Menu Panel (Desktop Popover + Mobile Sheet) */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              id="primary-navigation-drawer"
              aria-label="Main Navigation"
              key="nav-drawer"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: -10, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: -8, scale: 0.97 }
              }
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-[calc(100%+0.35rem)] right-4 sm:right-8 lg:right-14 w-[calc(100%-2rem)] sm:w-80 rounded-2xl bg-[#FFF3E0]/98 backdrop-blur-2xl border border-[#111111]/12 shadow-[0_20px_50px_rgba(17,17,17,0.14)] overflow-hidden"
            >
              <div className="p-4 space-y-1">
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
                        prefersReducedMotion ? false : { opacity: 0, x: -10 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: idx * 0.035,
                        duration: 0.18,
                        ease: "easeOut",
                      }}
                    >
                      <Link
                        to={link.to}
                        onClick={() => setIsMenuOpen(false)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                          isActive
                            ? "text-[#D72638] bg-[#D72638]/10 border border-[#D72638]/20"
                            : "text-[#222222] hover:text-[#D72638] hover:bg-[#D72638]/5"
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#D72638]"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}

                <div
                  className="my-2.5 border-t border-[#111111]/10"
                  aria-hidden="true"
                />

                {/* Social links + Cinematic Intro */}
                <div className="flex items-center justify-between gap-2 px-1 py-1">
                  <div className="flex items-center gap-2">
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl text-[#222222] hover:text-[#D72638] bg-black/5 hover:bg-[#D72638]/10 transition-colors"
                      aria-label="GitHub Profile"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl text-[#222222] hover:text-[#D72638] bg-black/5 hover:bg-[#D72638]/10 transition-colors"
                      aria-label="LinkedIn Profile"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>

                  <Link
                    to="/cinematic"
                    onClick={() => setIsMenuOpen(false)}
                    className="px-3 py-1.5 rounded-xl text-xs font-mono font-medium text-[#111111] bg-black/5 border border-black/10 hover:border-[#D72638] hover:text-[#D72638] transition-colors"
                  >
                    Cinematic Intro
                  </Link>
                </div>

                {/* Primary Resume CTA */}
                <div className="pt-2">
                  <a
                    href={personalInfo.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-mono font-bold text-[#FFF3E0] bg-[#D72638] hover:bg-[#b81d2d] transition-colors shadow-sm"
                    aria-label="Download Resume PDF"
                  >
                    <Download size={14} />
                    <span>Download Resume</span>
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ── Main Content (Home bleeds cleanly under transparent header) ───── */}
      <main className={`flex-grow w-full ${isHome ? "" : "pt-16"}`}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
