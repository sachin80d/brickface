import { sectionIntro, serviceGroups } from "@/lib/services";
import { ArrowRight, CheckCircleIcon, ClockIcon, TagIcon } from "./icons";
import StarRating from "./StarRating";
import BeforeAfter from "./BeforeAfter";
import QuoteLink from "./QuoteLink";

/** "A Full Range of Exterior Home Services": one row per service group — details on the left, before/after case-study slider on the right. */
export default function Services() {
  return (
    <section className="panel" id="services" aria-labelledby="services-title">
      <div className="container">
        <header className="services__intro">
          <p className="eyebrow">{sectionIntro.eyebrow}</p>
          <h2 className="h2 services__title" id="services-title">
            {sectionIntro.title}
          </h2>
          <p className="services__lead">{sectionIntro.lead}</p>
        </header>

        <div className="services__list">
          {serviceGroups.map((g) => (
            <article key={g.id} className="svc" aria-labelledby={`svc-${g.id}`}>
              <div className="svc__body">
                <h3 className="svc__title" id={`svc-${g.id}`}>
                  {g.title}
                </h3>

                <div className="svc__facts">
                  <span className="svc__rating">
                    <StarRating value={g.rating} size={14} tone="light" />
                    <span>
                      <strong>{g.rating}</strong> {g.reviewsLabel}
                    </span>
                  </span>
                  <dl className="svc__meta">
                    <div>
                      <dt>
                        <TagIcon size={13} /> Starts at
                      </dt>
                      <dd>{g.startsAt}</dd>
                    </div>
                    <div>
                      <dt>
                        <ClockIcon size={13} /> Duration
                      </dt>
                      <dd>{g.duration}</dd>
                    </div>
                  </dl>
                </div>

                <ul className="svc__details">
                  {g.details.map((d) => (
                    <li key={d.name}>
                      <CheckCircleIcon size={15} />
                      <span>
                        <strong>{d.name}</strong>
                        <span className="svc__detail-text">: {d.text}</span>
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="svc__desc">{g.description}</p>

                <div className="svc__actions">
                  <a href={g.href} className="svc__btn">
                    View Details <ArrowRight size={14} />
                  </a>
                  <QuoteLink service={g.quoteService} className="svc__btn svc__btn--quote">
                    Request a Quote Today
                  </QuoteLink>
                </div>
              </div>

              <div className="svc__media">
                <BeforeAfter
                  before={g.caseStudy.before}
                  after={g.caseStudy.after}
                  width={g.caseStudy.width}
                  height={g.caseStudy.height}
                  sizes="(min-width: 768px) 40vw, 100vw"
                  caption={{ label: g.caseStudy.name, href: g.caseStudy.href }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
