"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { allCaseStudiesHref, caseStudies, caseStudiesIntro } from "@/lib/caseStudies";
import { ArrowRight, PinIcon } from "./icons";

/**
 * Case studies carousel (modelled on invesstinpro.com's "Upcoming Projects"):
 * a horizontal row of tall cards. Hovering — or focusing/tapping — a card widens it to the right,
 * and the cards after it slide over smoothly to make room. Arrows scroll the row.
 */
export default function CaseStudies() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEnds = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateEnds();
    window.addEventListener("resize", updateEnds);
    return () => window.removeEventListener("resize", updateEnds);
  }, [updateEnds]);

  const scrollByCards = (dir: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.querySelector<HTMLElement>(".cs-card");
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * 2 * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <section className="cs" id="case-studies" aria-labelledby="cs-title">
      <div className="container">
        <header className="cs__head">
          <p className="eyebrow">{caseStudiesIntro.eyebrow}</p>
          <h2 className="h2 cs__title" id="cs-title">
            {caseStudiesIntro.title}
          </h2>
        </header>
      </div>

      <div className="cs__track" ref={trackRef} onScroll={updateEnds} role="list">
        {caseStudies.map((c) => (
          <article key={c.slug} className="cs-card" tabIndex={0} role="listitem" aria-label={c.name}>
            <Image src={c.image} alt={`${c.name} — after`} fill sizes="480px" className="cs-card__img" />
            <div className="cs-card__shade" aria-hidden />

            <div className="cs-card__body">
              <span className="cs-card__tag">{c.category}</span>
              <h3 className="cs-card__name">{c.name}</h3>
              <p className="cs-card__loc">
                <PinIcon size={12} /> {c.location}
              </p>

              {/* revealed when the card expands */}
              <div className="cs-card__more">
                <p className="cs-card__headline">{c.headline}</p>
                <p className="cs-card__desc">{c.challenge}</p>
                <ul className="cs-card__services">
                  {c.services.slice(0, 3).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <a href={c.href} className="cs-card__link" target="_blank" rel="noreferrer">
                  View Case Study <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="container cs__nav">
        <button
          type="button"
          className="cs__arrow"
          onClick={() => scrollByCards(-1)}
          disabled={atStart}
          aria-label="Previous case studies"
        >
          <ArrowRight size={18} />
        </button>
        <button
          type="button"
          className="cs__arrow cs__arrow--next"
          onClick={() => scrollByCards(1)}
          disabled={atEnd}
          aria-label="Next case studies"
        >
          <ArrowRight size={18} />
        </button>
        <a href={allCaseStudiesHref} className="cs__all" target="_blank" rel="noreferrer">
          View All Case Studies <ArrowRight size={14} />
        </a>
      </div>
    </section>
  );
}
