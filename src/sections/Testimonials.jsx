
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: "Aarav Mehta",
    role: "Property Buyer",
    location: "New Delhi",
    quote:
      "The entire property experience was thoughtfully handled. The attention to detail and quality of guidance made the journey smooth.",
  },
  {
    id: 2,
    name: "Ananya Kapoor",
    role: "Homeowner",
    location: "Gurugram",
    quote:
      "Finding the right home felt effortless. The team understood what mattered to us and helped us explore wonderful possibilities.",
  },
  {
    id: 3,
    name: "Rohan Malhotra",
    role: "Property Investor",
    location: "Mumbai",
    quote:
      "A professional approach, excellent communication and a carefully curated property collection. A genuinely pleasant experience.",
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const active = testimonials[activeIndex];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonial-reveal", {
        y: 55,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAF9F6] px-5 py-24 text-[#17252B] sm:px-10 lg:px-20 lg:py-15"
    >
      {/* Heading */}
      <div className="testimonial-reveal mb-16">
        <p className="mb-5 text-xs tracking-[0.35em] text-[#B69A70]">
          VOICES OF TRUST
        </p>

        <h2 className="font-serif text-5xl leading-tight sm:text-6xl lg:text-7xl">
          Stories That
          <br />
          <span className="italic text-[#B69A70]">
            Speak For Us.
          </span>
        </h2>
      </div>

      {/* Testimonial Content */}
      <div className="testimonial-reveal grid grid-cols-1 gap-12 border-t border-[#17252B]/15 pt-10 lg:grid-cols-[0.3fr_1fr] lg:gap-10">

        {/* Left */}
        <div>
          <Quote
            size={55}
            strokeWidth={1}
            className="mb-8 text-[#B69A70]"
          />

          <p className="text-xs tracking-[0.2em] text-[#17252B]/45">
            CLIENT EXPERIENCES
          </p>

          <div className="mt-8 flex gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setActiveIndex(index)}
                aria-label={`View testimonial ${index + 1}`}
                className={`h-1.5 transition-all duration-300 ${
                  activeIndex === index
                    ? "w-10 bg-[#B69A70]"
                    : "w-5 bg-[#17252B]/20"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="min-h-[350px]">
          <div className="mb-8 flex gap-1 text-[#B69A70]">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={15} fill="currentColor" />
            ))}
          </div>

          <div key={active.id}>
            <blockquote className="max-w-4xl font-serif text-2xl leading-relaxed sm:text-3xl lg:text-4xl">
              "{active.quote}"
            </blockquote>

            <div className="mt-12 flex flex-col justify-between gap-6 border-t border-[#17252B]/15 pt-7 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-serif text-2xl">
                  {active.name}
                </h3>

                <p className="mt-2 text-xs tracking-widest text-[#17252B]/50">
                  {active.role} — {active.location}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={prevSlide}
                  aria-label="Previous testimonial"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#17252B]/25 transition-all hover:border-[#B69A70] hover:bg-[#B69A70] hover:text-white"
                >
                  <ArrowLeft size={18} />
                </button>

                <button
                  onClick={nextSlide}
                  aria-label="Next testimonial"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#17252B]/25 transition-all hover:border-[#B69A70] hover:bg-[#B69A70] hover:text-white"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Label */}
      <div className="mt-20 flex justify-between border-t border-[#17252B]/15 pt-6">
        <span className="text-[9px] tracking-[0.25em] text-[#17252B]/45">
          PRIME ESTATES — CLIENT STORIES
        </span>

        <span className="text-xs text-[#B69A70]">
          0{activeIndex + 1} / 0{testimonials.length}
        </span>
      </div>
    </section>
  );
}
