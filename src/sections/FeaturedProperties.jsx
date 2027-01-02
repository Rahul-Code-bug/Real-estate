
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const properties = [
  {
    id: 1,
    name: "The Grand Residence",
    location: "South Delhi, New Delhi",
    type: "Luxury Villa",
    price: "₹4.8 Cr",
    image: "/images/property-1.jpg",
    size: "large",
  },
  {
    id: 2,
    name: "Azure Heights",
    location: "Gurugram, Haryana",
    type: "Premium Apartment",
    price: "₹2.2 Cr",
    image: "/images/property-2.jpg",
    size: "small",
  },
  {
    id: 3,
    name: "The Modern Estate",
    location: "Noida, Uttar Pradesh",
    type: "Contemporary Home",
    price: "₹3.5 Cr",
    image: "/images/property-3.jpg",
    size: "small",
  },
];

export default function FeaturedProperties() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".featured-heading", {
        y: 70,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".property-card", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".property-grid",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAF9F6] px-5 py-20 text-[#17252B] sm:px-10 lg:px-20 lg:py-15"
    >
      {/* Heading */}
      <div className="featured-heading mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="mb-5 text-xs tracking-[0.35em] text-[#B69A70]">
            DISCOVER EXCELLENCE
          </p>

          <h2 className="font-serif text-4xl leading-tight sm:text-5xl lg:text-7xl">
            Exceptional
            <br />
            <span className="italic text-[#B69A70]">Properties.</span>
          </h2>
        </div>

        <div className="max-w-sm">
          <p className="mb-6 text-sm leading-7 text-[#17252B]/65">
            Explore a curated collection of exceptional residences, designed for those who appreciate timeless architecture
            and refined living.
          </p>

          <Link
            to="/properties"
            className="group inline-flex items-center gap-3 border-b border-[#B69A70] pb-2 text-xs tracking-widest transition-colors hover:text-[#B69A70]"
          >
            VIEW ALL PROPERTIES
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>

      {/* Property Cards */}
      <div className="property-grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <Link
            to={`/properties/${property.id}`}
            key={property.id}
            className="property-card group relative block overflow-hidden bg-[#17252B]"
          >
            <div className="relative h-[420px] overflow-hidden sm:h-[480px]">
              <img
                src={property.image}
                alt={property.name}
                className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#17252B]/90 via-transparent to-black/10" />

              <span className="absolute left-5 top-5 border border-white/40 px-4 py-2 text-[10px] tracking-widest text-white backdrop-blur-sm">
                {property.type.toUpperCase()}
              </span>

              <div className="absolute bottom-0 left-0 w-full p-6 text-white">
                <div className="mb-3 flex items-center gap-2 text-xs text-white/70">
                  <MapPin size={14} />
                  {property.location}
                </div>

                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl">
                      {property.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#E8E1D5]">
                      Starting {property.price}
                    </p>
                  </div>

                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/50 transition-all duration-300 group-hover:border-[#B69A70] group-hover:bg-[#B69A70]">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom Line */}
      <div className="mt-16 flex items-center justify-between border-t border-[#17252B]/15 pt-6">
        <span className="text-[10px] tracking-[0.25em] text-[#17252B]/50">
          PRIME ESTATES — CURATED LIVING
        </span>
        <span className="text-xs text-[#B69A70]">
          01 — 03
        </span>
      </div>
    </section>
  );
}
