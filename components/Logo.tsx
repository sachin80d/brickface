import Image from "next/image";

type Props = {
  /** "light" (default): white wordmark for dark backgrounds; "dark": navy wordmark for white backgrounds */
  tone?: "light" | "dark";
};

/** Brickface mascot + "Garden State / BRICKFACE / and SIDING" wordmark. */
export default function Logo({ tone = "light" }: Props) {
  return (
    <a href="/" className={`logo${tone === "dark" ? " logo--dark" : ""}`} aria-label="Garden State Brickface and Siding — home">
      <Image src="/brand/mascot.svg" alt="" width={44} height={61} className="logo__mark" />
      <span className="logo__word">
        <span className="logo__top">Garden State</span>
        <span className="logo__main">BRICKFACE</span>
        <span className="logo__bottom">
          <span>and</span> SIDING
        </span>
      </span>
    </a>
  );
}
