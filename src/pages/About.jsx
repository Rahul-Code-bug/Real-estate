
import {
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  Eye,
  Gem,
  Handshake,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const achievements = [
  { number: "12+", label: "Years of Excellence" },
  { number: "850+", label: "Properties Delivered" },
  { number: "600+", label: "Happy Clients" },
  { number: "25+", label: "Expert Professionals" },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Trust & Transparency",
    description:
      "We believe in honest communication and transparent property experiences.",
  },
  {
    icon: Gem,
    title: "Exceptional Quality",
    description:
      "Every property we showcase reflects our commitment to quality and excellence.",
  },
  {
    icon: Handshake,
    title: "Client First",
    description:
      "Your requirements and expectations remain at the heart of every decision.",
  },
  {
    icon: Award,
    title: "Professional Excellence",
    description:
      "Our experienced team works to deliver a refined and reliable experience.",
  },
];

const team = [
  {
    name: "Alexander Morgan",
    role: "Founder & CEO",
    image: "/images/team-1.jpg",
  },
  {
    name: "Sophia Williams",
    role: "Creative Director",
    image: "/images/team-2.jpg",
  },
  {
    name: "Daniel Anderson",
    role: "Property Consultant",
    image: "/images/team-3.webp",
  },
];

export default function About() {
  return (
    <div className="overflow-hidden bg-[#FAF9F6] text-[#17252B]">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[620px] items-center bg-[#17252B] px-[7%] py-32">

        <div className="absolute inset-0">
          <img
            src="/images/property-3.jpg"
            alt="Prime Estates architecture"
            className="h-full w-full object-cover opacity-30"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#17252B] via-[#17252B]/85 to-[#17252B]/30" />

        <div className="relative z-10 max-w-4xl">

          <p className="mb-6 text-xs tracking-[5px] text-[#B69A70]">
            GET TO KNOW PRIME ESTATES
          </p>

          <h1 className="font-serif text-5xl font-light leading-tight text-[#FAF9F6] md:text-7xl lg:text-8xl">
            More Than
            <span className="block italic text-[#B69A70]">
              Just Properties.
            </span>
            <span className="block">We Create Legacies.</span>
          </h1>

          <p className="mt-8 max-w-xl text-sm leading-8 text-white/65">
            Discover a new perspective on luxury real estate.
            We connect extraordinary spaces with people who
            appreciate exceptional living.
          </p>

          <Link
            to="/properties"
            className="group mt-10 inline-flex items-center gap-5 border border-[#B69A70] bg-[#B69A70] px-7 py-4 text-xs font-semibold tracking-widest text-[#17252B] transition-all duration-300 hover:bg-transparent hover:text-[#B69A70]"
          >
            EXPLORE PROPERTIES

            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </div>

        <div className="absolute bottom-10 right-[7%] hidden text-right md:block">
          <p className="text-xs tracking-[4px] text-white/40">
            ESTABLISHED
          </p>
          <p className="mt-2 font-serif text-4xl text-[#B69A70]">
            2014
          </p>
        </div>

      </section>

      {/* INTRODUCTION */}
      <section className="grid gap-14 px-[7%] py-24 lg:grid-cols-2 lg:items-center lg:py-15">

        <div className="relative">

          <div className="h-[420px] overflow-hidden bg-[#E8E1D5] md:h-[550px]">
            <img
              src="/images/property-1.jpg"
              alt="Luxury residential architecture"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="absolute -bottom-7 right-0 bg-[#B69A70] px-8 py-7 md:-right-7">
            <p className="font-serif text-4xl">12+</p>
            <p className="mt-2 text-xs tracking-widest">
              YEARS OF TRUST
            </p>
          </div>

        </div>

        <div className="lg:pl-10">

          <p className="mb-5 text-xs tracking-[4px] text-[#B69A70]">
            WHO WE ARE
          </p>

          <h2 className="font-serif text-4xl font-light leading-tight md:text-6xl">
            Redefining the
            <span className="block italic text-[#B69A70]">
              Art of Living.
            </span>
          </h2>

          <p className="mt-8 text-sm leading-8 text-[#17252B]/65">
            Prime Estates is built around the idea that finding
            a property should be an exceptional experience.
            We bring together thoughtfully selected properties,
            professional guidance and a client-focused approach.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#17252B]/65">
            From contemporary residences to distinctive luxury
            homes, our aim is to help people discover spaces
            that complement their lifestyle and aspirations.
          </p>

          <div className="mt-9 space-y-4">

            {[
              "Carefully selected property collections",
              "Personalized property consultation",
              "Transparent communication",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2
                  size={19}
                  className="shrink-0 text-[#B69A70]"
                />
                <span className="text-sm">{item}</span>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ACHIEVEMENTS */}
      <section className="bg-[#17252B] px-[7%] py-20 md:py-15">

        <div className="mx-auto max-w-3xl text-center">

          <p className="text-xs tracking-[4px] text-[#B69A70]">
            OUR JOURNEY
          </p>

          <h2 className="mt-5 font-serif text-4xl font-light text-white md:text-5xl">
            Excellence in Every
            <span className="italic text-[#B69A70]"> Detail.</span>
          </h2>

        </div>

        <div className="mt-16 grid grid-cols-2 gap-10 lg:grid-cols-4">

          {achievements.map((item) => (
            <div
              key={item.label}
              className="border-l border-[#B69A70]/40 pl-5 md:pl-8"
            >
              <h3 className="font-serif text-4xl text-[#B69A70] md:text-5xl">
                {item.number}
              </h3>

              <p className="mt-4 text-xs tracking-widest text-white/60">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </section>

      {/* VISION AND MISSION */}
      <section className="px-[7%] py-24 md:py-15">

        <div className="mb-16 text-center">

          <p className="text-xs tracking-[4px] text-[#B69A70]">
            OUR PURPOSE
          </p>

          <h2 className="mt-5 font-serif text-4xl font-light md:text-5xl">
            Driven By A Vision.
            <span className="italic text-[#B69A70]"> Guided By Values.</span>
          </h2>

        </div>

        <div className="grid gap-7 md:grid-cols-2">

          <div className="group border border-[#B69A70]/30 bg-white p-9 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl md:p-12">

            <Target size={35} className="text-[#B69A70]" />

            <p className="mt-9 text-xs tracking-[3px] text-[#B69A70]">
              OUR MISSION
            </p>

            <h3 className="mt-4 font-serif text-3xl">
              Creating Meaningful Experiences.
            </h3>

            <p className="mt-5 text-sm leading-8 text-[#17252B]/60">
              To simplify the property discovery journey through
              professional guidance, carefully curated properties
              and a commitment to client satisfaction.
            </p>

          </div>

          <div className="group border border-[#B69A70]/30 bg-[#17252B] p-9 text-white transition-all duration-500 hover:-translate-y-2 hover:shadow-xl md:p-12">

            <Eye size={35} className="text-[#B69A70]" />

            <p className="mt-9 text-xs tracking-[3px] text-[#B69A70]">
              OUR VISION
            </p>

            <h3 className="mt-4 font-serif text-3xl">
              Setting New Standards.
            </h3>

            <p className="mt-5 text-sm leading-8 text-white/60">
              To become a trusted destination for exceptional
              real estate experiences, built on quality,
              transparency and long-term relationships.
            </p>

          </div>

        </div>

      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#E8E1D5] px-[7%] py-24 md:py-15">

        <div className="mb-16 max-w-2xl">

          <p className="text-xs tracking-[4px] text-[#B69A70]">
            THE PRIME DIFFERENCE
          </p>

          <h2 className="mt-5 font-serif text-4xl font-light md:text-6xl">
            Why Choose
            <span className="italic text-[#B69A70]"> Prime Estates?</span>
          </h2>

        </div>

        <div className="grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">

          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="group border-t border-[#17252B]/20 pt-8 transition-all duration-300 hover:-translate-y-2"
              >

                <Icon
                  size={35}
                  strokeWidth={1.3}
                  className="text-[#B69A70] transition-transform duration-300 group-hover:scale-110"
                />

                <h3 className="mt-7 font-serif text-2xl">
                  {value.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#17252B]/60">
                  {value.description}
                </p>

              </div>
            );
          })}

        </div>

      </section>

      {/* TEAM */}
      <section className="px-[7%] py-24 md:py-15">

        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <p className="text-xs tracking-[4px] text-[#B69A70]">
              THE PEOPLE BEHIND THE VISION
            </p>

            <h2 className="mt-5 font-serif text-4xl font-light md:text-5xl">
              Meet Our Team.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#17252B]/55">
            A dedicated team focused on delivering thoughtful
            and professional property experiences.
          </p>

        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {team.map((member) => (
            <div key={member.name} className="group">

              <div className="relative h-[400px] overflow-hidden bg-[#E8E1D5]">

                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#17252B]/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              </div>

              <h3 className="mt-6 font-serif text-2xl">
                {member.name}
              </h3>

              <p className="mt-2 text-xs tracking-widest text-[#B69A70]">
                {member.role}
              </p>

            </div>
          ))}

        </div>

      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#17252B] px-[7%] py-24 text-center md:py-15">

        <Building2
          size={180}
          strokeWidth={0.5}
          className="absolute -right-10 -top-10 text-white/[0.04]"
        />

        <Users
          size={130}
          strokeWidth={0.5}
          className="absolute -bottom-10 -left-10 text-white/[0.04]"
        />

        <div className="relative z-10 mx-auto max-w-3xl">

          <p className="text-xs tracking-[4px] text-[#B69A70]">
            YOUR NEXT CHAPTER STARTS HERE
          </p>

          <h2 className="mt-6 font-serif text-4xl font-light leading-tight text-white md:text-6xl">
            Let's Find A Place
            <span className="block italic text-[#B69A70]">
              To Call Your Own.
            </span>
          </h2>

          <Link
            to="/contact"
            className="group mt-10 inline-flex items-center gap-5 bg-[#B69A70] px-8 py-5 text-xs font-semibold tracking-widest text-[#17252B] transition-all duration-300 hover:bg-[#E8E1D5]"
          >
            GET IN TOUCH

            <ArrowUpRight
              size={19}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </div>

      </section>

    </div>
  );
}
