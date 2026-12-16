import Image from "next/image";
import { site } from "@/lib/site";
import { ArrowRight } from "./icons";

// Ported from brickface.com's "Meet Our Skilled Professionals" section (copy, links and team photo as published there).
const BASE = "https://www.brickface.com";

export default function Team() {
  return (
    <section className="team" id="team" aria-labelledby="team-title">
      {/* full-width landscape team photo as the section background */}
      <Image
        src="/team/team.jpg"
        alt="Garden State Brickface and Siding team group portrait — skilled professionals with over 250 combined years of experience"
        fill
        sizes="100vw"
        className="team__bg"
      />
      <div className="team__shade" aria-hidden />

      <div className="container team__inner">
        <div className="team__intro">
          <p className="eyebrow team__eyebrow">Over 250 Combined Years of Experience</p>
          <h2 className="team__title" id="team-title">
            Meet Our Skilled Professionals
          </h2>
          <p className="team__license">{site.license.replace("#", "Number")}</p>
        </div>

        <div className="team__copy">
          <p>
            At Garden State Brickface and Siding, our commitment to excellence is embodied in the delivery of
            high-quality craftsmanship by our skilled professionals.
          </p>
          <p>
            With over <strong>seven decades of expertise</strong>, our seasoned team takes pride in every project,
            ensuring meticulous attention to detail and precision in every aspect.
          </p>
          <p>
            From <a href={`${BASE}/roofing`}>roofing</a>, <a href={`${BASE}/gutters`}>gutter</a>,{" "}
            <a href={`${BASE}/windows`}>window</a>, and <a href={`${BASE}/chimneys`}>chimney projects</a> to{" "}
            <a href={`${BASE}/resurfacing`}>resurfacing</a> and{" "}
            <a href={`${BASE}/vinyl-siding-installation`}>vinyl siding installations</a>, our skilled craftsmen bring a
            wealth of experience to elevate the aesthetic and integrity of your home.
          </p>
          <p>
            Trust us to transform your vision into reality, as we consistently adhere to the highest standards, leaving
            our customers and local communities with lasting satisfaction and a testament to our unwavering dedication
            to superior workmanship.
          </p>
          <a href={`${BASE}/about`} className="team__btn">
            More About Us <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
