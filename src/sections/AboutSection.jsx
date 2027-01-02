
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 70,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.to(imageRef.current, {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#17252B] px-5 py-24 text-[#FAF9F6] sm:px-10 lg:px-20 lg:py-15"
    >
      {/* Top Heading */}
      <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="about-reveal">
          <p className="mb-5 text-xs tracking-[0.35em] text-[#B69A70]">
            THE PRIME ESTATES STORY
          </p>

          <h2 className="font-serif text-5xl leading-tight sm:text-6xl lg:text-8xl">
            More Than
            <br />
            <span className="italic text-[#B69A70]">Real Estate.</span>
          </h2>
        </div>

        <p className="about-reveal max-w-sm text-sm leading-7 text-white/60">
          We believe that finding a home is about discovering
          a lifestyle, creating memories and experiencing
          something truly exceptional.
        </p>
      </div>

      {/* Image and Content */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">

        {/* Image */}
        <div className="about-reveal relative h-[420px] overflow-hidden sm:h-[550px] lg:h-[650px]">
          <div
            ref={imageRef}
            className="absolute -inset-y-[10%] inset-x-0"
          >
            <img
              src="./images/about-1.jpg"
              alt="Luxury modern architectural residence"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="absolute inset-0 bg-[#17252B]/10" />

          <div className="absolute bottom-6 left-6 border-l-2 border-[#B69A70] pl-4">
            <p className="text-xs tracking-[0.25em] text-white">
              DESIGNED FOR EXCELLENCE
            </p>
          </div>
        </div>

        {/* Text */}
        <div className="about-reveal">
          <p className="mb-6 text-xs tracking-[0.3em] text-[#B69A70]">
            OUR PHILOSOPHY
          </p>

          <h3 className="mb-8 font-serif text-3xl leading-snug sm:text-4xl lg:text-5xl">
            Where Vision
            <br />
            Meets Living.
          </h3>

          <p className="mb-6 text-sm leading-8 text-white/60">
            At Prime Estates, we bring together thoughtfully
            selected properties and people looking for more
            than just a place to live.
          </p>

          <p className="mb-10 text-sm leading-8 text-white/60">
            Every space tells a story. Our approach focuses on
            quality, thoughtful design and creating meaningful
            experiences throughout your property journey.
          </p>

          <Link
            to="/about"
            className="group inline-flex items-center gap-4 border-b border-[#B69A70] pb-3 text-xs tracking-[0.2em] transition-colors hover:text-[#B69A70]"
          >
            DISCOVER OUR STORY

            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-white/15 pt-8">
            <div>
              <h4 className="font-serif text-4xl text-[#B69A70]">
                01
              </h4>
              <p className="mt-2 text-[10px] tracking-[0.2em] text-white/50">
                QUALITY FIRST
              </p>
            </div>

            <div>
              <h4 className="font-serif text-4xl text-[#B69A70]">
                100%
              </h4>
              <p className="mt-2 text-[10px] tracking-[0.2em] text-white/50">
                CLIENT FOCUSED
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
