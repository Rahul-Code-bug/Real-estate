
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Move3d } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ThreeDShowcase = () => {
  const sectionRef = useRef(null);
  const sceneRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const scene = sceneRef.current;
    const image = imageRef.current;

    if (!section || !scene || !image) return;

    const ctx = gsap.context(() => {
      // Entrance animation
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
          },
        }
      );

      // Image reveal
      gsap.fromTo(
        image,
        { scale: 1.2, opacity: 0.5 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: scene,
            start: "top 75%",
          },
        }
      );

      // Scroll par 3D depth movement
      gsap.to(image, {
        yPercent: -10,
        scale: 1.12,
        ease: "none",
        scrollTrigger: {
          trigger: scene,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }, section);

    // Mouse-based 3D perspective
    const handleMouseMove = (event) => {
      const rect = scene.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      gsap.to(scene, {
        rotateY: x * 8,
        rotateX: -y * 6,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true,
      });
    };

    const handleMouseLeave = () => {
      gsap.to(scene, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.7,
        ease: "power3.out",
      });
    };

    scene.addEventListener("pointermove", handleMouseMove);
    scene.addEventListener("pointerleave", handleMouseLeave);

    return () => {
      scene.removeEventListener("pointermove", handleMouseMove);
      scene.removeEventListener("pointerleave", handleMouseLeave);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#17252B] px-5 py-24 text-[#FAF9F6] md:px-12 lg:px-20 lg:py-15"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div
          ref={contentRef}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-4 text-xs tracking-[0.35em] text-[#B69A70]">
              EXPERIENCE THE DIFFERENCE
            </p>

            <h2 className="text-4xl font-light leading-tight md:text-6xl">
              Architecture in
              <br />
              <span className="font-serif italic text-[#B69A70]">
                Another Dimension.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-white/60">
            Discover extraordinary spaces through a new perspective.
            Where architectural beauty meets immersive experiences.
          </p>
        </div>

        {/* 3D Scene */}
        <div
          ref={sceneRef}
          className="relative mx-auto aspect-[16/9] w-full overflow-hidden rounded-sm border border-white/10"
          style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
        >
          <img
            ref={imageRef}
            src="/images/3d-showcase.jpg"
            alt="Luxury architectural property"
            className="absolute inset-0 h-full w-full object-cover"
            draggable="false"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#17252B]/90 via-transparent to-[#17252B]/10" />

          {/* Top Label */}
          <div className="absolute left-5 top-5 flex items-center gap-2 md:left-8 md:top-8">
            <Move3d size={18} className="text-[#B69A70]" />
            <span className="text-[10px] tracking-[0.25em] text-white/80">
              IMMERSIVE ARCHITECTURE
            </span>
          </div>

          {/* Bottom Content */}
          <div className="absolute bottom-6 left-5 right-5 flex flex-col justify-between gap-5 md:bottom-10 md:left-10 md:right-10 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-xs tracking-[0.2em] text-[#B69A70]">
                FEATURED EXPERIENCE
              </p>

              <h3 className="text-3xl font-light md:text-5xl">
                The Art of Living
              </h3>

              <p className="mt-3 text-sm text-white/70">
                Designed for those who see beyond ordinary.
              </p>
            </div>

            <a
              href="/properties"
              className="flex w-fit items-center gap-3 border border-[#B69A70] px-5 py-3 text-xs tracking-widest transition-all duration-300 hover:bg-[#B69A70] hover:text-[#17252B]"
            >
              EXPLORE MORE
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-white/10 pt-5 text-[10px] tracking-[0.2em] text-white/40 sm:flex-row">
          <span>PRIME ESTATES — IMMERSIVE COLLECTION</span>
          <span>MOVE YOUR CURSOR TO EXPLORE</span>
        </div>

      </div>
    </section>
  );
};

export default ThreeDShowcase;
