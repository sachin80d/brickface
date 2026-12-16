import Image from "next/image";
import { ArrowRight } from "./icons";

// Ported from brickface.com's financing section (copy, link and icon as published there; photo supplied for the new site).
const FINANCING_HREF = "https://www.brickface.com/financing";

export default function Financing() {
  return (
    <section className="fin" id="financing" aria-labelledby="financing-title">
      <div className="container fin__inner">
        <div className="fin__body">
          {/* icon drawn as a CSS mask so it can take the section's text colour */}
          <span className="fin__icon" aria-hidden />
          <p className="eyebrow fin__eyebrow">Maximize Your Cashflow</p>
          <h2 className="fin__title" id="financing-title">
            <span className="fin__accent">0%</span> Financing Available
          </h2>
          <p className="fin__text">
            If financing is needed we offer no money down and interest free financing for your project
          </p>
          <a href={FINANCING_HREF} className="fin__btn">
            Learn More <ArrowRight size={16} />
          </a>
        </div>

        <div className="fin__media">
          <Image
            src="/financing/financing.jpg"
            alt="Homeowners shaking hands with a financing advisor"
            width={1400}
            height={935}
            sizes="(min-width: 900px) 640px, 100vw"
            className="fin__img"
          />
        </div>
      </div>
    </section>
  );
}
