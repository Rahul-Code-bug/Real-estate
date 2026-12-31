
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
  const menuRef = useRef(null);
  const timelineRef = useRef(null);
  const isClosing = useRef(false);

  // Navbar entrance and scroll effect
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
        }
      );
    }, navRef);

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

  // Sidebar opening animation
  useEffect(() => {
    if (!menuOpen || !menuRef.current) return;

    const menu = menuRef.current;
    const menuLinks = menu.querySelectorAll(".mobile-menu-link");

    timelineRef.current?.kill();

    const tl = gsap.timeline();

    timelineRef.current = tl;

    tl.fromTo(
      menu,
      { xPercent: -100 },
      {
        xPercent: 0,
        duration: 0.55,
        ease: "power3.out",
      }
    );

    tl.fromTo(
      menuLinks,
      {
        x: -15,
        opacity: 0,
      },
      {
        x: 0,
        opacity: 1,
        duration: 0.35,
        stagger: 0.08,
        ease: "power2.out",
      },
      "-=0.25"
    );

    return () => {
      tl.kill();
    };
  }, [menuOpen]);

  // Close sidebar
  const closeMenu = () => {
    if (!menuRef.current || isClosing.current) return;

    isClosing.current = true;
    timelineRef.current?.kill();

    gsap.to(menuRef.current, {
      xPercent: -100,
      duration: 0.4,
      ease: "power3.in",
      onComplete: () => {
        setMenuOpen(false);
        isClosing.current = false;
      },
    });
  };

  // Toggle sidebar
  const toggleMenu = () => {
    if (menuOpen) {
      closeMenu();
    } else {
      isClosing.current = false;
      setMenuOpen(true);
    }
  };

  // Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && menuOpen) {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  return (
    <header
      ref={navRef}
      className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
    >
      <nav className="nav-container">

        {/* Brand Logo */}
        <Link
          to="/"
          className={`nav-logo ${menuOpen ? "logo-hidden" : ""}`}
          onClick={menuOpen ? closeMenu : undefined}
        >
          PRIME<span>ESTATES.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="nav-links">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/"}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link to="/contact" className="nav-cta">
          <span>Let's Talk</span>
          <ArrowUpRight size={17} className="cta-arrow" />
        </Link>

        {/* Mobile Toggle */}
        <button
          type="button"
          className={`nav-menu-btn ${menuOpen ? "menu-btn-open" : ""}`}
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </nav>

      {/* Mobile Sidebar */}
      {menuOpen && (
        <aside
          id="mobile-navigation"
          ref={menuRef}
          className="mobile-menu"
          aria-label="Mobile navigation"
        >
          {/* Sidebar Brand */}
          <div className="mobile-menu-header">
            <Link
              to="/"
              className="sidebar-logo"
              onClick={closeMenu}
            >
              PRIME<span>ESTATES.</span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="mobile-menu-links">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                className="mobile-menu-link"
              >
                <span className="menu-link-name">
                  {link.name}
                </span>

                <ArrowUpRight
                  size={16}
                  className="menu-arrow"
                />
              </NavLink>
            ))}
          </div>

          {/* Sidebar Footer */}
          <div className="mobile-menu-footer">
            <span>PRIME ESTATES</span>
            <span>Luxury Living.</span>
          </div>
        </aside>
      )}
    </header>
  );
};

export default Navbar;
