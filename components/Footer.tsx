import { footer, site } from "@/lib/site";
import Logo from "./Logo";
import SocialIcon from "./SocialIcon";
import { ArrowRight, PhoneIcon } from "./icons";

/**
 * Site footer — structure, type and colours modelled on serhant.com's footer
 * (pill CTAs, big bold link column, small grey-headed columns, logo / © / social bar, small legal row);
 * content and links from the brickface.com footer.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="container">
        {/* sitemap */}
        <div className="footer__sitemap">
          <div className="footer__cta">
            <a href={site.quoteHref} className="fbtn fbtn--filled">
              Get My Free Quote <ArrowRight size={14} />
            </a>
            <a href={site.phoneHref} className="fbtn fbtn--outline">
              <PhoneIcon size={15} /> {site.phone}
            </a>
          </div>

          <nav className="footer__big" aria-label="Services">
            <ul>
              {footer.bigLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {footer.columns.map((col) => (
            <nav key={col.title} className="footer__col" aria-label={col.title}>
              <h3 className="footer__heading">{col.title}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="footer__col">
            <h3 className="footer__heading">Contact</h3>
            <ul className="footer__contact">
              <li>
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
              <li>{footer.hours}</li>
              <li>{site.address}</li>
              <li>
                {site.license}
                <br />
                {footer.licensed}
              </li>
            </ul>
          </div>
        </div>

        {/* logo · © · social */}
        <div className="footer__bar">
          <Logo tone="dark" />
          <p className="footer__copy">© {year} Garden State Brickface And Siding. All Rights Reserved.</p>
          <ul className="footer__social" aria-label="Follow us">
            {footer.social.map((s) => (
              <li key={s.kind}>
                <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}>
                  <SocialIcon kind={s.kind} size={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* small print + legal links */}
        <div className="footer__legal">
          <p className="footer__disclaimer">{footer.about}</p>
          <ul className="footer__legal-links">
            {footer.legal.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
