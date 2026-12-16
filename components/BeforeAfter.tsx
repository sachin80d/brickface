"use client";

import Image from "next/image";
import { useState } from "react";

type Photo = { src: string; alt: string };

type Props = {
  before: Photo;
  after: Photo;
  width: number;
  height: number;
  sizes?: string;
  /** optional caption link shown along the bottom edge */
  caption?: { label: string; href: string };
};

/**
 * Before/after comparison: the "before" photo sits on top of the "after" photo and is clipped
 * at a vertical divider.
 *
 * Dragging is handled by a native <input type="range"> stretched invisibly over the whole photo,
 * so the browser itself handles mouse, touchpad, touch, pen and keyboard input. The visible line
 * and knob are purely decorative and follow its value.
 */
export default function BeforeAfter({ before, after, width, height, sizes, caption }: Props) {
  const [pos, setPos] = useState(50); // divider position, % from the left

  return (
    <div className="ba" style={{ "--p": pos / 100 } as React.CSSProperties}>
      {/* after = bottom layer, before = top layer clipped at the divider */}
      <Image src={after.src} alt={after.alt} width={width} height={height} sizes={sizes} className="ba__img" draggable={false} />
      <div className="ba__before">
        <Image src={before.src} alt={before.alt} width={width} height={height} sizes={sizes} className="ba__img" draggable={false} />
      </div>

      <span className="ba__tag ba__tag--before" aria-hidden>
        Before
      </span>
      <span className="ba__tag ba__tag--after" aria-hidden>
        After
      </span>

      {/* decorative divider line + knob */}
      <div className="ba__handle" aria-hidden>
        <span className="ba__knob">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>

      {/* the actual control */}
      <input
        type="range"
        className="ba__range"
        min={0}
        max={100}
        step={1}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Drag to compare before and after photos"
        aria-valuetext={`${Math.round(pos)}% before photo shown`}
      />

      {caption && (
        <a href={caption.href} className="ba__caption" target="_blank" rel="noreferrer">
          <span>Case study:</span> {caption.label} →
        </a>
      )}
    </div>
  );
}
