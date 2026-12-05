import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { applyLanguage } from "../utils/language";

const languages = [
  { id: "id", label: "ID // INDONESIA", flag: "id" },
  { id: "en", label: "EN // ENGLISH", flag: "gb" },
  { id: "nl", label: "NL // NEDERLANDS", flag: "nl" },
  { id: "de", label: "DE // DEUTSCH", flag: "de" },
  { id: "ja", label: "JA // 日本語", flag: "jp" },
  { id: "ko", label: "KO // 한국어", flag: "kr" },
];

function CountryFlag({ country }) {
  const flagContent = {
    id: (
      <>
        <path fill="#dc2626" d="M0 0h24v7H0z" />
        <path fill="#fff" d="M0 7h24v7H0z" />
      </>
    ),
    gb: (
      <>
        <path fill="#1d4ed8" d="M0 0h24v14H0z" />
        <path
          d="M0 0 24 14M24 0 0 14"
          stroke="#fff"
          strokeWidth="3"
        />
        <path
          d="M0 0 24 14M24 0 0 14"
          stroke="#dc2626"
          strokeWidth="1.2"
        />
        <path fill="#fff" d="M9 0h6v14H9zM0 4h24v6H0z" />
        <path fill="#dc2626" d="M10.2 0h3.6v14h-3.6zM0 5.2h24v3.6H0z" />
      </>
    ),
    nl: (
      <>
        <path fill="#dc2626" d="M0 0h24v4.67H0z" />
        <path fill="#fff" d="M0 4.67h24v4.66H0z" />
        <path fill="#1d4ed8" d="M0 9.33h24V14H0z" />
      </>
    ),
    jp: (
      <>
        <path fill="#fff" d="M0 0h24v14H0z" />
        <circle cx="12" cy="7" r="4" fill="#dc2626" />
      </>
    ),
    kr: (
      <>
        <path fill="#fff" d="M0 0h24v14H0z" />
        <path fill="#cd2e3a" d="M12 3a4 4 0 0 1 0 8 2 2 0 0 0 0-4 2 2 0 0 1 0-4" />
        <path fill="#0047a0" d="M12 11a4 4 0 0 1 0-8 2 2 0 0 0 0 4 2 2 0 0 1 0 4" />
        <path stroke="#111" strokeWidth="1.25" d="M3 2h5M3 4h5M16 10h5M16 12h5M3 10h2m1 0h2M3 12h2m1 0h2M16 2h2m1 0h2M16 4h2m1 0h2" />
      </>
    ),
    kp: (
      <>
        <path fill="#024fa2" d="M0 0h24v2H0zM0 12h24v2H0z" />
        <path fill="#fff" d="M0 2h24v1H0zM0 11h24v1H0z" />
        <path fill="#ed1c27" d="M0 3h24v8H0z" />
        <circle cx="6.5" cy="7" r="2.35" fill="#fff" />
        <path fill="#ed1c27" d="m6.5 4.95.48 1.42h1.5L7.27 7.25l.46 1.45-1.23-.9-1.23.9.46-1.45-1.21-.88h1.5z" />
      </>
    ),
    de: (
      <>
        <path fill="#111" d="M0 0h24v4.67H0z" />
        <path fill="#dc2626" d="M0 4.67h24v4.66H0z" />
        <path fill="#facc15" d="M0 9.33h24V14H0z" />
      </>
    ),
  }[country];

  return (
    <svg
      aria-hidden="true"
      className="h-3.5 w-5 shrink-0 overflow-hidden rounded-[2px] object-cover"
      viewBox="0 0 24 14"
      xmlns="http://www.w3.org/2000/svg"
    >
      {flagContent}
    </svg>
  );
}

export default function LanguageSwitcher() {
  const [langOpen, setLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(() => {
    return localStorage.getItem("dafa_portfolio_lang") || "id";
  });
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeLangObj = languages.find((l) => l.id === currentLang) || languages[0];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setLangOpen(!langOpen)}
        className="p-2.5 rounded-lg border transition-all duration-300 flex items-center gap-2 hover:scale-105"
        style={{
          backgroundColor: "var(--surface-main)",
          borderColor: "var(--primary-border)",
          boxShadow: "0 0 10px var(--primary-bg)",
          color: "var(--primary)",
        }}
        aria-label="Switch language"
        title="Change Language"
      >
        <CountryFlag country={activeLangObj.flag} />
        <span className="text-[10px] tracking-wider uppercase font-mono hidden sm:inline">
          {currentLang}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {langOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="absolute right-0 mt-2 w-52 rounded-xl border backdrop-blur-2xl p-2 shadow-2xl z-50 space-y-1 font-mono origin-top-right"
            style={{
              backgroundColor: "var(--surface-main)",
              borderColor: "var(--primary-border)",
              boxShadow: "0 0 25px var(--primary-bg)",
            }}
          >
            <div
              className="px-3 py-1.5 text-[10px] font-semibold tracking-wider border-b"
              style={{
                color: "var(--text-muted)",
                borderColor: "var(--border-neutral)",
              }}
            >
              SELECT_LANGUAGE
            </div>
            {languages.map((l, index) => (
              <motion.button
                key={l.id}
                onClick={() => {
                  if (l.id !== currentLang) applyLanguage(l.id);
                  setCurrentLang(l.id);
                  setLangOpen(false);
                }}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.16, delay: index * 0.025 }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs tracking-wider transition-colors duration-200 ${
                  currentLang === l.id ? "font-bold" : ""
                }`}
                style={{
                  backgroundColor:
                    currentLang === l.id
                      ? "var(--surface-raised)"
                      : "transparent",
                  color:
                    currentLang === l.id
                      ? "var(--text-main)"
                      : "var(--text-muted)",
                }}
              >
                <span className="flex items-center gap-2.5">
                  <CountryFlag country={l.flag} />
                  {l.label}
                </span>
                {currentLang === l.id && (
                  <span
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{ backgroundColor: "var(--primary)" }}
                  ></span>
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
