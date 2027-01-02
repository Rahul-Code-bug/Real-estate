
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      interest: "",
      message: "",
    });
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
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
      className="relative overflow-hidden bg-[#17252B] px-5 py-24 text-[#FAF9F6] sm:px-10 lg:px-20 lg:py-15"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[450px] w-[450px] rounded-full border border-[#B69A70]/10" />

      <div className="relative z-10 grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">

        {/* Left Content */}
        <div className="contact-reveal">
          <p className="mb-6 text-xs tracking-[0.35em] text-[#B69A70]">
            LET'S BEGIN A CONVERSATION
          </p>

          <h2 className="font-serif text-5xl leading-tight sm:text-6xl lg:text-7xl">
            Find Your
            <br />
            <span className="italic text-[#B69A70]">
              Perfect Space.
            </span>
          </h2>

          <p className="mt-8 max-w-md text-sm leading-8 text-white/55">
            Whether you are searching for your dream residence
            or exploring property opportunities, our team is
            ready to help you take the next step.
          </p>

          {/* Contact Details */}
          <div className="mt-14 space-y-8">

            <div className="flex items-center gap-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B69A70]/40 text-[#B69A70]">
                <Phone size={19} />
              </div>

              <div>
                <p className="mb-1 text-[10px] tracking-[0.2em] text-white/40">
                  CALL US
                </p>
                <p className="text-sm">+91 XXXXX XXXXX</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B69A70]/40 text-[#B69A70]">
                <Mail size={19} />
              </div>

              <div>
                <p className="mb-1 text-[10px] tracking-[0.2em] text-white/40">
                  EMAIL US
                </p>
                <p className="text-sm">hello@primeestates.com</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B69A70]/40 text-[#B69A70]">
                <MapPin size={19} />
              </div>

              <div>
                <p className="mb-1 text-[10px] tracking-[0.2em] text-white/40">
                  OUR LOCATION
                </p>
                <p className="text-sm">India</p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Form */}
        <div className="contact-reveal border border-white/10 bg-white/[0.03] p-6 sm:p-10">

          <div className="mb-10">
            <p className="mb-3 text-[10px] tracking-[0.3em] text-[#B69A70]">
              PROPERTY ENQUIRY
            </p>

            <h3 className="font-serif text-3xl sm:text-4xl">
              Tell Us What
              <br />
              You're Looking For.
            </h3>
          </div>

          {submitted ? (
            <div className="border border-[#B69A70]/40 p-6">
              <h4 className="font-serif text-2xl text-[#B69A70]">
                Thank You!
              </h4>

              <p className="mt-3 text-sm leading-7 text-white/60">
                Your form was submitted in this demo interface.
                Connect a backend to receive real enquiries.
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-xs tracking-widest text-[#B69A70] underline underline-offset-4"
              >
                SEND ANOTHER ENQUIRY
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7">

              <div>
                <label className="mb-3 block text-[10px] tracking-[0.2em] text-white/50">
                  YOUR NAME *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-[#B69A70]"
                />
              </div>

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">

                <div>
                  <label className="mb-3 block text-[10px] tracking-[0.2em] text-white/50">
                    EMAIL ADDRESS *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email"
                    required
                    className="w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-[#B69A70]"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-[10px] tracking-[0.2em] text-white/50">
                    PHONE NUMBER
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone"
                    className="w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-[#B69A70]"
                  />
                </div>

              </div>

              <div>
                <label className="mb-3 block text-[10px] tracking-[0.2em] text-white/50">
                  PROPERTY INTEREST *
                </label>

                <select
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-white/20 bg-[#17252B] py-3 text-sm text-white outline-none focus:border-[#B69A70]"
                >
                  <option value="">Select property type</option>
                  <option value="Luxury Villa">Luxury Villa</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Residential Plot">Residential Plot</option>
                  <option value="Commercial Property">Commercial Property</option>
                </select>
              </div>

              <div>
                <label className="mb-3 block text-[10px] tracking-[0.2em] text-white/50">
                  YOUR MESSAGE
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Tell us about your requirements..."
                  className="w-full resize-none border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-[#B69A70]"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-between bg-[#B69A70] px-6 py-5 text-xs tracking-[0.2em] text-[#17252B] transition-colors hover:bg-[#E8E1D5]"
              >
                SUBMIT ENQUIRY

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

            </form>
          )}
        </div>
      </div>

      {/* Bottom Label */}
      <div className="relative z-10 mt-24 flex justify-between border-t border-white/15 pt-6">
        <span className="text-[9px] tracking-[0.25em] text-white/40">
          PRIME ESTATES — GET IN TOUCH
        </span>

        <span className="text-xs text-[#B69A70]">
          LET'S CONNECT
        </span>
      </div>
    </section>
  );
}
