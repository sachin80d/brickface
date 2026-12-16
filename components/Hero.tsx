"use client";

import { heroServiceLinks, site } from "@/lib/site";
import { AwardIcon, PhoneIcon, ReviewIcon, ShieldCheckSolidIcon } from "./icons";
import QuoteForm from "./QuoteForm";
import BadgeStrip from "./BadgeStrip";
import StarRating from "./StarRating";

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <video
        className="hero__video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/media/hero/hero_poster.jpg"
      >
        <source src="/media/hero/hero.webm" type="video/webm" />
        <source src="/media/hero/hero.mp4" type="video/mp4" />
      </video>
      <div className="hero__shade" aria-hidden />

      <div className="hero__inner">
        <div className="hero__content">
          <ul className="hero__benefits">
            <li>
              <span className="benefit-icon">
                <ShieldCheckSolidIcon size={20} />
              </span>
              <span>
                <strong>50-Year</strong> Product Warranties
              </span>
            </li>
            <li>
              <span className="benefit-icon">
                <ShieldCheckSolidIcon size={20} />
              </span>
              <span>
                Fully <strong>Licensed, Insured &amp; Bonded</strong>
              </span>
            </li>
          </ul>

          <h1 className="hero__title">
            Roofing, Siding &amp;
            <br />
            Masonry Experts
          </h1>
          <p className="hero__sub">
            New Jersey&apos;s Most Trusted Exterior Contractor — Family-Owned{" "}
            <span className="hero__since">Since 1953</span>
          </p>

          <nav className="tabs" aria-label="Services">
            {heroServiceLinks.map((l) => (
              <a key={l.href} href={l.href} className="tabs__tab">
                {l.label}
              </a>
            ))}
          </nav>

          <ul className="hero__proof">
            <li>
              <StarRating value={4.5} size={21} /> 4.9 Google Rating
            </li>
            <li>
              <span className="proof-icon proof-icon--review"><ReviewIcon size={24} /></span> 260+ Five-Star Reviews
            </li>
            <li>
              <span className="proof-icon proof-icon--award"><AwardIcon size={24} /></span> 73 Years in Business
            </li>
          </ul>

          <a href={site.phoneHref} className="hero__phone">
            <span className="hero__phone-icon">
              <PhoneIcon size={20} />
            </span>{" "}
            Free Quote: {site.phone}
          </a>
        </div>

        <QuoteForm />
      </div>

      <BadgeStrip />
    </section>
  );
}
