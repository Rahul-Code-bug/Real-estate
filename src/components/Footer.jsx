import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#E8E1D5] text-[#17252B]">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#B69A70]/20" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-[#B69A70]/20" />

      <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-20 md:px-12 lg:px-16">

        {/* Top Heading */}
        <div className="mb-16 flex flex-col justify-between gap-8 border-b border-[#17252B]/15 pb-12 md:flex-row md:items-end">

          <div>
            <p className="mb-5 text-[10px] tracking-[0.35em] text-[#B69A70]">
              YOUR NEXT CHAPTER STARTS HERE
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              Find Your Place.
              <br />
              <span className="italic text-[#B69A70]">
                Live Your Story.
              </span>
            </h2>
          </div>

          <Link
            to="/contact"
            className="group flex w-fit items-center gap-5 border-b border-[#17252B] pb-3 text-xs tracking-widest transition hover:border-[#B69A70] hover:text-[#B69A70]"
          >
            LET'S CONNECT

            <i className="bi bi-arrow-up-right text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>

        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">

            <Link to="/" className="inline-block">

              <h2 className="font-serif text-4xl tracking-widest">
                PRIME<span className="text-[#B69A70]">.</span>
              </h2>

              <p className="mt-1 text-[10px] tracking-[0.5em] text-[#17252B]/50">
                ESTATES
              </p>

            </Link>

            <p className="mt-7 max-w-sm text-sm leading-8 text-[#17252B]/65">
              A refined approach to real estate.
              Discover exceptional properties designed
              around elegance, comfort and timeless living.
            </p>

            {/* Social Icons */}
            <div className="mt-8 flex gap-3">

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#17252B]/20 text-lg transition duration-300 hover:border-[#B69A70] hover:bg-[#17252B] hover:text-white"
              >
                <i className="bi bi-instagram" />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#17252B]/20 text-lg transition duration-300 hover:border-[#B69A70] hover:bg-[#17252B] hover:text-white"
              >
                <i className="bi bi-linkedin" />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#17252B]/20 text-lg transition duration-300 hover:border-[#B69A70] hover:bg-[#17252B] hover:text-white"
              >
                <i className="bi bi-facebook" />
              </a>

            </div>
          </div>

          {/* Explore */}
          <div>

            <h3 className="mb-8 text-[11px] font-semibold tracking-[0.25em]">
              EXPLORE
            </h3>

            <ul className="space-y-5 text-sm text-[#17252B]/65">

              <li>
                <Link to="/" className="transition hover:pl-2 hover:text-[#B69A70]">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/properties" className="transition hover:pl-2 hover:text-[#B69A70]">
                  Properties
                </Link>
              </li>

              <li>
                <Link to="/about" className="transition hover:pl-2 hover:text-[#B69A70]">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/contact" className="transition hover:pl-2 hover:text-[#B69A70]">
                  Contact
                </Link>
              </li>

            </ul>
          </div>

          {/* Contact */}
          <div>

            <h3 className="mb-8 text-[11px] font-semibold tracking-[0.25em]">
              CONTACT
            </h3>

            <div className="space-y-6">

              <div className="flex items-start gap-4">

                <i className="bi bi-envelope text-xl text-[#B69A70]" />

                <div>
                  <p className="mb-2 text-[10px] tracking-widest text-[#17252B]/45">
                    EMAIL
                  </p>

                  <a
                    href="mailto:hello@primeestates.com"
                    className="break-all text-sm text-[#17252B]/70 transition hover:text-[#B69A70]"
                  >
                    hello@primeestates.com
                  </a>
                </div>

              </div>

              <div className="flex items-start gap-4">

                <i className="bi bi-geo-alt text-xl text-[#B69A70]" />

                <div>
                  <p className="mb-2 text-[10px] tracking-widest text-[#17252B]/45">
                    LOCATION
                  </p>

                  <p className="text-sm text-[#17252B]/70">
                    India
                  </p>
                </div>

              </div>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 pt-2 text-xs font-semibold tracking-widest text-[#17252B] transition hover:text-[#B69A70]"
              >
                SEND ENQUIRY
                <i className="bi bi-arrow-up-right text-lg" />
              </Link>

            </div>
          </div>

        </div>

        {/* Large Typography */}
        {/* <div className="mt-24 overflow-hidden border-b border-[#17252B]/15 pb-7">

          <h2 className="whitespace-nowrap text-center font-serif text-[13vw] leading-none tracking-wider text-[#17252B]/[0.055]">
            PRIME ESTATES
          </h2>

        </div> */}

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-6 pt-8 text-center md:flex-row">

          <p className="text-[9px] tracking-[0.15em] text-[#17252B]/50">
            © {currentYear} PRIME ESTATES. ALL RIGHTS RESERVED.
          </p>

          <p className="text-[9px] tracking-[0.2em] text-[#17252B]/50">
            LUXURY REDEFINED.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="group flex items-center gap-3 text-[10px] font-semibold tracking-widest transition hover:text-[#B69A70]"
          >
            BACK TO TOP

            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#17252B]/20 transition group-hover:border-[#B69A70] group-hover:bg-[#17252B] group-hover:text-white">
              <i className="bi bi-arrow-up" />
            </span>

          </button>

        </div>

      </div>
    </footer>
  );
}
