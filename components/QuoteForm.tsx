"use client";

import { useEffect, useId, useState } from "react";
import { legal, serviceTypes } from "@/lib/site";
import { ArrowRight, CheckSquareIcon, ClockIcon } from "./icons";
import YearsSticker from "./YearsSticker";
import { QUOTE_SELECT_EVENT } from "./QuoteLink";

type FieldProps = {
  /** unique per form instance, so the form can appear more than once on a page */
  idPrefix: string;
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
};

/** Input with a floating label (label sits inside, slides up on focus / when filled). */
function Field({ idPrefix, name, label, type = "text", autoComplete }: FieldProps) {
  const id = `${idPrefix}-${name}`;
  return (
    <div className="ff">
      <input id={id} name={name} type={type} autoComplete={autoComplete} placeholder=" " required />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

/**
 * Quote card: same offer, fields and consent copy as the brickface.com hero form,
 * in a modern glass style.
 * TODO: wire to the lead endpoint / CRM. Submission is intentionally a no-op for now.
 */
type QuoteFormProps = {
  /** anchor id; the hero form is "quote" (target of every "#quote" link) */
  id?: string;
};

export default function QuoteForm({ id = "quote" }: QuoteFormProps) {
  const idPrefix = "q" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [service, setService] = useState<string>(serviceTypes[0]);

  // "Request a Quote Today" links elsewhere on the page pre-select a service here
  useEffect(() => {
    const onSelect = (e: Event) => {
      const s = (e as CustomEvent<string>).detail;
      if ((serviceTypes as readonly string[]).includes(s)) setService(s);
    };
    window.addEventListener(QUOTE_SELECT_EVENT, onSelect);
    return () => window.removeEventListener(QUOTE_SELECT_EVENT, onSelect);
  }, []);

  return (
    <form className="qf" id={id} onSubmit={(e) => e.preventDefault()}>
      <YearsSticker />

      <div className="qf__head">
        <h2 className="qf__title">
          <span className="qf__offer">25% Off</span> Welcome Offer
        </h2>
        <ul className="qf__perks">
          <li>
            <ClockIcon size={15} /> 24hr Response
          </li>
          <li>
            <CheckSquareIcon size={15} />
            <span>
              0% Financing<span className="qf-wide"> Available</span>
            </span>
          </li>
        </ul>
      </div>

      <fieldset className="qf__services">
        <legend>What can we help with?</legend>
        <div className="chips">
          {serviceTypes.map((s) => (
            <label key={s} className="chip">
              <input
                type="radio"
                name="service"
                value={s}
                checked={service === s}
                onChange={() => setService(s)}
                required
              />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="qf__fields">
        <Field idPrefix={idPrefix} name="address" label="Full address" autoComplete="street-address" />
        <Field idPrefix={idPrefix} name="name" label="Full name" autoComplete="name" />
        <div className="qf__row">
          <Field idPrefix={idPrefix} name="phone" label="Phone" type="tel" autoComplete="tel" />
          <Field idPrefix={idPrefix} name="email" label="Email" type="email" autoComplete="email" />
        </div>
      </div>

      <label className="switch">
        <input type="checkbox" name="financing" />
        <span className="switch__track" aria-hidden />
        <span className="switch__label">I&apos;m interested in 0% financing options</span>
      </label>

      <label className="qf__consent">
        <input type="checkbox" name="smsConsent" />
        <span>
          I agree to receive recurring automated text messages from Garden State Brickface and Siding regarding my
          project inquiry, appointment confirmations, service updates and promotional offers at the phone number
          provided. Consent is not a condition of purchase. Message and data rates may apply. Message frequency may
          vary. Reply HELP for help or STOP to cancel. View our{" "}
          <a href={legal.termsHref} target="_blank" rel="noreferrer">
            Terms of Use
          </a>{" "}
          and{" "}
          <a href={legal.privacyHref} target="_blank" rel="noreferrer">
            Privacy Policy
          </a>
          .
        </span>
      </label>

      <button type="submit" className="qf__btn">
        <span>
          Request Free Estimate<span className="qf-wide"> Now</span>
        </span>
        <span className="qf__btn-icon">
          <ArrowRight size={18} />
        </span>
      </button>
    </form>
  );
}
