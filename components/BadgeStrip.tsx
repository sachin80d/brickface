import Image from "next/image";
import { badges } from "@/lib/site";

/** Awards & certifications strip: last element of the hero, straddling the edge of the next section. */
export default function BadgeStrip() {
  return (
    <div className="badges" aria-label="Awards and certifications">
      <p className="badges__label">
        Awarded &amp;
        <br />
        Certified
      </p>
      <ul className="badges__list">
        {badges.map((b) => (
          <li key={b.src}>
            <Image src={b.src} alt={b.alt} title={b.alt} width={b.w} height={b.h} className="badges__img" />
          </li>
        ))}
      </ul>
    </div>
  );
}
