import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, RotateCw, Terminal as TerminalIcon } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { organizationCards, organizationCopy } from "../data/organizationHistory";

export default function OrganizationHistory({ lang }) {
  const trackRef = useRef(null);
  const [flipped, setFlipped] = useState({});
  const [viewMode, setViewMode] = useState("cards");
  const reduceMotion = useReducedMotion();
  const copy = organizationCopy[lang] || organizationCopy.id;

  const move = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector(".org-card");
    track.scrollBy({ left: direction * ((card?.getBoundingClientRect().width || 320) + 24), behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section id="organization" className="organization-section" aria-label={copy.title}>
      <div className="organization-shell">
        <SectionHeading eyebrow={`SEC.04 // ${copy.eyebrow}`} title={copy.title} description={copy.description} />

        <div className="organization-controls">
          <p className="organization-hint">
            {viewMode === "cards" ? <RotateCw aria-hidden="true" /> : <TerminalIcon aria-hidden="true" />}
            {viewMode === "cards" ? <>{copy.flip} <span aria-hidden="true">//</span> {copy.swipe}</> : copy.title}
          </p>
          <div className="organization-control-actions">
            <div className={`organization-mode-toggle${viewMode === "terminal" ? " is-terminal" : ""}`} role="group" aria-label={copy.modeLabel}>
              <button type="button" className={viewMode === "cards" ? "is-active" : ""} aria-pressed={viewMode === "cards"} onClick={() => setViewMode("cards")}>{copy.cardsMode}</button>
              <button type="button" className={viewMode === "terminal" ? "is-active" : ""} aria-pressed={viewMode === "terminal"} onClick={() => setViewMode("terminal")}>{copy.terminalMode}</button>
            </div>
            {viewMode === "cards" && <div className="organization-arrows" aria-label={copy.title}>
              <button type="button" onClick={() => move(-1)} aria-label={copy.previous}><ArrowLeft aria-hidden="true" /></button>
              <button type="button" onClick={() => move(1)} aria-label={copy.next}><ArrowRight aria-hidden="true" /></button>
            </div>}
          </div>
        </div>

        {viewMode === "terminal" ? (
          <div className="organization-terminal" aria-label={copy.title}>
            <div className="organization-terminal__bar"><TerminalIcon aria-hidden="true" /><span>{copy.title.toUpperCase()}.LOG</span><span className="organization-terminal__status">{copy.terminalMode}</span></div>
            <div className="organization-terminal__entries">
              {organizationCards.map((card, index) => (
                <article className="organization-terminal__entry" key={card.name}>
                  <div className="organization-terminal__details">
                    <p className="organization-terminal__index">[{String(index + 1).padStart(2, "0")}] // {card.period}</p>
                    <h3>{card.name}</h3>
                    <dl>
                      <div><dt>{copy.role}</dt><dd>{card.role}</dd></div>
                      <div><dt>{copy.period}</dt><dd>{card.period}</dd></div>
                      <div><dt>{copy.contribution}</dt><dd>{card.contribution}</dd></div>
                      <div><dt>{copy.skills}</dt><dd><ul>{card.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></dd></div>
                    </dl>
                  </div>
                  <img className="organization-terminal__image" src={card.image} alt="" loading="lazy" />
                </article>
              ))}
            </div>
          </div>
        ) : (
        <motion.div
          ref={trackRef}
          className="organization-track"
          role="region"
          aria-label={copy.title}
          tabIndex={0}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduceMotion ? 0 : 0.45 }}
        >
          {organizationCards.map((card, index) => (
            <article className="org-card" key={card.name}>
              <button
                type="button"
                className={`org-card__flip${flipped[index] ? " is-flipped" : ""}`}
                aria-label={`${card.name}: ${flipped[index] ? copy.front : copy.flip}`}
                aria-pressed={Boolean(flipped[index])}
                onClick={() => setFlipped((current) => ({ ...current, [index]: !current[index] }))}
              >
                <span className="org-card__inner">
                  <span className="org-card__face org-card__front" style={{ "--org-image": `url("${card.image}")` }}>
                    <span className="org-card__topline"><span>ORG_LOG // 0{index + 1}</span><span>{copy.front}</span></span>
                    <span className="org-card__front-content">
                      <span className="org-card__period">{card.period}</span>
                      <span className="org-card__name">{card.name}</span>
                      <span className="org-card__role-label">{copy.role}</span>
                      <span className="org-card__role">{card.role}</span>
                    </span>
                    <span className="org-card__flip-hint"><RotateCw aria-hidden="true" /> {copy.flip}</span>
                  </span>
                  <span className="org-card__face org-card__back">
                    <span className="org-card__topline"><span>ORG_LOG // 0{index + 1}</span><span>{copy.back}</span></span>
                    <span className="org-card__back-content">
                      <span className="org-card__back-label">{copy.back}</span>
                      <span className="org-card__contribution">{card.contribution}</span>
                      <span className="org-card__back-label">{copy.skills}</span>
                      <span className="org-card__chips">{card.skills.map((skill) => <span key={skill}>{skill}</span>)}</span>
                    </span>
                  </span>
                </span>
              </button>
            </article>
          ))}
        </motion.div>
        )}
      </div>
    </section>
  );
}
