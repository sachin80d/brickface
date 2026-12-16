"use client";

import { useId } from "react";

/** One span per letter; --i is the letter's place in the ripple (0 = first to zoom). */
function renderLetters(text: string, startIndex: number) {
  return [...text].map((ch, k) => (
    <span key={k} className="ripple" style={{ "--i": startIndex + k } as React.CSSProperties}>
      {ch}
    </span>
  ));
}

/** Round "73 Years in Business" sticker, pinned to the quote form's top-right corner. */
export default function YearsSticker() {
  // unique SVG ids per sticker (the quote form, and so the sticker, appears more than once)
  const uid = "st" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const bgId = `${uid}-bg`;
  const ringId = `${uid}-ring`;

  return (
    <div className="sticker" role="img" aria-label="73 years in business, since 1953">
      <svg viewBox="0 0 120 120" aria-hidden>
        <defs>
          <radialGradient id={bgId} cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#0a3d6e" />
            <stop offset="100%" stopColor="#01274a" />
          </radialGradient>
          {/* circle path the ring text runs along (radius 46, starting at the top) */}
          <path id={ringId} d="M60,14 a46,46 0 1,1 -0.01,0" />
        </defs>

        <circle cx="60" cy="60" r="58" fill={`url(#${bgId})`} />
        <circle cx="60" cy="60" r="37" fill="none" stroke="#e4bf8f" strokeWidth="1" strokeDasharray="2 3" />

        {/* slowly rotating ring text */}
        <g className="sticker__ring">
          <text className="sticker__ring-text">
            <textPath href={`#${ringId}`} textLength="285" lengthAdjust="spacing">
              IN BUSINESS • SINCE 1953 • IN BUSINESS • SINCE 1953 •
            </textPath>
          </text>
        </g>

      </svg>

      {/* "73 YEARS" as HTML letters (SVG text can't scale per letter) so a zoom can ripple through them */}
      <div className="sticker__center" aria-hidden>
        <span className="sticker__num">
          {renderLetters("73", 0)}
        </span>
        <span className="sticker__years">
          {renderLetters("YEARS", 2)}
        </span>
      </div>
    </div>
  );
}
