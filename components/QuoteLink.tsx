"use client";

/** Event the quote form listens for, so a link can pre-select a service before scrolling to it. */
export const QUOTE_SELECT_EVENT = "quote:select-service";

type Props = {
  service: string;
  className?: string;
  children: React.ReactNode;
};

/** Link to the hero quote form (#quote) that also pre-selects a service in it. */
export default function QuoteLink({ service, className, children }: Props) {
  return (
    <a
      href="#quote"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(QUOTE_SELECT_EVENT, { detail: service }))}
    >
      {children}
    </a>
  );
}
