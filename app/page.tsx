"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { services } from "@/data/content";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function HomePage() {
  const [warmth, setWarmth] = useState(52);
  const contentRef = useScrollReveal<HTMLElement>();

  return <main>
    <section className="home-hero">
      <div className="hero-copy"><p className="eyebrow">Lens &amp; Light Studio</p><div className="open-badge">Open-now status coming soon</div><h1>Capturing moments. Creating <span>legacies.</span></h1><p>Photography studio on Ihama Road, Benin City. Portraits, studio, outdoor and event shoots.</p><Link className="book-button" href="/booking">Book a shoot</Link></div>
      <div className="light-slider" style={{ "--warmth": `${warmth}%` } as CSSProperties}><div className="hero-image-slot" role="img" aria-label="Hero image placeholder">Hero image placeholder</div><label htmlFor="light">See the edit, drag the light</label><input id="light" type="range" min="0" max="100" value={warmth} onChange={(e) => setWarmth(Number(e.target.value))} /></div>
    </section>
    <section className="home-section" data-reveal="hidden" ref={contentRef}><p className="eyebrow">The studio</p><h2>Find your <span>frame.</span></h2><div className="service-grid">{services.map((service) => <Link href="/services" key={service}>{service}</Link>)}</div><p className="eyebrow">Selected work</p><div className="portfolio-grid">{["Portrait study", "Outdoor light", "Event story"].map((item) => <Link className="portfolio-card" href="/portfolio" key={item}>{item}</Link>)}</div><p className="eyebrow">How it works</p><ol className="steps">{["Choose your shoot", "Send your enquiry", "Efosa contacts you"].map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ol><div className="closing-cta"><h2>Your story deserves <span>light.</span></h2><p>Tell Efosa what you have in mind. Efosa will contact you to agree your date and quote.</p><Link className="book-button" href="/booking">Book a shoot</Link></div></section>
  </main>;
}
