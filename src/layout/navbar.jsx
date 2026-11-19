
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#home", label: "Home", id: "home" },
  { href: "#about", label: "About", id: "about" },
  { href: "#projects", label: "Projects", id: "projects" },
  { href: "#experience", label: "Experience", id: "experience" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navbarRef = useRef(null);

  // Detect scrolling and active section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const currentPosition = 160;
      let current = "home";

      navLinks.forEach((link) => {
        const section = document.getElementById(link.id);

        if (
          section &&
          section.getBoundingClientRect().top <= currentPosition
        ) {
          current = link.id;
        }
      });

      setActiveSection(current);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close menu by clicking outside or pressing Escape
  useEffect(() => {
    if (!menuOpen) return;

    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  return (
    <header
      ref={navbarRef}
      className={`
        fixed top-0 left-0 right-0
        z-[100] w-full
        transition-all duration-300

        ${
          isScrolled || menuOpen
            ? "bg-[#071B20]/95 backdrop-blur-xl border-b border-[#20B2A6]/20 py-3"
            : "bg-[#071B20]/40 backdrop-blur-md py-4"
        }
      `}
    >
      {/* Top Navbar */}
      <nav
        className="
          container mx-auto
          flex items-center justify-between
          px-5 sm:px-8 lg:px-10
        "
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="
            text-2xl font-extrabold
            tracking-tight text-white
            transition-all duration-300
            hover:scale-105
          "
        >
          VS<span className="text-[#20B2A6]">.</span>
        </a>

        {/* Three-line Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="portfolio-menu"
          className="
            flex h-11 w-11
            items-center justify-center
            rounded-xl
            border border-[#20B2A6]/40
            bg-[#20B2A6]/10
            text-[#20B2A6]
            transition-all duration-300

            hover:bg-[#20B2A6]/20
            hover:border-[#20B2A6]
            hover:shadow-[0_0_25px_rgba(32,178,166,0.3)]

            active:scale-90
            focus-visible:outline-2
            focus-visible:outline-[#20B2A6]
          "
        >
          {menuOpen ? (
            <X className="h-6 w-6 transition-all duration-300" />
          ) : (
            <Menu className="h-6 w-6 transition-all duration-300" />
          )}
        </button>
      </nav>

      {/* Expandable Original-Style Navigation */}
      <div
        id="portfolio-menu"
        inert={!menuOpen}
        className={`
          absolute left-0 right-0 top-full
          flex justify-center
          px-4 pt-4

          transition-all duration-300 ease-out

          ${
            menuOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible pointer-events-none -translate-y-3 opacity-0"
          }
        `}
      >
        <div
          className="
            glass-strong
            w-full max-w-sm
            rounded-2xl
            border border-[#20B2A6]/25
            bg-[#071B20]/95
            p-2
            shadow-[0_15px_45px_rgba(0,0,0,0.4)]
            backdrop-blur-xl

            md:w-auto md:max-w-none
            md:rounded-full
          "
        >
          <nav
            aria-label="Portfolio sections"
            className="
              flex flex-col items-stretch
              gap-1
              md:flex-row md:items-center
            "
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={
                    isActive ? "location" : undefined
                  }
                  className={`
                    rounded-full
                    px-5 py-3
                    text-sm font-medium
                    text-center
                    transition-all duration-300

                    hover:-translate-y-0.5

                    ${
                      isActive
                        ? "bg-[#20B2A6]/20 text-[#20B2A6] shadow-[0_0_20px_rgba(32,178,166,0.1)]"
                        : "text-white/70 hover:bg-[#20B2A6]/10 hover:text-white"
                    }
                  `}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};
