import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  ChevronDown,
  Eye,
  X,
  ZoomIn,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

// ======================================
// CONFIGURATION
// ======================================

const PROFILE_IMAGE = "/profile-photo.jpg";
const RESUME_PATH = "/Vishu_Sohi_Resume.pdf";

// ======================================
// SKILLS
// ======================================

const skills = [
  "Python",
  "SQL",
  "React",
  "JavaScript",
  "TypeScript",
  "PostgreSQL",
  "Power BI",
  "Machine Learning",
  "Pandas",
  "Scikit-learn",
  "Docker",
  "Git",
  "GitHub",
  "Data Analytics",
  "Tailwind CSS",
  "Snowflake",
  "DBT",
  "Cloud Computing"
];

// ======================================
// SOCIAL LINKS
// ======================================

const socialLinks = [
  {
    icon: FaGithub,
    label: "GitHub",
    href: "https://github.com/vishusinghsohi",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vishusohi/",
  },
];

// ======================================
// REUSABLE SCROLL ARROW
// ======================================

export const NextSectionArrow = ({
  targetId,
  currentId,
  label = "Scroll to next section",
}) => {
  const [pressed, setPressed] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleScroll = () => {
    setPressed(true);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      let target = document.getElementById(targetId);

      if (!target && currentId) {
        const current = document.getElementById(currentId);
        target = current?.nextElementSibling;
      }

      if (target) {
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        target.scrollIntoView({
          behavior: reduceMotion ? "instant" : "smooth",
          block: "start",
        });
      }

      setPressed(false);
      timerRef.current = null;
    }, 180);
  };

  return (
    <button
      type="button"
      onClick={handleScroll}
      aria-label={label}
      title={label}
      className="
        group flex flex-col items-center
        gap-2 text-white/65
        transition-colors duration-300
        hover:text-[#20B2A6]
        focus-visible:outline-2
        focus-visible:outline-[#20B2A6]
        rounded-xl
      "
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.25em] sm:text-xs">
        Scroll
      </span>

      <span
        className={`
          flex h-11 w-11 items-center justify-center
          rounded-full border border-[#20B2A6]/40
          bg-[#20B2A6]/10
          backdrop-blur-md
          transition-all duration-200
          group-hover:border-[#20B2A6]
          group-hover:bg-[#20B2A6]/20
          group-hover:shadow-[0_0_25px_rgba(32,178,166,0.4)]
          group-active:scale-90
          ${
            pressed
              ? "scale-90 bg-[#20B2A6]/30"
              : "scale-100"
          }
        `}
      >
        <ChevronDown
          className="
            h-5 w-5 text-[#20B2A6]
            transition-transform duration-300
            group-hover:translate-y-1
          "
        />
      </span>
    </button>
  );
};

// ======================================
// SKILLS MARQUEE
// ======================================

const SkillsMarquee = () => {
  return (
    <div className="mt-8 w-full lg:mt-10">
      <p className="mb-4 text-center text-xs font-medium text-white/65 sm:text-sm">
        Technologies I work with
      </p>

      <div
        className="
          skills-marquee
          relative w-full overflow-hidden
          py-2
        "
        aria-label="Technologies I work with"
      >
        {/* Left Gradient */}
        <div
          className="
            pointer-events-none
            absolute inset-y-0 left-0 z-10
            w-10 bg-gradient-to-r
            from-background to-transparent
            sm:w-24
          "
        />

        {/* Right Gradient */}
        <div
          className="
            pointer-events-none
            absolute inset-y-0 right-0 z-10
            w-10 bg-gradient-to-l
            from-background to-transparent
            sm:w-24
          "
        />

        {/* Animated Track */}
        <div className="skills-marquee-track flex w-max items-center">

          {/* First Group */}
          <div className="flex shrink-0 items-center">
            {skills.map((skill) => (
              <div
                key={`first-${skill}`}
                className="group shrink-0 px-6 py-3 sm:px-9"
              >
                <span
                  className="
                    whitespace-nowrap
                    text-base font-semibold
                    text-white/65
                    transition-colors duration-300
                    group-hover:text-[#20B2A6]
                    sm:text-lg xl:text-xl
                  "
                >
                  {skill}
                </span>
              </div>
            ))}
          </div>

          {/* Second Group - Seamless Loop */}
          <div
            className="flex shrink-0 items-center"
            aria-hidden="true"
          >
            {skills.map((skill) => (
              <div
                key={`second-${skill}`}
                className="group shrink-0 px-6 py-3 sm:px-9"
              >
                <span
                  className="
                    whitespace-nowrap
                    text-base font-semibold
                    text-white/65
                    transition-colors duration-300
                    group-hover:text-[#20B2A6]
                    sm:text-lg xl:text-xl
                  "
                >
                  {skill}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

// ======================================
// HERO COMPONENT
// ======================================

export const Hero = () => {
  const [photoOpen, setPhotoOpen] = useState(false);

  const profileButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  // ======================================
  // PROFILE MODAL EFFECTS
  // ======================================

  useEffect(() => {
    if (!photoOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setPhotoOpen(false);
      }

      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      profileButtonRef.current?.focus();
    };
  }, [photoOpen]);

  return (
    <section
      id="home"
      className="
        relative isolate flex
        min-h-[100svh] w-full flex-col
        overflow-hidden bg-background
        text-white
      "
    >
      {/* ======================================
          BACKGROUND
      ====================================== */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <img
          src="/Hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-40"
        />

        <div
          className="
            absolute inset-0
            bg-gradient-to-b
            from-background/40
            via-background/75
            to-background
          "
        />
      </div>

      {/* ======================================
          ANIMATED GREEN PARTICLES
      ====================================== */}

      <div
        className="
          pointer-events-none
          absolute inset-0 overflow-hidden
        "
        aria-hidden="true"
      >
        {Array.from({ length: 24 }, (_, i) => (
          <div
            key={i}
            className="
              absolute h-1.5 w-1.5
              rounded-full opacity-50
            "
            style={{
              backgroundColor: "#20B2A6",
              left: `${(i * 37.7) % 100}%`,
              top: `${(i * 23.3) % 100}%`,
              animation: `slow-drift ${
                15 + ((i * 7) % 20)
              }s ease-in-out infinite`,
              animationDelay: `${(i * 3) % 5}s`,
            }}
          />
        ))}
      </div>

      {/* ======================================
          MAIN CONTENT
      ====================================== */}

      <div
        className="
          relative z-10 mx-auto
          flex w-full max-w-7xl
          flex-1 flex-col justify-center
          px-5 pt-24 pb-4
          sm:px-8 sm:pt-28
          lg:px-10 lg:pt-24
          xl:pt-28
        "
      >
        {/* HERO GRID */}
        <div
          className="
            grid grid-cols-1 items-center
            gap-10
            lg:grid-cols-2 lg:gap-8
          "
        >
          {/* ======================================
              LEFT COLUMN
          ====================================== */}

          <div className="min-w-0 space-y-5 lg:space-y-6">

            {/* Status Badge */}
            <div className="animate-fade-in">
              <span
                className="
                  inline-flex max-w-full flex-wrap
                  items-center gap-2
                  rounded-full
                  border border-[#20B2A6]/25
                  bg-[#20B2A6]/10
                  px-4 py-2
                  text-xs font-medium
                  text-[#20B2A6]
                  backdrop-blur-md
                  sm:text-sm
                "
              >
                <span
                  className="
                    h-2 w-2 shrink-0
                    rounded-full bg-[#20B2A6]
                    animate-pulse
                  "
                />
                Computer Science Student • Open to Internships
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1
                className="
                  animate-fade-in
                  animation-delay-100
                  text-[clamp(2.1rem,5vw,4.5rem)]
                  font-bold leading-[1.06]
                  tracking-tight
                "
              >
                Crafting{" "}
                <span className="text-[#20B2A6] glow-text">
                  digital
                </span>
                <br />
                experiences with
                <br />
                <span className="font-serif italic font-normal text-white">
                  precision.
                </span>
              </h1>

              <p
                className="
                  max-w-xl
                  text-sm leading-relaxed
                  text-white/75
                  animate-fade-in
                  animation-delay-200
                  sm:text-base xl:text-lg
                "
              >
                Hi, I'm Vishu Sohi — a Computer Science
                student passionate about software development,
                data analytics, and machine learning.
                I enjoy transforming complex problems into
                practical solutions through technology.
              </p>
            </div>

            {/* ======================================
                ACTION BUTTONS
            ====================================== */}

            <div
              className="
                flex flex-wrap items-center
                gap-3 pt-1
                animate-fade-in
                animation-delay-300
              "
            >
              {/* CONTACT BUTTON */}
              <a
                href="#contact"
                className="
                  group inline-flex min-h-12
                  items-center justify-center
                  gap-3 rounded-xl
                  bg-[#20B2A6]
                  px-6 py-3
                  text-sm font-semibold
                  text-[#06191B]
                  shadow-[0_4px_20px_rgba(32,178,166,0.2)]
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-[#2CCABB]
                  hover:shadow-[0_10px_32px_rgba(32,178,166,0.35)]
                  active:scale-95
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#20B2A6]
                  sm:text-base
                "
              >
                Contact Me

                <ArrowRight
                  className="
                    h-5 w-5
                    transition-transform duration-300
                    group-hover:translate-x-1
                  "
                />
              </a>

              {/* VIEW RESUME BUTTON */}
              <a
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View resume in a new tab"
                className="
                  group relative inline-flex
                  min-h-12 items-center justify-center
                  gap-3 overflow-hidden
                  rounded-xl
                  border border-[#20B2A6]/50
                  bg-[#20B2A6]/10
                  px-6 py-3
                  text-sm font-semibold
                  text-white backdrop-blur-md
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-[#20B2A6]
                  hover:bg-[#20B2A6]/20
                  hover:shadow-[0_10px_32px_rgba(32,178,166,0.28)]
                  active:scale-95
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#20B2A6]
                  sm:text-base
                "
              >
                {/* Animated Shine */}
                <span
                  className="
                    pointer-events-none
                    absolute inset-0
                    -translate-x-full
                    bg-gradient-to-r
                    from-transparent
                    via-white/10
                    to-transparent
                    transition-transform duration-700
                    group-hover:translate-x-full
                  "
                />

                <Eye
                  className="
                    relative h-5 w-5
                    text-[#20B2A6]
                    transition-transform duration-300
                    group-hover:scale-110
                  "
                />

                <span className="relative">
                  View Resume
                </span>

                <ArrowRight
                  className="
                    relative h-4 w-4
                    text-[#20B2A6]
                    transition-transform duration-300
                    group-hover:translate-x-1
                  "
                />
              </a>
            </div>

            {/* ======================================
                SOCIAL LINKS
            ====================================== */}

            <div
              className="
                flex items-center gap-4
                animate-fade-in
                animation-delay-400
              "
            >
              <span className="text-sm text-white/60">
                Follow me:
              </span>

              {socialLinks.map((social) => {
                const SocialIcon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="
                      flex h-10 w-10
                      items-center justify-center
                      rounded-full
                      border border-white/10
                      bg-white/5 text-white/85
                      backdrop-blur-md
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:border-[#20B2A6]/60
                      hover:bg-[#20B2A6]/15
                      hover:text-[#20B2A6]
                      hover:shadow-[0_5px_20px_rgba(32,178,166,0.2)]
                    "
                  >
                    <SocialIcon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>

          </div>

          {/* ======================================
              RIGHT COLUMN - PROFILE PHOTO
          ====================================== */}

          <div
            className="
              relative flex w-full
              items-center justify-center
              animate-fade-in
              animation-delay-300
            "
          >
            <div
              className="
                relative w-full
                max-w-[280px]
                sm:max-w-[350px]
                lg:max-w-[350px]
                xl:max-w-[410px]
              "
            >
              {/* Background Glow */}
              <div
                className="
                  pointer-events-none
                  absolute -inset-3
                  rounded-3xl
                  bg-gradient-to-br
                  from-[#20B2A6]/25
                  via-transparent
                  to-[#20B2A6]/10
                  blur-2xl
                "
              />

              {/* Profile Card */}
              <div
                className="
                  relative rounded-3xl
                  border border-white/10
                  bg-white/5 p-2
                  backdrop-blur-lg
                  shadow-2xl
                  transition-all duration-500
                  hover:border-[#20B2A6]/40
                  hover:shadow-[0_15px_50px_rgba(32,178,166,0.18)]
                "
              >
                {/* CLICKABLE PROFILE IMAGE */}
                <button
                  ref={profileButtonRef}
                  type="button"
                  onClick={() => setPhotoOpen(true)}
                  aria-label="Enlarge profile picture"
                  className="
                    group relative block
                    w-full cursor-zoom-in
                    overflow-hidden rounded-2xl
                    focus-visible:outline-2
                    focus-visible:outline-[#20B2A6]
                  "
                >
                  <img
                    src={PROFILE_IMAGE}
                    alt="Vishu Sohi"
                    className="
                      h-[220px] w-full
                      rounded-2xl object-cover
                      object-[center_25%]
                      sm:h-[310px]
                      lg:h-[min(46svh,410px)]
                      transition-transform duration-500
                      group-hover:scale-105
                    "
                  />

                  {/* Hover Overlay */}
                  <div
                    className="
                      pointer-events-none
                      absolute inset-0
                      flex items-center justify-center
                      bg-black/0 opacity-0
                      transition-all duration-300
                      group-hover:bg-black/35
                      group-hover:opacity-100
                      group-focus-visible:opacity-100
                    "
                  >
                    <span
                      className="
                        flex items-center gap-2
                        rounded-full
                        border border-white/30
                        bg-black/60
                        px-4 py-2
                        text-sm font-medium text-white
                        backdrop-blur-md
                      "
                    >
                      <ZoomIn className="h-4 w-4" />
                      Click to Zoom
                    </span>
                  </div>
                </button>

                {/* OPPORTUNITY BADGE */}
                <div
                  className="
                    pointer-events-none
                    absolute -bottom-4 -right-2
                    flex items-center gap-2
                    rounded-xl
                    border border-white/10
                    bg-[#0D2225]/90
                    px-3 py-2.5
                    text-xs font-medium text-white
                    shadow-xl backdrop-blur-xl
                    sm:right-0 sm:px-4 sm:text-sm
                  "
                >
                  <span
                    className="
                      h-2.5 w-2.5
                      rounded-full bg-green-500
                      animate-pulse
                    "
                  />
                  Open to Opportunities
                </div>

                {/* STUDENT BADGE */}
                <div
                  className="
                    pointer-events-none
                    absolute -left-3 -top-3
                    rounded-xl
                    border border-white/10
                    bg-[#0D2225]/90
                    px-3 py-2
                    shadow-xl backdrop-blur-xl
                  "
                >
                  <p className="text-lg font-bold text-[#20B2A6]">
                    CS
                  </p>

                  <p className="text-[10px] text-white/65">
                    Student
                  </p>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* ======================================
            SLOW SKILLS MARQUEE
        ====================================== */}

        <SkillsMarquee />

      </div>

      {/* ======================================
          SCROLL TO ABOUT
      ====================================== */}

      <div
        className="
          relative z-20
          flex justify-center
          pb-5 pt-3
          sm:pb-6
        "
      >
        <NextSectionArrow
          targetId="about"
          currentId="home"
          label="Scroll to About section"
        />
      </div>

      {/* ======================================
          PROFILE PHOTO ZOOM MODAL
      ====================================== */}

      {photoOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged profile picture"
            onClick={() => setPhotoOpen(false)}
            className="
              fixed inset-0 z-[9999]
              flex items-center justify-center
              bg-black/90
              p-4 backdrop-blur-xl
              sm:p-8
            "
          >
            {/* Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setPhotoOpen(false)}
              aria-label="Close enlarged picture"
              className="
                absolute right-5 top-5 z-20
                flex h-11 w-11
                items-center justify-center
                rounded-full
                border border-white/20
                bg-white/10 text-white
                transition-all duration-300
                hover:rotate-90
                hover:border-[#20B2A6]
                hover:bg-[#20B2A6]/20
                focus-visible:outline-2
                focus-visible:outline-[#20B2A6]
              "
            >
              <X className="h-6 w-6" />
            </button>

            {/* Large Photo */}
            <div
              onClick={(event) => event.stopPropagation()}
              className="
                profile-zoom-enter
                relative flex max-h-full max-w-5xl
                items-center justify-center
                rounded-2xl
                border border-[#20B2A6]/30
                bg-[#0D2225]
                p-2
                shadow-[0_0_70px_rgba(32,178,166,0.2)]
              "
            >
              <img
                src={PROFILE_IMAGE}
                alt="Enlarged portrait of Vishu Sohi"
                className="
                  block max-h-[85dvh]
                  max-w-full w-auto
                  rounded-xl object-contain
                "
              />
            </div>

            <p
              className="
                pointer-events-none
                absolute bottom-5 left-0 right-0
                text-center text-xs text-white/50
              "
            >
              Click outside or press ESC to close
            </p>
          </div>,
          document.body
        )}

    </section>
  );
};
