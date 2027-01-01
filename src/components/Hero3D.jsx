
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero3D() {
  const containerRef = useRef(null);
  const motionRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const hero = container.closest(".hero-section");
    const motion = motionRef.current;
    const image = imageRef.current;

    if (!hero || !motion || !image) return;

    const ctx = gsap.context(() => {

      // Initial cinematic zoom
      gsap.fromTo(
        image,
        { scale: 1.08 },
        {
          scale: 1.18,
          duration: 2,
          ease: "power2.out",
        }
      );

      // Fast mouse movement
      const moveX = gsap.quickTo(motion, "x", {
        duration: 0.18,
        ease: "power3.out",
      });

      const moveY = gsap.quickTo(motion, "y", {
        duration: 0.18,
        ease: "power3.out",
      });

      const handleMouseMove = (event) => {
        const rect = hero.getBoundingClientRect();

        const x =
          (event.clientX - rect.left) / rect.width - 0.5;

        const y =
          (event.clientY - rect.top) / rect.height - 0.5;

        moveX(-x * 90);
        moveY(-y * 60);
      };

      const handleMouseLeave = () => {
        moveX(0);
        moveY(0);
      };

      // IMPORTANT: Listen on hero-section, not canvas wrapper
      hero.addEventListener("pointermove", handleMouseMove);
      hero.addEventListener("pointerleave", handleMouseLeave);

      // Cinematic scroll zoom
      gsap.to(image, {
        scale: 1.3,
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      ScrollTrigger.refresh();

      return () => {
        hero.removeEventListener("pointermove", handleMouseMove);
        hero.removeEventListener("pointerleave", handleMouseLeave);
      };

    }, hero);

    return () => ctx.revert();

  }, []);

  return (
    <div className="hero-3d-canvas" ref={containerRef}>
      <div className="hero-photo-motion" ref={motionRef}>
        <img
          ref={imageRef}
          className="hero-photo"
          src="/images/1.png"
          alt="Prime Estates luxury property"
          draggable="false"
        />
      </div>
    </div>
  );
}
