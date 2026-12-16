import { whyIntro, whyItems, type WhyItem } from "@/lib/whyUs";
import { ArrowRight, AwardIcon, CheckCircleIcon, HandshakeIcon, ShieldCheckIcon, UsersIcon } from "./icons";

const icons: Record<WhyItem["icon"], React.ReactNode> = {
  legacy: <AwardIcon size={24} />,
  quality: <ShieldCheckIcon size={24} />,
  team: <UsersIcon size={24} />,
  accountability: <HandshakeIcon size={24} />,
};

/** "Why Choose Us" (copy from brickface.com): white cards over the hero poster with a vignette. */
export default function WhyUs() {
  return (
    <section className="why" id="why-us" aria-labelledby="why-title">
      {/* "The Original · Since 1953" mascot seal (from brickface.com), pinned to the top-right corner.
          Drawn as a CSS mask so it takes the exact brand orange. */}
      <span className="seal" role="img" aria-label="Garden State Brickface — The Original, since 1953 mascot seal" />
      <div className="container why__inner">
        <header className="why__head">
          <p className="eyebrow why__eyebrow">{whyIntro.eyebrow}</p>
          <h2 className="why__title" id="why-title">
            {whyIntro.titleLines[0]}
            <br />
            {whyIntro.titleLines[1]}
          </h2>
        </header>

        <div className="why__grid">
          {whyItems.map((item) => (
            <article key={item.title} className="why-card">
              <span className="why-card__icon" aria-hidden>
                {icons[item.icon]}
              </span>
              <h3 className="why-card__title">{item.title}</h3>
              <ul className="why-card__points">
                {item.points.map((pt) => (
                  <li key={pt.label}>
                    <CheckCircleIcon size={16} />
                    <span>
                      <strong>{pt.label}:</strong> {pt.text}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="why__cta">
          <a href="#quote" className="why__btn">
            Request a Quote Today! <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
