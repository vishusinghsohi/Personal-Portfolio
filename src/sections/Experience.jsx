
import {
  BriefcaseBusiness,
  Users,
  Award,
  CalendarDays,
  MapPin,
  ExternalLink,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

import { NextSectionArrow } from "@/sections/Hero";

// ========================================
// EXPERIENCE DATA
// ========================================

const experiences = [
  {
    id: 1,
    role: "Operation Technician",
    company: "PepsiCo Foods Canada",
    location: "Kentville, Nova Scotia",
    duration: "Jun 2024 – Present",
    type: "Professional Experience",
    current: true,
    icon: BriefcaseBusiness,
    website: "",

    description:
      "Contributing to safe and efficient production operations in a fast-paced manufacturing environment.",

    achievements: [
      "Followed WHMIS, PPE, food-safety, and sanitation procedures, maintaining a zero-incident safety record.",
      "Coordinated with teams of 6+ employees across shifts to meet production deadlines and sanitation schedules.",
    ],

    skills: [
      "Teamwork",
      "Workplace Safety",
      "Communication",
      "Time Management",
      "Operations",
    ],
  },

  {
    id: 2,
    role: "Student Team Member",
    company: "Acadia LaunchBox",
    location: "Wolfville, Nova Scotia",
    duration: "Start Month Year – Present",
    type: "Innovation & Collaboration",
    current: true,
    icon: Users,
    website: "https://launchbox.acadiau.ca/",

    description:
      "Contributing to student-led innovation and entrepreneurship initiatives through research, collaboration, and practical problem-solving.",

    achievements: [
      "Collaborate with multidisciplinary student teams to explore innovative ideas, address business challenges, and develop practical solutions.",
      "Contribute to research, brainstorming, and problem-solving activities supporting entrepreneurship and student-led initiatives.",
      "Strengthen teamwork, communication, and analytical thinking through collaboration with students, mentors, and industry professionals.",
    ],

    skills: [
      "Team Collaboration",
      "Research",
      "Problem Solving",
      "Analytical Thinking",
      "Communication",
      "Innovation",
    ],
  },
];

// ========================================
// CERTIFICATIONS
// ========================================

const certifications = [
  {
    id: 1,
    title: "Introduction to Data Analysis Using Python",
    issuer: "Google · Coursera",
    issued: "November 15, 2026",
    icon: Award,
    credentialUrl:
      "https://coursera.org/verify/SE0UH79X6XQL",
  },
];

// ========================================
// EXPERIENCE CARD
// ========================================

const ExperienceCard = ({ experience }) => {
  const Icon = experience.icon;

  return (
    <div className="relative pl-9 sm:pl-12">

      {/* Timeline Dot */}
      <div
        className="
          absolute left-0 top-8 z-10
          flex h-8 w-8 items-center justify-center
          rounded-full
          border border-[#20B2A6]/50
          bg-[#0D282B]
          shadow-[0_0_20px_rgba(32,178,166,0.15)]
        "
      >
        <div className="h-3 w-3 rounded-full bg-[#20B2A6]" />
      </div>

      {/* Experience Card */}
      <article
        className="
          group relative overflow-hidden
          rounded-2xl
          border border-white/10
          bg-white/5
          p-5 backdrop-blur-lg
          transition-all duration-300
          hover:-translate-y-1
          hover:border-[#20B2A6]/50
          hover:bg-[#20B2A6]/5
          hover:shadow-[0_15px_45px_rgba(32,178,166,0.12)]
          sm:p-7
        "
      >
        {/* Background Glow */}
        <div
          className="
            pointer-events-none absolute
            -right-20 -top-20
            h-48 w-48 rounded-full
            bg-[#20B2A6]/5 blur-3xl
            transition-all duration-500
            group-hover:bg-[#20B2A6]/10
          "
        />

        <div className="relative z-10">

          {/* Card Header */}
          <div className="mb-5 flex flex-wrap items-start justify-between gap-4">

            <div className="flex min-w-0 items-center gap-4">

              {/* Role Icon */}
              <div
                className="
                  flex h-12 w-12 shrink-0
                  items-center justify-center
                  rounded-xl
                  border border-[#20B2A6]/25
                  bg-[#20B2A6]/10
                  transition-all duration-300
                  group-hover:scale-110
                  group-hover:border-[#20B2A6]/50
                "
              >
                <Icon className="h-6 w-6 text-[#20B2A6]" />
              </div>

              {/* Role */}
              <div className="min-w-0">
                <span
                  className="
                    text-xs font-medium
                    uppercase tracking-wider
                    text-[#20B2A6]
                  "
                >
                  {experience.type}
                </span>

                <h3
                  className="
                    mt-1 text-lg font-bold text-white
                    transition-colors duration-300
                    group-hover:text-[#20B2A6]
                    sm:text-xl
                  "
                >
                  {experience.role}
                </h3>
              </div>
            </div>

            {/* Current Badge */}
            {experience.current && (
              <span
                className="
                  inline-flex items-center gap-2
                  rounded-full
                  border border-green-500/30
                  bg-green-500/10
                  px-3 py-1.5
                  text-xs font-medium text-green-400
                "
              >
                <span
                  className="
                    h-2 w-2 rounded-full
                    bg-green-400 animate-pulse
                  "
                />
                Current
              </span>
            )}
          </div>

          {/* Company */}
          <h4 className="mb-3 text-base font-semibold text-white/90">
            {experience.company}
          </h4>

          {/* Date & Location */}
          <div className="mb-5 flex flex-wrap gap-x-5 gap-y-2">

            <span className="inline-flex items-center gap-2 text-sm text-white/55">
              <CalendarDays className="h-4 w-4 shrink-0 text-[#20B2A6]" />
              {experience.duration}
            </span>

            <span className="inline-flex items-center gap-2 text-sm text-white/55">
              <MapPin className="h-4 w-4 shrink-0 text-[#20B2A6]" />
              {experience.location}
            </span>
          </div>

          {/* Description */}
          <p
            className="
              mb-5 text-sm leading-relaxed
              text-white/70 sm:text-base
            "
          >
            {experience.description}
          </p>

          {/* Achievements */}
          <div className="mb-6 space-y-3">

            {experience.achievements.map((achievement) => (
              <div
                key={achievement}
                className="flex items-start gap-3"
              >
                <CheckCircle2
                  className="
                    mt-0.5 h-4 w-4 shrink-0
                    text-[#20B2A6]
                  "
                />

                <p className="text-sm leading-relaxed text-white/65">
                  {achievement}
                </p>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div
            className="
              flex flex-wrap gap-2
              border-t border-white/10 pt-5
            "
          >
            {experience.skills.map((skill) => (
              <span
                key={skill}
                className="
                  rounded-full
                  border border-white/10
                  bg-white/5
                  px-3 py-1.5
                  text-xs font-medium text-white/65
                  transition-all duration-300
                  hover:border-[#20B2A6]/50
                  hover:bg-[#20B2A6]/10
                  hover:text-[#20B2A6]
                "
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Company Website Button */}
          {experience.website && (
            <div className="mt-6">

              <a
                href={experience.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${experience.company} website`}
                className="
                  group/link inline-flex
                  max-w-full items-center
                  justify-center gap-3
                  rounded-xl
                  border border-[#20B2A6]/40
                  bg-[#20B2A6]/10
                  px-5 py-3
                  text-sm font-semibold text-white
                  transition-all duration-300

                  hover:-translate-y-1
                  hover:border-[#20B2A6]
                  hover:bg-[#20B2A6]/20
                  hover:shadow-[0_8px_28px_rgba(32,178,166,0.25)]

                  active:scale-95

                  focus-visible:outline-2
                  focus-visible:outline-[#20B2A6]
                "
              >
                <ExternalLink
                  className="h-4 w-4 shrink-0 text-[#20B2A6]"
                />

                <span>
                  Visit LaunchBox Website
                </span>

                <ArrowUpRight
                  className="
                    h-4 w-4 shrink-0 text-[#20B2A6]
                    transition-transform duration-300
                    group-hover/link:translate-x-1
                    group-hover/link:-translate-y-1
                  "
                />
              </a>
            </div>
          )}

        </div>
      </article>
    </div>
  );
};

// ========================================
// CERTIFICATION CARD
// ========================================

const CertificationCard = ({ certificate }) => {
  const Icon = certificate.icon;

  return (
    <article
      className="
        group relative overflow-hidden
        rounded-2xl
        border border-[#20B2A6]/20

        bg-gradient-to-br
        from-[#20B2A6]/10
        via-white/5
        to-transparent

        p-5 backdrop-blur-lg
        transition-all duration-300

        hover:-translate-y-1
        hover:border-[#20B2A6]/50
        hover:shadow-[0_12px_40px_rgba(32,178,166,0.15)]

        sm:p-7
      "
    >
      {/* Background Glow */}
      <div
        className="
          pointer-events-none absolute
          -right-16 -top-16
          h-40 w-40 rounded-full
          bg-[#20B2A6]/10 blur-3xl
        "
      />

      <div
        className="
          relative z-10 flex
          flex-col gap-5
          sm:flex-row sm:items-start
        "
      >
        {/* Certificate Icon */}
        <div
          className="
            flex h-16 w-16 shrink-0
            items-center justify-center
            rounded-2xl
            border border-[#20B2A6]/30
            bg-[#20B2A6]/15
            transition-all duration-300
            group-hover:scale-105
          "
        >
          <Icon className="h-8 w-8 text-[#20B2A6]" />
        </div>

        {/* Certificate Details */}
        <div className="min-w-0 flex-1">

          <span
            className="
              text-xs font-medium
              uppercase tracking-widest
              text-[#20B2A6]
            "
          >
            Verified Certification
          </span>

          <h4
            className="
              mt-2 text-lg font-bold
              leading-snug text-white
              sm:text-xl
            "
          >
            {certificate.title}
          </h4>

          <p className="mt-2 text-sm text-white/70">
            {certificate.issuer}
          </p>

          {/* Issued Date */}
          <div
            className="
              mt-3 flex items-center
              gap-2 text-xs text-white/55
            "
          >
            <CalendarDays className="h-4 w-4 text-[#20B2A6]" />
            Issued {certificate.issued}
          </div>

          {/* Verified Certificate Link */}
          {certificate.credentialUrl && (
            <div className="mt-6">

              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View and verify ${certificate.title}`}
                className="
                  group/link relative inline-flex
                  max-w-full items-center justify-center
                  gap-3 overflow-hidden
                  rounded-xl
                  border border-[#20B2A6]/40
                  bg-[#20B2A6]/10
                  px-5 py-3
                  text-sm font-semibold text-white
                  transition-all duration-300

                  hover:-translate-y-1
                  hover:border-[#20B2A6]
                  hover:bg-[#20B2A6]/20
                  hover:shadow-[0_8px_28px_rgba(32,178,166,0.25)]

                  active:scale-95

                  focus-visible:outline-2
                  focus-visible:outline-[#20B2A6]
                "
              >
                {/* Animated Shine */}
                <span
                  className="
                    pointer-events-none absolute inset-0
                    -translate-x-full
                    bg-gradient-to-r
                    from-transparent via-white/10
                    to-transparent
                    transition-transform duration-700
                    group-hover/link:translate-x-full
                  "
                />

                <ExternalLink
                  className="
                    relative h-4 w-4 shrink-0
                    text-[#20B2A6]
                  "
                />

                <span className="relative">
                  View Certificate
                </span>

                <ArrowUpRight
                  className="
                    relative h-4 w-4 shrink-0
                    text-[#20B2A6]
                    transition-transform duration-300
                    group-hover/link:translate-x-1
                    group-hover/link:-translate-y-1
                  "
                />
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

// ========================================
// MAIN EXPERIENCE SECTION
// ========================================

export const Experience = () => {
  return (
    <section
      id="experience"
      className="
        relative flex min-h-[100svh]
        w-full flex-col overflow-hidden
        bg-background scroll-mt-20
      "
    >
      {/* Background Glow 1 */}
      <div
        className="
          pointer-events-none absolute
          right-0 top-1/4
          h-96 w-96 rounded-full
          bg-[#20B2A6]/5 blur-3xl
        "
      />

      {/* Background Glow 2 */}
      <div
        className="
          pointer-events-none absolute
          bottom-1/4 left-0
          h-72 w-72 rounded-full
          bg-[#20B2A6]/5 blur-3xl
        "
      />

      {/* Main Content */}
      <div
        className="
          container relative z-10
          mx-auto w-full flex-1
          px-5 pt-24 pb-8
          sm:px-8
          lg:px-10 lg:pt-28
        "
      >
        {/* Section Header */}
        <div
          className="
            mx-auto mb-12
            max-w-3xl text-center
          "
        >
          <span
            className="
              text-xs font-medium uppercase
              tracking-widest text-[#20B2A6]
              sm:text-sm
            "
          >
            My Journey
          </span>

          <h2
            className="
              mt-4 mb-5
              text-3xl font-bold
              leading-tight
              text-secondary-foreground
              sm:text-4xl
              lg:text-5xl
            "
          >
            Experience &{" "}
            <span
              className="
                font-serif italic
                font-normal text-white
              "
            >
              Certifications.
            </span>
          </h2>

          <p
            className="
              mx-auto max-w-2xl
              text-sm leading-relaxed
              text-muted-foreground
              sm:text-base
            "
          >
            Building practical experience through
            professional work, collaborative innovation,
            and continuous learning.
          </p>
        </div>

        {/* EXPERIENCE TIMELINE */}
        <div className="mx-auto max-w-4xl">

          {/* Experience Heading */}
          <div className="mb-8 flex items-center gap-3">
            <BriefcaseBusiness className="h-5 w-5 text-[#20B2A6]" />

            <h3
              className="
                text-xl font-bold text-white
                sm:text-2xl
              "
            >
              Experience
            </h3>
          </div>

          <div className="relative">

            {/* Timeline Line */}
            <div
              className="
                absolute bottom-0 left-[15px] top-0
                w-px
                bg-gradient-to-b
                from-[#20B2A6]/70
                via-[#20B2A6]/30
                to-transparent
              "
            />

            {/* Experience Cards */}
            <div className="space-y-8">
              {experiences.map((experience) => (
                <ExperienceCard
                  key={experience.id}
                  experience={experience}
                />
              ))}
            </div>

          </div>
        </div>

        {/* CERTIFICATIONS SECTION */}
        <div className="mx-auto mt-16 max-w-4xl">

          {/* Certification Header */}
          <div className="mb-8 flex items-center gap-3">

            <Award className="h-6 w-6 text-[#20B2A6]" />

            <div>
              <h3
                className="
                  text-xl font-bold text-white
                  sm:text-2xl
                "
              >
                Certifications
              </h3>

              <p className="mt-1 text-sm text-white/55">
                Continuous learning and professional development
              </p>
            </div>
          </div>

          {/* Certification Cards */}
          <div
            className="
              grid grid-cols-1 gap-6
              md:grid-cols-2
            "
          >
            {certifications.map((certificate) => (
              <CertificationCard
                key={certificate.id}
                certificate={certificate}
              />
            ))}
          </div>

        </div>
      </div>

      {/* SCROLL TO PROJECTS */}
      <div
        className="
          relative z-20 mt-auto
          flex justify-center
          pb-6 pt-8
        "
      >
        <NextSectionArrow
          targetId="Contact"
          currentId="experience"
          label="Scroll to Contact section"
        />
      </div>

    </section>
  );
};
