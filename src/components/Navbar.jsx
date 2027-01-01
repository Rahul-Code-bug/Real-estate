
import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import gsap from "gsap";

const links = [
  { name: "Home", path: "/" },
  { name: "Properties", path: "/properties" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navRef = useRef(null);

  // NAVBAR ENTRANCE + SCROLL
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    });

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      ctx.revert();
    };
  }, []);

  // BODY SCROLL LOCK + ESCAPE KEY
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  // CLOSE SIDEBAR ON DESKTOP
  useEffect(() => {
    const media = window.matchMedia("(min-width: 769px)");

    const handleResize = (event) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    media.addEventListener("change", handleResize);

    return () => {
      media.removeEventListener("change", handleResize);
    };
  }, []);

  const toggleMenu = () => {
    setMenuOpen((previous) => !previous);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // DESKTOP LINK STYLE
  const desktopLinkClass = ({ isActive }) =>
    `relative whitespace-nowrap py-2 text-sm font-medium
    transition-colors duration-300
    after:absolute after:bottom-0 after:left-0
    after:h-px after:bg-[#B69A70]
    after:transition-all after:duration-300
    ${
      isActive
        ? "text-[#B69A70] after:w-full"
        : "text-[#E8E1D5] after:w-0 hover:text-[#B69A70] hover:after:w-full"
    }`;

  // MOBILE LINK STYLE
  const mobileLinkClass = ({ isActive }) =>
    `group flex w-full items-center justify-between
    gap-2 border-b border-white/10 py-4
    text-sm transition-all duration-300
    hover:pl-1 hover:text-[#B69A70]
    ${
      isActive
        ? "text-[#B69A70]"
        : "text-[#E8E1D5]"
    }`;

  return (
    <>
      {/* ==============================
          MAIN NAVBAR
      ============================== */}

      <header
        ref={navRef}
        className={`
          fixed inset-x-0 top-0 z-[1000]
          w-full border-b border-[#B69A70]/15
          bg-[#17252B] text-[#FAF9F6]
          px-[5%]
          transition-[padding] duration-300
          ${scrolled ? "py-[14px]" : "py-[22px]"}
          max-[1050px]:px-[4%]
          max-[768px]:h-[76px]
          max-[768px]:px-[18px]
          max-[768px]:py-0
          max-[380px]:px-3
        `}
      >
        <nav
          className="
            mx-auto grid w-full max-w-[1600px]
            min-w-0 grid-cols-[1fr_auto_1fr]
            items-center gap-6
            max-[1050px]:gap-4
            max-[768px]:flex
            max-[768px]:h-full
            max-[768px]:justify-between
            max-[768px]:gap-3
          "
        >

          {/* LOGO */}
          <Link
            to="/"
            className="
              justify-self-start whitespace-nowrap
              text-[21px] font-bold tracking-[1.2px]
              text-[#FAF9F6] transition-opacity
              hover:opacity-75
              max-[1050px]:text-[17px]
              max-[768px]:text-[clamp(17px,4.5vw,21px)]
              max-[768px]:tracking-[0.5px]
              max-[380px]:text-base
            "
          >
            PRIME<span className="text-[#B69A70]">ESTATES.</span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div
            className="
              flex items-center justify-center
              gap-[clamp(22px,3vw,42px)]
              max-[1050px]:gap-[17px]
              max-[768px]:hidden
            "
          >
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                className={desktopLinkClass}
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* CTA */}
          <Link
            to="/contact"
            className="
              group relative isolate flex shrink-0
              items-center justify-center justify-self-end
              gap-3 whitespace-nowrap overflow-hidden
              border border-[#B69A70]
              bg-[#B69A70] px-[22px] py-[13px]
              text-sm font-semibold text-[#17252B]
              transition-all duration-300
              before:absolute before:inset-0 before:-z-10
              before:translate-x-[-101%]
              before:bg-[#FAF9F6]
              before:transition-transform
              before:duration-[450ms]
              before:content-['']
              hover:-translate-y-[3px]
              hover:shadow-lg hover:before:translate-x-0
              max-[1050px]:px-[15px]
              max-[1050px]:text-xs
              max-[768px]:hidden
            "
          >
            Let's Talk
            <ArrowUpRight
              size={17}
              className="
                transition-transform duration-300
                group-hover:translate-x-1
                group-hover:-translate-y-1
              "
            />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className={`
              hidden h-11 w-11 shrink-0
              items-center justify-center rounded-full
              border border-[#E8E1D5]/25
              bg-transparent text-[#E8E1D5]
              transition-all duration-300
              hover:border-[#B69A70]
              hover:text-[#B69A70]
              max-[768px]:flex
              max-[380px]:h-10 max-[380px]:w-10
              ${
                menuOpen
                  ? "border-[#B69A70] text-[#B69A70]"
                  : ""
              }
            `}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </nav>
      </header>

      {/* ==============================
          MOBILE SIDEBAR
          Header ke bahar render hoga
      ============================== */}

      <div
        className={`
          fixed inset-0 z-[1001] md:hidden
          ${
            menuOpen
              ? "visible pointer-events-auto"
              : "invisible pointer-events-none"
          }
        `}
      >

        {/* BACKDROP */}
        <div
          onClick={closeMenu}
          className={`
            absolute inset-0 bg-black/50
            transition-opacity duration-500
            ${
              menuOpen
                ? "opacity-100"
                : "opacity-0"
            }
          `}
        />

        {/* SIDEBAR */}
        <aside
          id="mobile-navigation"
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
          className={`
            absolute left-0 top-0 z-[1002]
            flex h-dvh w-[40vw]
            min-w-[145px] max-w-[260px]
            flex-col
            overflow-x-hidden overflow-y-auto
            overscroll-contain
            border-r border-[#B69A70]/35
            bg-[#17252B]
            px-4 pb-[25px] pt-8
            shadow-2xl
            [scrollbar-width:thin]
            [scrollbar-color:#B69A70_transparent]
            transition-transform duration-500
            ease-[cubic-bezier(0.22,1,0.36,1)]
            ${
              menuOpen
                ? "translate-x-0"
                : "-translate-x-full"
            }
            max-[380px]:px-[10px]
          `}
        >

          {/* SIDEBAR LOGO */}
          <div
            className="
              mb-[30px] flex w-full items-center
              border-b border-white/15 pb-[22px]
            "
          >
            <Link
              to="/"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className="
                inline-flex flex-nowrap items-center
                whitespace-nowrap text-[13px]
                font-bold leading-none text-[#FAF9F6]
              "
            >
              PRIME
              <span className="ml-[3px] text-[#B69A70]">
                ESTATES.
              </span>
            </Link>
          </div>

          {/* SIDEBAR LINKS */}
          <div className="flex flex-col">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
                className={mobileLinkClass}
              >
                <span className="min-w-0 font-medium">
                  {link.name}
                </span>

                <ArrowUpRight
                  size={16}
                  className="
                    shrink-0 transition-transform duration-300
                    group-hover:translate-x-[3px]
                    group-hover:-translate-y-[3px]
                  "
                />
              </NavLink>
            ))}
          </div>

          {/* SIDEBAR CTA */}
          <Link
            to="/contact"
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
            className="
              mt-8 flex items-center justify-center gap-2
              border border-[#B69A70]
              bg-[#B69A70] px-3 py-3
              text-center text-[11px] font-semibold
              text-[#17252B] transition-colors
              hover:bg-[#E8E1D5]
            "
          >
            LET'S TALK
            <ArrowUpRight size={14} />
          </Link>

          {/* SIDEBAR FOOTER */}
          <div
            className="
              mt-auto flex flex-col gap-[7px]
              border-t border-white/15 pt-[22px]
              text-[10px] tracking-[1px]
              text-[#B69A70]
            "
          >
            <span>PRIME ESTATES</span>
            <span>Luxury Living.</span>
          </div>

        </aside>
      </div>
    </>
  );
};

export default Navbar;
