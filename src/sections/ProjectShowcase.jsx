
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    name: "The Grand Residence",
    location: "New Delhi, India",
    category: "Luxury Villa",
    description: "A refined expression of contemporary architecture.",
    image: "/images/project-1.jpg",
  },
  {
    number: "02",
    name: "Azure Heights",
    location: "Gurugram, India",
    category: "Modern Residence",
    description: "A seamless blend of space, light and elegance.",
    image: "/images/project-2.jpg",
  },
  {
    number: "03",
    name: "The Signature Estate",
    location: "Mumbai, India",
    category: "Premium Estate",
    description: "Designed around a vision of exceptional living.",
    image: "/images/project-3.jpg",
  },
  {
    number: "04",
    name: "Serenity Gardens",
    location: "Pune, India",
    category: "Private Residence",
    description: "A thoughtful connection between home and nature.",
    image: "/images/project-4.jpg",
  },
];

export default function ProjectShowcase() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;

    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop horizontal cinematic scrolling
      mm.add("(min-width: 1024px)", () => {
        const getDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth);

        gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });

      // Heading reveal
      gsap.from(".showcase-heading-content", {
        y: 55,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
        },
      });

      // Mobile card reveal
      mm.add("(max-width: 1023px)", () => {
        gsap.from(".showcase-card", {
          y: 50,
          opacity: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: track,
            start: "top 80%",
          },
        });
      });

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#E8E1D5] text-[#17252B]"
    >
      {/* Heading */}
      <div className="showcase-heading-content relative z-10 flex flex-col justify-between gap-8 px-5 pb-12 pt-24 sm:px-10 lg:h-[36vh] lg:flex-row lg:items-end lg:px-20 lg:pb-10 lg:pt-16">

        <div>
          <p className="mb-5 text-[10px] tracking-[0.4em] text-[#B69A70] sm:text-xs">
            EXCLUSIVE PROPERTY COLLECTION
          </p>

          <h2 className="font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            Beyond
            <br />
            <span className="italic text-[#B69A70]">
              Expectations.
            </span>
          </h2>
        </div>

        <div className="max-w-[330px]">
          <p className="mb-6 text-sm leading-7 text-[#17252B]/60">
            Discover exceptional addresses where architecture,
            thoughtful design and timeless elegance come together.
          </p>

          <Link
            to="/properties"
            className="group inline-flex items-center gap-3 border-b border-[#B69A70] pb-2 text-[10px] tracking-[0.2em] transition-colors hover:text-[#B69A70]"
          >
            EXPLORE ALL PROPERTIES
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>

      {/* Project Gallery */}
      <div
        ref={trackRef}
        className="flex w-full flex-col gap-10 px-5 pb-20 sm:px-10 lg:w-max lg:flex-row lg:gap-7 lg:px-20 lg:pb-12"
      >
        {projects.map((project) => (
          <article
            key={project.number}
            className="showcase-card group relative w-full lg:w-[58vw] lg:max-w-[850px] lg:shrink-0"
          >
            {/* Property Image */}
            <div className="relative h-[360px] overflow-hidden sm:h-[480px] lg:h-[54vh] lg:min-h-[390px]">

              <img
                src={project.image}
                alt={project.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#17252B]/80 via-transparent to-black/10" />

              <span className="absolute left-5 top-5 font-serif text-5xl text-white/80 sm:left-8 sm:top-8 sm:text-6xl">
                {project.number}
              </span>

              <span className="absolute right-5 top-5 border border-white/50 bg-black/10 px-4 py-2 text-[9px] tracking-[0.2em] text-white backdrop-blur-md">
                {project.category.toUpperCase()}
              </span>

              {/* Image Content */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between sm:bottom-8 sm:left-8 sm:right-8">
                <div>
                  <p className="mb-3 text-[10px] tracking-[0.3em] text-[#D5B88B]">
                    FEATURED PROJECT
                  </p>

                  <h3 className="font-serif text-3xl text-white sm:text-5xl">
                    {project.name}
                  </h3>
                </div>

                <Link
                  to="/properties"
                  aria-label={`Explore ${project.name}`}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 hover:border-[#B69A70] hover:bg-[#B69A70]"
                >
                  <ArrowUpRight size={21} />
                </Link>
              </div>
            </div>

            {/* Project Details */}
            <div className="flex flex-col justify-between gap-3 border-b border-[#17252B]/20 py-5 sm:flex-row sm:items-center">

              <div className="flex items-center gap-2 text-xs text-[#17252B]/60">
                <MapPin size={15} className="text-[#B69A70]" />
                {project.location}
              </div>

              <p className="max-w-sm text-xs leading-6 text-[#17252B]/55">
                {project.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-[#17252B]/15 px-5 py-6 sm:px-10 lg:px-20">
        <span className="text-[9px] tracking-[0.25em] text-[#17252B]/50">
          PRIME ESTATES — SIGNATURE COLLECTION
        </span>

        <span className="text-[10px] tracking-widest text-[#B69A70]">
          SCROLL TO DISCOVER
        </span>
      </div>
    </section>
  );
}
