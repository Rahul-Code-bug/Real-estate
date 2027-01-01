
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Hero3D from "../components/Hero3D";
import "../styles/hero.css";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const contentRef = useRef(null);
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);
  const bottomRef = useRef(null);

  useLayoutEffect(() => {
    const hero = heroRef.current;

    if (!hero) return;

    const ctx = gsap.context(() => {

      // Initial cinematic content animation
      const intro = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      intro
        .fromTo(
          labelRef.current,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.8 }
        )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 70 },
          { opacity: 1, y: 0, duration: 1.2 },
          "-=0.4"
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          buttonRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.4"
        )
        .fromTo(
          bottomRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          "-=0.3"
        );

      // Cinematic scroll effect
      gsap.to(contentRef.current, {
        y: -100,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

    }, hero);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-section" ref={heroRef}>

      {/* Three.js 3D Background */}
      <Hero3D />

      {/* Dark cinematic overlay */}
      <div className="hero-overlay" />

      {/* Main Hero Content */}
      <div
        className="hero-content"
        ref={contentRef}
      >

        <p
          className="hero-label"
          ref={labelRef}
        >
          A NEW STANDARD OF LIVING
        </p>

        <h1 ref={titleRef}>
          Beyond
          <br />
          <span>Ordinary.</span>
        </h1>

        <p
          className="hero-subtitle"
          ref={subtitleRef}
        >
          Discover spaces where architecture,
          elegance and lifestyle become one.
        </p>

        <a
          href="/properties"
          className="hero-button"
          ref={buttonRef}
        >
          EXPLORE PROPERTIES
          <span>↗</span>
        </a>

      </div>

      {/* Bottom Information */}
      <div
        className="hero-bottom"
        ref={bottomRef}
      >
        <span>PRIME ESTATES — LUXURY REDEFINED</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>

    </section>
  );
};

export default Hero;
