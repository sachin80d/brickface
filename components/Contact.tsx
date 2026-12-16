import Image from "next/image";
import { site } from "@/lib/site";
import { PhoneIcon } from "./icons";
import QuoteForm from "./QuoteForm";

/**
 * Contact / offer section — layout modelled on serhant.com's "Get in Touch"
 * (big title on the left over an oversized brand mark, form panel on the right).
 * Left-side copy and expert photo from brickface.com's "25% Off Welcome Offer" section;
 * right side is the same quote form as the hero.
 */
export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      {/* oversized, faint mascot seal behind the left column (our counterpart to serhant's giant "S") */}
      <span className="contact__mark" aria-hidden />

      <div className="container contact__inner">
        <div className="contact__left">
          <h2 className="contact__title" id="contact-title">
            <span className="contact__accent">25% Off</span>
            <br />
            Welcome Offer
          </h2>
          <p className="contact__sub">Spots are Limited — Get in Touch Today!</p>

          <a href={site.phoneHref} className="contact__phone">
            <span className="contact__phone-icon">
              <PhoneIcon size={20} />
            </span>
            <span>
              <small>Talk to an expert</small>
              {site.phone}
            </span>
          </a>
          <p className="contact__fin">— 0% Financing Available —</p>

          <div className="contact__expert">
            <Image src="/contact/expert.jpg" alt="Brickface expert" width={480} height={480} className="contact__expert-img" />
            <p className="contact__note">Speak with one of our experts today!</p>
          </div>
        </div>

        <div className="contact__right">
          {/* same form as the hero; a different anchor id so "#quote" links still go to the hero form */}
          <QuoteForm id="quote-contact" />
        </div>
      </div>
    </section>
  );
}
