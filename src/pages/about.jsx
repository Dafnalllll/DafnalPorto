import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Terminal } from "lucide-react";
import { aboutImages } from "../data/aboutImages";

export default function About({ t }) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (aboutImages.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % aboutImages.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const currentImage = aboutImages[activeImage];
  const showPreviousImage = () => {
    setActiveImage((current) => (current - 1 + aboutImages.length) % aboutImages.length);
  };
  const showNextImage = () => {
    setActiveImage((current) => (current + 1) % aboutImages.length);
  };

  return (
    <section id="about" className="min-h-screen flex flex-col justify-center relative px-6 py-24 max-w-6xl mx-auto w-full">
      <div className="space-y-12">
        <div className="section-heading__top">
          <span className="section-heading__eyebrow">
            <span className="section-heading__marker" aria-hidden="true" />
            // SEC.02 — {t.about.section}
          </span>
          <span className="section-heading__meta">{t.about.status}</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 font-mono">
            <h2 className="section-heading__title">{t.about.heading}</h2>
            <p className="section-heading__description">{t.about.bio}</p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl border" style={{ backgroundColor: "var(--surface-raised)", borderColor: "var(--primary-border)" }}>
                <p className="text-xs text-[var(--text-subtle)]">{t.about.spec}</p>
                <p className="text-sm font-bold mt-1" style={{ color: "var(--primary)" }}>{t.about.specVal}</p>
              </div>
              <div className="p-4 rounded-xl border" style={{ backgroundColor: "var(--surface-raised)", borderColor: "var(--primary-border)" }}>
                <p className="text-xs text-[var(--text-subtle)]">{t.about.philosophy}</p>
                <p className="text-sm font-bold mt-1" style={{ color: "var(--primary)" }}>{t.about.philosophyVal}</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 space-y-5">
            <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl border" style={{ borderColor: "var(--primary-border)", boxShadow: "0 0 30px var(--primary-bg)" }}>
              {currentImage ? (
                <AnimatePresence mode="sync">
                  <motion.img
                    key={currentImage.src}
                    src={currentImage.src}
                    alt={currentImage.alt}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: `${currentImage.positionX ?? 50}% ${currentImage.positionY ?? 50}%` }}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                  />
                </AnimatePresence>
              ) : (
                <div className="h-full w-full" style={{ backgroundColor: "var(--surface-main)" }} />
              )}
              <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(180deg, transparent 55%, var(--surface-main))" }} />
              {aboutImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPreviousImage}
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border p-2 opacity-0 transition hover:scale-110 group-hover:opacity-100 focus-visible:opacity-100"
                    style={{ backgroundColor: "var(--surface-main)", borderColor: "var(--primary-border)", color: "var(--primary)" }}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNextImage}
                    aria-label="Foto berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border p-2 opacity-0 transition hover:scale-110 group-hover:opacity-100 focus-visible:opacity-100"
                    style={{ backgroundColor: "var(--surface-main)", borderColor: "var(--primary-border)", color: "var(--primary)" }}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5" aria-label={`Foto ${activeImage + 1} dari ${aboutImages.length}`}>
                    {aboutImages.map((image, index) => (
                      <span key={image.src} className="h-1.5 rounded-full transition-all duration-500" style={{ width: index === activeImage ? "1.25rem" : "0.375rem", backgroundColor: index === activeImage ? "var(--primary)" : "var(--text-subtle)" }} />
                    ))}
                  </div>
                </>
              )}
            </div>
            <div className="p-6 md:p-8 rounded-2xl border font-mono relative overflow-hidden" style={{ backgroundColor: "var(--surface-main)", borderColor: "var(--primary-border)", boxShadow: "0 0 30px var(--primary-bg)" }}>
              <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "linear-gradient(var(--scanline-color) 50%, transparent 50%)", backgroundSize: "100% 4px" }} />
              <h3 className="text-lg font-bold tracking-widest uppercase mb-6 flex items-center gap-2" style={{ color: "var(--primary)" }}>
                <Terminal className="w-5 h-5" />
                <span>{t.about.sysLog}</span>
              </h3>
              <ul className="space-y-4 text-xs md:text-sm" style={{ color: "var(--text-muted)" }}>
                <li className="flex justify-between border-b pb-2" style={{ borderColor: "var(--border-neutral)" }}><span>{t.about.framework}:</span><span style={{ color: "var(--text-main)" }}>React 19 / Vite</span></li>
                <li className="flex justify-between border-b pb-2" style={{ borderColor: "var(--border-neutral)" }}><span>{t.about.styling}:</span><span style={{ color: "var(--text-main)" }}>Tailwind CSS / Vanilla CSS</span></li>
                <li className="flex justify-between border-b pb-2" style={{ borderColor: "var(--border-neutral)" }}><span>{t.about.animation}:</span><span style={{ color: "var(--text-main)" }}>GSAP / Framer Motion / Anime.js</span></li>
                <li className="flex justify-between"><span>{t.about.deployment}:</span><span style={{ color: "var(--text-main)" }}>Vercel Edge Network</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
