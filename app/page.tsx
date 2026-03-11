"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/* ─── Image Paths (local public folder) ─── */
const LOGO = "/skylinegv.webp";

const MARBLE_IMAGES = [
  "/marble1.webp",
  "/marble2.webp",
  "/marble3.webp",
  "/marble4.webp",
];

/* ─── Marble Data ─── */
const marbles = [
  {
    num: "01",
    name: "Beige Katni",
    desc: "Understated Sophistication. Neutral elegance for countertops and flooring. Creates refined spaces where every detail counts without overwhelming the design.",
    img: MARBLE_IMAGES[0],
  },
  {
    num: "02",
    name: "Pink Katni",
    desc: "Whispers of Soft Romance. Delicate charm transforms spaces into enchanting havens. Perfect for creating intimate, welcoming atmospheres in residential projects.",
    img: MARBLE_IMAGES[1],
  },
  {
    num: "03",
    name: "Brown Katni",
    desc: "Warmth in Every Vein. Earthy tones create cozy, inviting atmospheres perfect for living rooms and bedrooms. Brings natural comfort indoors with rich, organic patterns.",
    img: MARBLE_IMAGES[2],
  },
  {
    num: "04",
    name: "Katni Wonder",
    desc: "Timeless Beauty Unveiled. Intricate patterns and dramatic veining create statement pieces. Ideal for feature walls and accent installations where artistry takes center stage.",
    img: MARBLE_IMAGES[3],
  },
];

/* ─── USP Data ─── */
const usps = [
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="#c9a961" strokeWidth="2" />
        <path
          d="M24 10L28 18H36L30 24L32 32L24 28L16 32L18 24L12 18H20L24 10Z"
          fill="#c9a961"
        />
      </svg>
    ),
    title: "Mine Ownership",
    desc: "We own and operate our quarries in the Katni region, ensuring direct access to the finest marble blocks with complete quality control from extraction.",
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="#c9a961" strokeWidth="2" />
        <rect x="14" y="20" width="20" height="14" rx="2" stroke="#c9a961" strokeWidth="2" />
        <path d="M18 20V16C18 13.7909 19.7909 12 22 12H26C28.2091 12 30 13.7909 30 16V20" stroke="#c9a961" strokeWidth="2" />
        <circle cx="24" cy="27" r="3" fill="#c9a961" />
      </svg>
    ),
    title: "In-House Production",
    desc: "Our state-of-the-art processing facility handles cutting, polishing, and finishing in-house, maintaining premium quality standards at every stage.",
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="#c9a961" strokeWidth="2" />
        <path
          d="M12 30L24 14L36 30"
          stroke="#c9a961"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M18 30L24 20L30 30"
          stroke="#c9a961"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <line x1="24" y1="30" x2="24" y2="36" stroke="#c9a961" strokeWidth="2" />
        <line x1="18" y1="36" x2="30" y2="36" stroke="#c9a961" strokeWidth="2" />
      </svg>
    ),
    title: "Direct Export",
    desc: "We ship premium Katni marble worldwide, eliminating middlemen to offer unbeatable pricing while ensuring timely delivery to your project site.",
  },
];

/* ─── Scroll Reveal Hook ─── */
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    document
      .querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

/* ═══════════════════════════════════════════
   MAIN PAGE COMPONENT
   ═══════════════════════════════════════════ */
export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useScrollReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ──────── NAVBAR ──────── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass shadow-lg nav-scrolled py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative h-12 w-40 transition-transform duration-300 group-hover:scale-105">
              <Image
                src={LOGO}
                alt="Skyline Global Ventures"
                fill
                className="object-contain"
                priority
              />
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-8 md:flex">
            <a href="#" className="nav-link">
              Home
            </a>
            <a href="#about" className="nav-link">
              About Us
            </a>
            <a href="#marbles" className="nav-link">
              Our Marbles
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-4">

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`rounded-lg p-2 md:hidden transition-colors ${
                scrolled ? "text-charcoal" : "text-white"
              }`}
              aria-label="Toggle menu"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                {mobileMenuOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M3 12h18M3 6h18M3 18h18" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="glass mt-2 mx-4 rounded-2xl p-6 shadow-2xl md:hidden animate-fade-in-down">
            <div className="flex flex-col gap-4">
              <a
                href="#"
                className="text-charcoal font-medium py-2 hover:text-gold transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </a>
              <a
                href="#about"
                className="text-charcoal font-medium py-2 hover:text-gold transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </a>
              <a
                href="#marbles"
                className="text-charcoal font-medium py-2 hover:text-gold transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Our Marbles
              </a>
              <a
                href="#contact"
                className="text-charcoal font-medium py-2 hover:text-gold transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* ──────── HERO SECTION ──────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/hero-bg.png"
            alt="Marble Gallery"
            fill
            className="object-cover"
            priority
            quality={90}
          />
          <div className="hero-overlay absolute inset-0" />
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full border border-gold/20 animate-float" />
        <div
          className="absolute bottom-20 right-10 w-24 h-24 rounded-full border border-gold/20"
          style={{ animation: "float 4s ease-in-out infinite 1s" }}
        />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div
            className="inline-block mb-6 px-6 py-2 rounded-full border border-gold/40 text-gold-light text-sm tracking-widest uppercase"
            style={{ animation: "fadeInDown 0.8s ease-out 0.2s both" }}
          >
            Premium Katni Marble
          </div>
          <h1
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
            style={{ animation: "heroTextReveal 1s ease-out 0.4s both" }}
          >
            Adventure awaits at the{" "}
            <span className="gradient-text">Marble Gallery</span>
          </h1>
          <p
            className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ animation: "fadeInUp 0.8s ease-out 0.7s both" }}
          >
            Discover an extensive collection of premium marble, from classic to
            contemporary styles, curated to inspire your design vision.
          </p>
          <div style={{ animation: "fadeInUp 0.8s ease-out 0.9s both" }}>
            <a href="#marbles" className="cta-btn">
              Explore Collection
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-5 h-8 rounded-full border-2 border-white/30 flex justify-center pt-1.5">
            <div
              className="w-1 h-2 rounded-full bg-gold"
              style={{ animation: "float 1.5s ease-in-out infinite" }}
            />
          </div>
        </div>
      </section>

      {/* ──────── MARBLE SHOWCASE ──────── */}
      <section id="marbles" className="py-24 sm:py-32 pattern-bg">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Section Header */}
          <div className="text-center mb-20 reveal">
            <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-4">
              Our Collection
            </span>
            <h2 className="section-title mb-4">
              Our top-selling marble varieties
            </h2>
            <p className="section-subtitle mx-auto">
              Finely hand-picked from the finest quarries
            </p>
            <div className="gold-divider mx-auto mt-8" />
          </div>

          {/* Marble Cards */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {marbles.map((marble, i) => (
              <div
                key={marble.num}
                className="marble-card bg-white shadow-lg reveal"
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                {/* Image */}
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <Image
                    src={marble.img}
                    alt={marble.name}
                    fill
                    className="object-cover marble-card-image"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {/* Number overlay */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="card-number">{marble.num}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-charcoal mb-3">
                    {marble.name}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {marble.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── PREMIUM SECTION ──────── */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-charcoal" />
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, rgba(201,169,97,0.3) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Left: Text */}
            <div className="reveal-left">
              <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-4">
                Mine to Market
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
                Premium Katni Marble:{" "}
                <span className="gradient-text">
                  Direct from Mine to Your Project
                </span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Katni marble combines exceptional durability with timeless
                aesthetics. Renowned for hardness second only to granite, it
                delivers metal-like strength while maintaining the natural
                elegance that defines luxury spaces.
              </p>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#c9a961"
                      strokeWidth="2"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <span className="text-white font-medium">
                    Exceptional Durability
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#c9a961"
                      strokeWidth="2"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <span className="text-white font-medium">
                    Timeless Aesthetics
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#c9a961"
                      strokeWidth="2"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <span className="text-white font-medium">
                    Natural Elegance
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Image Grid */}
            <div className="reveal-right">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative h-48 sm:h-64 rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={MARBLE_IMAGES[0]}
                    alt="Beige Katni Marble"
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <div className="relative h-48 sm:h-64 rounded-2xl overflow-hidden shadow-2xl mt-8">
                  <Image
                    src={MARBLE_IMAGES[1]}
                    alt="Pink Katni Marble"
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <div className="relative h-48 sm:h-64 rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={MARBLE_IMAGES[2]}
                    alt="Brown Katni Marble"
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <div className="relative h-48 sm:h-64 rounded-2xl overflow-hidden shadow-2xl mt-8">
                  <Image
                    src={MARBLE_IMAGES[3]}
                    alt="Katni Wonder Marble"
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────── WHY US SECTION ──────── */}
      <section id="about" className="py-24 sm:py-32 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Section Header */}
          <div className="text-center mb-20 reveal">
            <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-4">
              Our Advantage
            </span>
            <h2 className="section-title mb-4">
              Why Skyline Global Ventures Stands Apart?
            </h2>
            <div className="gold-divider mx-auto mt-8" />
          </div>

          {/* USP Cards */}
          <div className="grid gap-8 sm:grid-cols-3">
            {usps.map((usp, i) => (
              <div
                key={usp.title}
                className="usp-card text-center reveal"
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                <div className="flex justify-center mb-6">{usp.icon}</div>
                <h3 className="text-xl font-bold text-charcoal mb-4">
                  {usp.title}
                </h3>
                <p className="text-text-muted leading-relaxed">{usp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── CTA SECTION ──────── */}
      <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <Image
            src="/hero-bg.png"
            alt=""
            fill
            className="object-cover"
            quality={60}
          />
          <div className="absolute inset-0 bg-charcoal/90" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-10 text-center">
          <div className="reveal">
            <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-4">
              Get Started
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
              Let&apos;s Build Something{" "}
              <span className="gradient-text">Beautiful Together!</span>
            </h2>
            <h3 className="text-xl sm:text-2xl text-gold-light font-medium mb-6">
              Ready to Elevate Your Next Project?
            </h3>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              We&apos;re committed to making your specification process
              seamless. From initial consultation to sample delivery, Skyline
              Global Ventures provides the support you need.
            </p>
            <a href="mailto:support@skylinegv.in" className="cta-btn">
              Connect with us
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ──────── FOOTER ──────── */}
      <footer className="bg-charcoal pt-16 pb-8">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 md:grid-cols-3 pb-12 border-b border-white/10">
            {/* Logo & About */}
            <div>
              <div className="relative h-12 w-40 mb-6">
                <Image
                  src={LOGO}
                  alt="Skyline Global Ventures"
                  fill
                  className="object-contain brightness-0 invert"
                />
              </div>
              <p className="text-gray-400 leading-relaxed text-sm">
                Skyline Global Ventures brings you exceptional natural stone
                directly from our own mines and factory in India. Experience
                unmatched quality, competitive pricing, and the timeless elegance
                of authentic Katni marble.
              </p>
            </div>

            {/* Get in Touch */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 relative">
                Get in Touch
                <span className="absolute bottom-[-8px] left-0 w-10 h-0.5 bg-gold rounded-full" />
              </h4>
              <div className="flex flex-col gap-4 mt-4">
                <a
                  href="mailto:support@skylinegv.in"
                  className="flex items-center gap-3 text-gray-400 hover:text-gold transition-colors"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  support@skylinegv.in
                </a>
                <a
                  href="tel:+916260530071"
                  className="flex items-center gap-3 text-gray-400 hover:text-gold transition-colors"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  +91 62605 30071
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 relative">
                Quick Links
                <span className="absolute bottom-[-8px] left-0 w-10 h-0.5 bg-gold rounded-full" />
              </h4>
              <div className="flex flex-col gap-3 mt-4">
                <a
                  href="#"
                  className="text-gray-400 hover:text-gold hover:translate-x-1 transition-all duration-300"
                >
                  Home
                </a>
                <a
                  href="#marbles"
                  className="text-gray-400 hover:text-gold hover:translate-x-1 transition-all duration-300"
                >
                  Our Marbles
                </a>
                <a
                  href="#about"
                  className="text-gray-400 hover:text-gold hover:translate-x-1 transition-all duration-300"
                >
                  About Us
                </a>
                <a
                  href="#contact"
                  className="text-gray-400 hover:text-gold hover:translate-x-1 transition-all duration-300"
                >
                  Contact
                </a>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              Copyright © {new Date().getFullYear()} Skyline Global Ventures.
              All rights reserved.
            </p>
            <p className="text-gray-600 text-xs">
              Crafted with excellence in natural stone
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
