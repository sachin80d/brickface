type Props = {
  /** e.g. 4.5 → four solid stars and a half star */
  value: number;
  /** total stars shown */
  max?: number;
  size?: number;
  /** "dark" (default) for use over the hero video, "light" on white/grey backgrounds */
  tone?: "dark" | "light";
};

const STAR = "m12 2.8 2.8 5.7 6.3.9-4.55 4.45 1.07 6.25L12 17.15 6.38 20.1l1.07-6.25L2.9 9.4l6.3-.9Z";

/**
 * Row of solid stars; a fraction is drawn as a partially filled star.
 * The partial fill is a width-clipped overlay (no SVG ids), so any number of
 * ratings can appear on one page without clashing.
 */
export default function StarRating({ value, max = 5, size = 18, tone = "dark" }: Props) {
  return (
    <span className={`stars stars--${tone}`} role="img" aria-label={`${value} out of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => {
        const fill = Math.max(0, Math.min(1, value - i)); // 0..1 for this star
        return (
          <span key={i} className="stars__star" style={{ width: size, height: size }}>
            <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
              <path d={STAR} className="stars__empty" />
            </svg>
            {fill > 0 && (
              <span className="stars__fill" style={{ width: `${fill * 100}%` }}>
                <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
                  <path d={STAR} className="stars__full" />
                </svg>
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
