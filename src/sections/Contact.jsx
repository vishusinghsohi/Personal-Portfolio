
import { useState } from "react";
import emailjs from "@emailjs/browser";

import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ArrowUpRight,
  LoaderCircle,
} from "lucide-react";

// =====================================
// CONTACT INFORMATION
// =====================================

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "vishusohi5456@gmail.com",
    href: "mailto:vishusohi5456@gmail.com",
  },
  {
    icon: ExternalLink,
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/vishusohi/",
  },
];

// =====================================
// MAIN CONTACT COMPONENT
// =====================================

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const [submitStatus, setSubmitStatus] = useState({
    type: null,
    message: "",
  });

  // =====================================
  // HANDLE INPUT CHANGES
  // =====================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (submitStatus.type) {
      setSubmitStatus({
        type: null,
        message: "",
      });
    }
  };

  // =====================================
  // EMAILJS FORM SUBMISSION
  // =====================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isLoading) return;

    setIsLoading(true);

    setSubmitStatus({
      type: null,
      message: "",
    });

    try {
      const serviceId =
        import.meta.env.VITE_EMAILJS_SERVICE_ID;

      const templateId =
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

      const publicKey =
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error(
          "Email service is not configured. Please contact me directly by email."
        );
      }

      const templateParams = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
        time: new Date().toLocaleString(),
        reply_to: formData.email.trim(),
      };

      const response = await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        {
          publicKey,
        }
      );

      console.log("EmailJS response:", response.status);

      setSubmitStatus({
        type: "success",
        message:
          "Thank you for reaching out! Your message has been submitted successfully.",
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS error:", error);

      const errorMessage =
        error?.text ||
        error?.message ||
        "An unexpected error occurred.";

      setSubmitStatus({
        type: "error",
        message:
          "Unable to send your message. Please email me directly using the contact link.",
      });

      console.error("Email details:", errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // =====================================
  // RENDER
  // =====================================

  return (
    <section
      id="contact"
      className="
        relative flex min-h-[100svh]
        w-full flex-col overflow-hidden
        bg-background scroll-mt-20
      "
    >
      {/* BACKGROUND GLOWS */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-0 top-1/4
          h-80 w-80 rounded-full
          bg-[#20B2A6]/5 blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          bottom-0 right-0
          h-96 w-96 rounded-full
          bg-[#20B2A6]/5 blur-3xl
        "
      />

      <div
        className="
          container relative z-10
          mx-auto w-full flex-1
          px-5 pb-16 pt-24
          sm:px-8 lg:px-10 lg:pt-28
        "
      >
        {/* =====================================
            SECTION HEADER
        ===================================== */}

        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span
            className="
              text-xs font-medium uppercase
              tracking-widest text-[#20B2A6]
              sm:text-sm
            "
          >
            Get In Touch
          </span>

          <h2
            className="
              mb-5 mt-4
              text-3xl font-bold leading-tight
              text-white
              sm:text-4xl lg:text-5xl
            "
          >
            Let's Build Something{" "}
            <span className="font-serif font-normal italic text-[#20B2A6]">
              Meaningful.
            </span>
          </h2>

          <p
            className="
              mx-auto max-w-2xl
              text-sm leading-relaxed
              text-white/65
              sm:text-base
            "
          >
            I'm exploring Summer 2027 internships and co-ops across
            Canada in software engineering, data and AI, business
            technology, cloud computing, cybersecurity, networking,
            and IT. Whether you have an opportunity, a project idea,
            or simply want to connect, I'd be glad to hear from you.
          </p>
        </div>

        {/* =====================================
            MAIN CONTACT GRID
        ===================================== */}

        <div
          className="
            mx-auto grid max-w-6xl
            grid-cols-1 gap-8
            lg:grid-cols-2 lg:gap-10
          "
        >
          {/* =====================================
              LEFT: CONTACT FORM
          ===================================== */}

          <div
            className="
              relative overflow-hidden
              rounded-3xl
              border border-[#20B2A6]/20
              bg-white/5
              p-5 backdrop-blur-lg
              transition-all duration-300
              hover:border-[#20B2A6]/40
              sm:p-8
            "
          >
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Send Me a Message
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-white/55">
                Have an opportunity or question?
                Feel free to reach out.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* NAME */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="
                    mb-2 block text-sm
                    font-medium text-white/85
                  "
                >
                  Full Name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  autoComplete="name"
                  disabled={isLoading}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="
                    w-full rounded-xl
                    border border-white/10
                    bg-white/5
                    px-4 py-3.5
                    text-sm text-white
                    placeholder:text-white/35
                    outline-none
                    transition-all duration-300

                    focus:border-[#20B2A6]
                    focus:ring-2
                    focus:ring-[#20B2A6]/15

                    hover:border-white/20

                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="
                    mb-2 block text-sm
                    font-medium text-white/85
                  "
                >
                  Email Address
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  disabled={isLoading}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="
                    w-full rounded-xl
                    border border-white/10
                    bg-white/5
                    px-4 py-3.5
                    text-sm text-white
                    placeholder:text-white/35
                    outline-none
                    transition-all duration-300

                    focus:border-[#20B2A6]
                    focus:ring-2
                    focus:ring-[#20B2A6]/15

                    hover:border-white/20

                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="
                    mb-2 block text-sm
                    font-medium text-white/85
                  "
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  required
                  maxLength={3000}
                  disabled={isLoading}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity, project, or idea..."
                  className="
                    w-full resize-y
                    rounded-xl
                    border border-white/10
                    bg-white/5
                    px-4 py-3.5
                    text-sm text-white
                    placeholder:text-white/35
                    outline-none
                    transition-all duration-300

                    focus:border-[#20B2A6]
                    focus:ring-2
                    focus:ring-[#20B2A6]/15

                    hover:border-white/20

                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                />
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={isLoading}
                className="
                  group relative flex w-full
                  items-center justify-center
                  gap-3 overflow-hidden
                  rounded-xl
                  bg-[#20B2A6]
                  px-6 py-4
                  text-sm font-bold
                  text-[#06191B]
                  transition-all duration-300

                  hover:-translate-y-0.5
                  hover:bg-[#2CCABB]
                  hover:shadow-[0_8px_30px_rgba(32,178,166,0.3)]

                  active:scale-[0.98]

                  disabled:cursor-not-allowed
                  disabled:opacity-60
                  disabled:hover:translate-y-0

                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#20B2A6]
                "
              >
                {isLoading ? (
                  <>
                    <LoaderCircle
                      className="h-5 w-5 animate-spin"
                    />
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message

                    <Send
                      className="
                        h-5 w-5
                        transition-transform duration-300
                        group-hover:translate-x-1
                        group-hover:-translate-y-1
                      "
                    />
                  </>
                )}
              </button>

              {/* SUCCESS OR ERROR MESSAGE */}
              {submitStatus.type && (
                <div
                  role={
                    submitStatus.type === "error"
                      ? "alert"
                      : "status"
                  }
                  aria-live="polite"
                  className={`
                    flex items-start gap-3
                    rounded-xl border
                    p-4 text-sm leading-relaxed

                    ${
                      submitStatus.type === "success"
                        ? "border-green-500/30 bg-green-500/10 text-green-400"
                        : "border-red-500/30 bg-red-500/10 text-red-400"
                    }
                  `}
                >
                  {submitStatus.type === "success" ? (
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0"
                    />
                  ) : (
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0"
                    />
                  )}

                  <p>{submitStatus.message}</p>
                </div>
              )}
            </form>
          </div>

          {/* =====================================
              RIGHT: CONTACT INFORMATION
          ===================================== */}

          <div className="flex flex-col gap-6">

            {/* CONTACT DETAILS */}
            <div
              className="
                rounded-3xl
                border border-white/10
                bg-white/5
                p-5 backdrop-blur-lg
                sm:p-8
              "
            >
              <h3 className="mb-2 text-xl font-bold text-white">
                Let's Connect
              </h3>

              <p className="mb-7 text-sm leading-relaxed text-white/55">
                Prefer contacting me directly?
                You can reach me through email or LinkedIn.
              </p>

              <div className="space-y-3">
                {contactInfo.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={
                        item.href.startsWith("http")
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="
                        group flex items-center
                        gap-4 rounded-xl
                        border border-transparent
                        p-3
                        transition-all duration-300

                        hover:translate-x-1
                        hover:border-[#20B2A6]/20
                        hover:bg-[#20B2A6]/10
                      "
                    >
                      <div
                        className="
                          flex h-12 w-12
                          shrink-0 items-center
                          justify-center
                          rounded-xl
                          border border-[#20B2A6]/20
                          bg-[#20B2A6]/10
                          transition-all duration-300
                          group-hover:bg-[#20B2A6]/20
                        "
                      >
                        <Icon className="h-5 w-5 text-[#20B2A6]" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-white/50">
                          {item.label}
                        </p>

                        <p
                          className="
                            break-words text-sm
                            font-medium text-white/85
                            transition-colors duration-300
                            group-hover:text-[#20B2A6]
                          "
                        >
                          {item.value}
                        </p>
                      </div>

                      <ArrowUpRight
                        className="
                          h-4 w-4 shrink-0
                          text-white/35
                          transition-all duration-300
                          group-hover:-translate-y-1
                          group-hover:translate-x-1
                          group-hover:text-[#20B2A6]
                        "
                      />
                    </a>
                  );
                })}

                {/* LOCATION */}
                <div className="flex items-center gap-4 p-3">
                  <div
                    className="
                      flex h-12 w-12
                      shrink-0 items-center
                      justify-center
                      rounded-xl
                      border border-[#20B2A6]/20
                      bg-[#20B2A6]/10
                    "
                  >
                    <MapPin className="h-5 w-5 text-[#20B2A6]" />
                  </div>

                  <div>
                    <p className="text-xs text-white/50">
                      Location
                    </p>

                    <p className="text-sm font-medium text-white/85">
                      Nova Scotia, Canada
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* AVAILABILITY CARD */}
            <div
              className="
                relative overflow-hidden
                rounded-3xl
                border border-[#20B2A6]/25
                bg-gradient-to-br
                from-[#20B2A6]/10
                via-white/5
                to-transparent
                p-6
                sm:p-8
              "
            >
              <div className="relative z-10">
                <div className="mb-5 flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    <span
                      className="
                        absolute inline-flex
                        h-full w-full
                        animate-ping rounded-full
                        bg-green-400/40
                      "
                    />

                    <span
                      className="
                        relative inline-flex
                        h-3 w-3 rounded-full
                        bg-green-400
                      "
                    />
                  </span>

                  <h3 className="font-semibold text-white">
                    Open to Opportunities
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-white/65">
                  Seeking Summer 2027 internship and co-op opportunities
                  across Canada where I can apply my hands-on project
                  experience, analytical skills, and networking knowledge
                  while continuing to grow as a technology professional.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "Software Engineering",
                    "Full-Stack Development",
                    "Backend Development",
                    "Data Analytics",
                    "Business Intelligence",
                    "Data Engineering",
                    "Data Science",
                    "AI & Machine Learning",
                    "Business Analysis",
                    "Business Technology Consulting",
                    "Cloud Computing & DevOps",
                    "Cybersecurity",
                    "Network Engineering",
                    "IT & Technical Support",
                  ].map((interest) => (
                    <span
                      key={interest}
                      className="
                        rounded-full
                        border border-[#20B2A6]/20
                        bg-[#20B2A6]/10
                        px-3 py-1.5
                        text-xs font-medium
                        text-[#20B2A6]
                      "
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer
        className="
          relative z-10
          border-t border-white/10
          px-5 py-6 text-center
        "
      >
        <p className="text-xs text-white/45 sm:text-sm">
          © {new Date().getFullYear()} Vishu Vishu.
          Built with React & Tailwind CSS.
        </p>
      </footer>
    </section>
  );
};
