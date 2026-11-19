
import { Code2, Lightbulb, Rocket, Users } from "lucide-react";
import { NextSectionArrow } from "@/sections/Hero";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing readable, maintainable, and scalable code to solve real-world problems.",
  },
  {
    icon: Rocket,
    title: "Problem Solving",
    description:
      "Transforming complex challenges into practical, efficient solutions.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Working with teams, communicating ideas, and learning from others.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description:
      "Exploring new technologies and improving skills through hands-on projects.",
  },
];

export const About = () => {
  return (
    <section
      id="about"
      className="
        relative flex min-h-[100svh]
        w-full flex-col overflow-hidden
        scroll-mt-20
        bg-background
      "
    >
      {/* Background Glow */}
      <div
        className="
          pointer-events-none absolute
          top-1/4 right-0
          h-72 w-72
          rounded-full bg-primary/5
          blur-3xl
        "
      />

      {/* Main Content */}
      <div
        className="
          container relative z-10
          mx-auto flex w-full flex-1
          items-center
          px-5 pt-24 pb-8
          sm:px-8
          lg:px-10 lg:pt-28
        "
      >
        <div
          className="
            grid w-full grid-cols-1
            items-center gap-10
            lg:grid-cols-2 lg:gap-12
            xl:gap-16
          "
        >
          {/* Left Column */}
          <div className="space-y-5 lg:space-y-6">

            {/* Section Label */}
            <div className="animate-fade-in">
              <span
                className="
                  text-xs font-medium
                  uppercase tracking-widest
                  text-secondary-foreground
                  sm:text-sm
                "
              >
                About Me
              </span>
            </div>

            {/* Heading */}
            <h2
              className="
                text-3xl font-bold
                leading-tight
                text-secondary-foreground
                animate-fade-in
                animation-delay-100
                sm:text-4xl
                xl:text-5xl
              "
            >
              Turning ideas into
              <span className="font-serif italic font-normal text-white">
                {" "}
                meaningful solutions.
              </span>
            </h2>

            {/* About Description */}
            <div
              className="
                space-y-4
                text-sm leading-relaxed
                text-muted-foreground
                animate-fade-in
                animation-delay-200
                sm:text-base
              "
            >
              <p>
                I'm Vishu Sohi, a Computer Science student
                at the University of Lethbridge with
                a strong interest in software development,
                data analytics, and machine learning.
                I enjoy understanding how technology works
                and applying it to solve real-world problems.
              </p>

              <p>
                Through hands-on projects, I've been
                developing my skills in Python, SQL,
                React, Power BI, and machine learning.
                I enjoy working with data, building
                applications, and transforming raw
                information into useful insights.
              </p>

              <p>
                I'm continuously exploring new technologies,
                improving my problem-solving abilities,
                and looking for internship opportunities
                where I can contribute, collaborate,
                and grow as a developer.
              </p>
            </div>

            {/* Quote Card */}
            <div
              className="
                glass glow-border
                rounded-2xl
                border border-white/10
                p-5
                animate-fade-in
                animation-delay-300
                transition-all duration-300
                hover:-translate-y-1
                hover:border-primary/40
                hover:shadow-[0_10px_35px_rgba(32,178,166,0.15)]
                sm:p-6
              "
            >
              <p
                className="
                  text-sm font-medium
                  italic leading-relaxed
                  text-foreground
                  sm:text-base
                "
              >
                "I believe the best way to learn technology
                is to build something meaningful, solve
                challenges, and keep improving with
                every project."
              </p>
            </div>

          </div>

          {/* Right Column - Highlights */}
          <div
            className="
              grid grid-cols-1 gap-4
              min-[400px]:grid-cols-2
              sm:gap-5
              lg:gap-6
            "
          >
            {highlights.map((item, idx) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="
                    group glass
                    rounded-2xl
                    border border-white/10
                    p-5
                    animate-fade-in
                    transition-all duration-300
                    hover:-translate-y-1.5
                    hover:border-primary/40
                    hover:bg-primary/5
                    hover:shadow-[0_12px_35px_rgba(32,178,166,0.15)]
                    sm:p-6
                  "
                  style={{
                    animationDelay: `${(idx + 1) * 100}ms`,
                  }}
                >
                  {/* Icon */}
                  <div
                    className="
                      mb-4 flex h-12 w-12
                      items-center justify-center
                      rounded-xl
                      bg-primary/10
                      transition-all duration-300
                      group-hover:bg-primary/20
                      group-hover:scale-110
                    "
                  >
                    <Icon className="h-6 w-6 text-primary" />
                  </div>

                  {/* Title */}
                  <h3
                    className="
                      mb-2 text-base
                      font-semibold
                      text-foreground
                      transition-colors duration-300
                      group-hover:text-primary
                      sm:text-lg
                    "
                  >
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="
                      text-xs leading-relaxed
                      text-muted-foreground
                      sm:text-sm
                    "
                  >
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* SCROLL TO EXPERIENCE */}
      <div
        className="
          relative z-20
          flex justify-center
          pb-5 pt-3
          sm:pb-6
        "
      >
        <NextSectionArrow
          targetId="Projects"
          currentId="about"
          label="Scroll to Project section"
        />
      </div>

    </section>
  );
};
