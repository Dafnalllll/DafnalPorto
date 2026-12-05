import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { animate, createTimeline, stagger } from "animejs";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Code2, User, Home, Orbit, Network } from "lucide-react";
import ThemeSwitcher from "./themeswitcher";
import LanguageSwitcher from "./languageswitcher";
import MobileMenu from "./mobilemenu";
import { translations } from "../data/translations";
import { organizationCopy } from "../data/organizationHistory";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");
  const [lang, setLang] = useState(
    () => localStorage.getItem("dafa_portfolio_lang") || "id",
  );
  const location = useLocation();
  const navigate = useNavigate();
  const navRef = useRef(null);

  useEffect(() => {
    function handleLangChange() {
      setLang(localStorage.getItem("dafa_portfolio_lang") || "id");
    }
    window.addEventListener("languagechange", handleLangChange);
    return () => window.removeEventListener("languagechange", handleLangChange);
  }, []);

  const t = translations[lang] || translations.id;

  const links = [
    { to: "#home", label: t.nav.home, icon: Home },
    { to: "#about", label: t.nav.about, icon: User },
    { to: "#skills", label: t.nav.skills, icon: Orbit },
    { to: "#organization", label: organizationCopy[lang]?.nav || organizationCopy.id.nav, icon: Network },
    { to: "#projects", label: t.nav.projects, icon: Code2 },
  ];

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);

      // Determine active section based on scroll position
      const sections = ["home", "about", "skills", "organization", "projects"];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveHash(`#${sectionId}`);
            break;
          }
        }
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== "/home" || !location.hash) return;
    const id = location.hash.slice(1);
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }, [location.pathname, location.hash]);

  // Anime.js Entrance Animation
  useEffect(() => {
    if (!navRef.current) return;

    try {
      const tl = createTimeline({
        defaults: {
          ease: "outExpo",
        },
      });

      tl.add(navRef.current, {
        translateY: [-20, 0],
        opacity: [0, 1],
        duration: 800,
      }).add(
        ".nav-item",
        {
          opacity: [0, 1],
          translateY: [-10, 0],
          duration: 500,
          delay: stagger(100),
        },
        "-=400",
      );
    } catch (e) {
      console.error("Anime.js animation error:", e);
    }
  }, []);

  if (location.pathname === "/") return null;

  const handleLinkHover = (e, isEnter) => {
    animate(e.currentTarget, {
      scale: isEnter ? 1.05 : 1,
      color: isEnter ? "var(--primary)" : "var(--text-muted)",
      duration: 300,
      ease: "outQuad",
    });
  };

  const handleNavClick = (e, to) => {
    if (to.startsWith("#")) {
      e.preventDefault();
      const id = to.substring(1);
      if (location.pathname !== "/home") {
        navigate(`/home${to}`);
        setActiveHash(to);
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        if (id === "home") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          el.scrollIntoView({ behavior: "smooth" });
        }
        window.history.pushState(null, "", to);
        setActiveHash(to);
      }
    }
  };

  return (
    <>
      <nav
        ref={navRef}
        data-site-navbar
        className="fixed top-4 inset-x-4 z-50 mx-auto max-w-5xl transition-all duration-500 rounded-xl border font-mono backdrop-blur-xl"
        style={{
          backgroundColor: "var(--surface-main)",
          borderColor: "var(--primary-border)",
          boxShadow: scrolled
            ? "0 0 25px var(--primary-bg)"
            : "0 0 15px rgba(0,0,0,0.2)",
        }}
      >
        <div className="navbar-particles" aria-hidden="true">
          {Array.from({ length: 8 }, (_, index) => (
            <span key={index} className="navbar-particle" />
          ))}
        </div>

        {/* Scanline effect */}
        <div
          className="absolute inset-0 pointer-events-none opacity-25 rounded-xl"
          style={{
            backgroundImage:
              "linear-gradient(var(--scanline-color) 50%, transparent 50%)",
            backgroundSize: "100% 3px",
          }}
        ></div>

        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between relative z-10">
          {/* Futuristic Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="group flex items-center gap-3 cursor-pointer"
            style={{ color: "var(--primary)" }}
          >
            <div className="relative  flex items-center justify-center transition-all duration-300">
              <img
                src="/dafnal.webp"
                alt="Dafnal Logo"
                className="w-16 h-16"
                style={{ filter: "drop-shadow(0 0 5px var(--primary))" }}
              />
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-2">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = activeHash === link.to;
              return (
                <a
                  key={link.to}
                  href={link.to}
                  onClick={(e) => handleNavClick(e, link.to)}
                  onMouseEnter={(e) => handleLinkHover(e, true)}
                  onMouseLeave={(e) => handleLinkHover(e, false)}
                  className="nav-item relative px-4 py-2 rounded-lg text-xs tracking-widest uppercase transition-all duration-300 flex items-center gap-2 border border-transparent"
                  style={
                    isActive
                      ? { color: "var(--primary)" }
                      : { color: "var(--text-muted)" }
                  }
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeIndicator"
                      className="absolute inset-0 z-0 rounded-lg border"
                      style={{
                        backgroundColor: "var(--primary-bg)",
                        borderColor: "var(--primary-border)",
                        boxShadow: "0 0 15px var(--primary-bg)",
                        pointerEvents: "none",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    ></motion.span>
                  )}
                  <Icon
                    className="relative z-10 w-3.5 h-3.5"
                    style={isActive ? { color: "var(--primary)" } : {}}
                  />
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </div>

          {/* Theme Switcher, Language Switcher & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <ThemeSwitcher />

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2.5 rounded-lg border transition-colors"
              style={{
                backgroundColor: "var(--surface-raised)",
                borderColor: "var(--primary-border)",
                color: "var(--primary)",
                boxShadow: "0 0 10px var(--primary-bg)",
              }}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? "close" : "open"}
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.16 }}
                  className="flex"
                >
                  {menuOpen ? (
                    <X className="w-5 h-5" />
                  ) : (
                    <Menu className="w-5 h-5" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </nav>
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
