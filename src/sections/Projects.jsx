
import { useState } from "react";
import {
  ArrowUpRight,
  CloudSun,
  ShieldCheck,
  ShoppingBag,
  ExternalLink,
  Headset,
  BriefcaseBusiness,
  Database,
  Workflow,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { NextSectionArrow } from "@/sections/Hero";

// ========================================
// MY PROJECTS
// ========================================

const projects = [
  {
    "id": 4,
    "title": "SupportIQ — AI-assisted Customer Support",
    "category": "Full-Stack AI & Cloud",
    "icon": Headset,
    "image": "/projects/supportiq.png",
    "description": "Built a cloud-hosted support platform with ticket triage, SLA tracking, semantic knowledge retrieval, and staff-approved response drafts. Advisory AI supports human decisions rather than automatically escalating or publishing replies.",
    "tags": [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Docker",
      "Azure"
    ],
    "metrics": [
      {
        "value": "58",
        "label": "Backend Tests Passed (Original)"
      },
      {
        "value": "323 ms",
        "label": "Hosted p95 (Test)"
      }
    ],
    "github": "https://github.com/vishusinghsohi/SupportIQ-Portfolio",
    "live": "https://supportiq-edu-pelqmjdk.northcentralus.cloudapp.azure.com/",
    "liveNote": "Educational hosting through Jan 5, 2027; use fictional tickets only."
  },
  {
    "id": 5,
    "title": "CareerMatch — Explainable Job Matching",
    "category": "Software Engineering",
    "icon": BriefcaseBusiness,
    "image": "/projects/careermatch.webp",
    "description": "Co-developed a native desktop application that compares candidate skills, experience and education, explains compatibility scores, identifies gaps, and ranks jobs or candidates using interchangeable scoring strategies.",
    "tags": [
      "C++17",
      "Qt 6",
      "SQLite",
      "CMake",
      "OOP",
      "Design Patterns"
    ],
    "metrics": [
      {
        "value": "59/59",
        "label": "Core Checks Passed"
      },
      {
        "value": "2",
        "label": "Scoring Strategies"
      }
    ],
    "github": "https://github.com/vishusinghsohi/CareerMatch",
    "live": ""
  },
  {
    "id": 6,
    "title": "NYC Taxi Demand Intelligence",
    "category": "Data Engineering & BI",
    "icon": Database,
    "image": "/projects/nyc-taxi.webp",
    "description": "Built a monthly batch data platform for NYC Yellow Taxi records using a Bronze/Silver/Gold architecture. Reconciled two months of trip data in BigQuery, modeled analytics-ready tables with dbt, and created a five-page Power BI dashboard.",
    "tags": [
      "Python",
      "PySpark",
      "Docker",
      "GCS",
      "BigQuery",
      "dbt",
      "Airflow",
      "Power BI"
    ],
    "metrics": [
      {
        "value": "5.97M",
        "label": "Source Records Reconciled"
      },
      {
        "value": "40",
        "label": "Regression Tests Passed"
      }
    ],
    "github": "https://github.com/vishusinghsohi/nyc-taxi-data-pipeline",
    "live": "",
    "privateRepo": false
  },
  {
    "id": 7,
    "title": "Shopping Sessions — Performance Engineering",
    "category": "Data & Systems Engineering",
    "icon": Workflow,
    "image": "",
    "description": "Developed and optimized a competition data-processing engine for event deduplication, identity resolution, sessionization and campaign attribution. Used parallel sharding, C++23 and native Parquet output with correctness checks against competition fixtures.",
    "tags": [
      "C++23",
      "Rust",
      "Apache Arrow",
      "Parquet",
      "Docker",
      "CMake",
      "Parallel Processing"
    ],
    "metrics": [
      {
        "value": "6M",
        "label": "Events (Local Benchmark)"
      },
      {
        "value": "36",
        "label": "Official Fixtures Passed"
      }
    ],
    "github": "https://github.com/vishusinghsohi/shopping-sessions-optimized",
    "live": ""
  },
  {
    id: 1,
    title: "Halifax Weather Intelligence",
    category: "Data Engineering & BI",
    icon: CloudSun,
    image: "https://raw.githubusercontent.com/vishusinghsohi/weather-pipeline/3b42c4f41246148485b74c1de93c643a834d72e3/powerbi/screenshots/dashboard_overview.png",
    dashboardPreview: true,
    dashboard: "https://github.com/vishusinghsohi/weather-pipeline/tree/main/powerbi",

    description:
      "Built an automated ELT pipeline for Halifax weather forecasts using Open-Meteo, Python, dlt, BigQuery and dbt. Scheduled daily ingestion and data-quality tests with GitHub Actions, and built a two-page Power BI dashboard using BigQuery DirectQuery.",

    tags: [
      "Python",
      "REST API",
      "dlt",
      "BigQuery",
      "dbt Core",
      "SQL",
      "GitHub Actions",
      "Power BI",
    ],

    metrics: [
      { value: "7-Day", label: "Forecast" },
      { value: "Daily", label: "Automated ELT" },
      { value: "2", label: "Report Pages" },
    ],

    github: "https://github.com/vishusinghsohi/weather-pipeline",
    live: "",
  },

  {
    id: 2,
    title: "Fraud Detection",
    category: "Machine Learning",
    icon: ShieldCheck,
    image: "https://raw.githubusercontent.com/vishusinghsohi/Fraud_Detection/91d4a28b734bef961a06875b4c6413ae4dd76876/Screenshot%202026-12-11%20222425.png",
    dashboardPreview: true,

    description:
      "Developed a fraud detection application using Python, scikit-learn, and Streamlit. Analyzed 6.36 million transactions and trained a class-weighted Logistic Regression model, achieving approximately 95% fraud recall with 2% precision, highlighting the false-positive trade-off.",

    tags: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Logistic Regression",
      "Streamlit",
      "Snowflake",
    ],

    metrics: [
      { value: "6.36M", label: "Transactions" },
      { value: "~95%", label: "Fraud Recall" },
      { value: "~2%", label: "Precision" },
    ],

    github: "https://github.com/vishusinghsohi/Fraud_Detection",
    live: "https://frauddetection902.streamlit.app/",
  },

  {
    id: 3,
    title: "Customer Shopping Behavior Analysis",
    category: "Data Analytics & BI",
    icon: ShoppingBag,
    image: "/projects/customer-shopping.webp",
    dashboardPreview: true,
    dashboard: "https://github.com/vishusinghsohi/customer_behavior_analysis/blob/main/Customer_Behavior_Dashboard.pbix",

    description:
      "Analyzed 3,900 customer purchases with Python, Pandas and PostgreSQL. Built an interactive Power BI dashboard to explore revenue, sales, customer subscriptions and age groups, supporting retail marketing and product decisions.",

    tags: [
      "Python",
      "Pandas",
      "PostgreSQL",
      "SQL",
      "Power BI",
    ],

    metrics: [
      { value: "3,900", label: "Customers" },
      { value: "$59.76", label: "Avg. Purchase" },
      { value: "3.75", label: "Avg. Rating" },
    ],

    github: "https://github.com/vishusinghsohi/customer_behavior_analysis",
    live: "",
  },
];

// ========================================
// PROJECT CARD
// ========================================

const ProjectCard = ({ project }) => {
  const [imageError, setImageError] = useState(false);
  const Icon = project.icon;

  return (
    <article
      className="
        group flex h-full flex-col
        overflow-hidden rounded-2xl
        border border-white/10
        bg-white/5 backdrop-blur-lg
        transition-all duration-500
        hover:-translate-y-2
        hover:border-[#20B2A6]/50
        hover:bg-[#20B2A6]/5
        hover:shadow-[0_15px_45px_rgba(32,178,166,0.15)]
      "
    >
      {/* PROJECT IMAGE */}
      <div
        className="
          relative aspect-video overflow-hidden
          bg-gradient-to-br
          from-[#14383D] via-[#0C252A] to-[#07191D]
        "
      >
        {!imageError && project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            onError={() => setImageError(true)}
            className={`h-full w-full ${project.dashboardPreview ? "object-contain" : "object-cover group-hover:scale-105"} transition-transform duration-700`}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4">
            <div
              className="
                rounded-2xl border border-[#20B2A6]/30
                bg-[#20B2A6]/10 p-5
                transition-all duration-300
                group-hover:scale-110
                group-hover:shadow-[0_0_30px_rgba(32,178,166,0.2)]
              "
            >
              <Icon className="h-12 w-12 text-[#20B2A6]" />
            </div>

            <span className="text-sm font-medium text-white/60">
              {project.category}
            </span>
          </div>
        )}

        {/* IMAGE OVERLAY */}
        {!project.dashboardPreview && <div
          className="
            pointer-events-none absolute inset-0
            bg-gradient-to-t from-[#07191D]/80
            via-transparent to-transparent
          "
        />}

        {/* CATEGORY BADGE */}
        {!project.dashboardPreview && <div
          className="
            absolute left-4 top-4
            rounded-full border border-[#20B2A6]/30
            bg-[#07191D]/85
            px-4 py-2 text-xs font-medium
            text-[#20B2A6] backdrop-blur-md
          "
        >
          {project.category}
        </div>}

        {/* HOVER ICON */}
        {!project.dashboardPreview && <div
          className="
            absolute bottom-4 right-4
            rounded-full border border-white/20
            bg-black/50 p-3 text-white
            backdrop-blur-md
            transition-all duration-300
            group-hover:bg-[#20B2A6]
            group-hover:text-[#06191B]
          "
        >
          <ArrowUpRight className="h-5 w-5" />
        </div>}
      </div>

      {/* CARD CONTENT */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">

        {/* PROJECT TITLE */}
        {project.dashboardPreview && <span className="mb-2 text-xs font-medium text-[#20B2A6]">{project.category}</span>}
        <h3
          className="
            mb-3 text-xl font-bold text-white
            transition-colors duration-300
            group-hover:text-[#20B2A6]
          "
        >
          {project.title}
        </h3>

        {/* DESCRIPTION */}
        <p className="mb-6 flex-1 text-sm leading-relaxed text-white/65">
          {project.description}
        </p>

        {/* PROJECT METRICS */}
        <div
          className="
            mb-6 flex flex-wrap gap-3
            border-y border-white/10 py-4
          "
        >
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="min-w-0 flex-1 text-center"
            >
              <div className="text-xl font-bold text-[#20B2A6]">
                {metric.value}
              </div>

              <div className="mt-1 text-xs text-white/55">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* TECHNOLOGIES */}
        <div className="mb-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="
                rounded-full border border-white/10
                bg-white/5 px-3 py-1.5
                text-xs font-medium text-white/65
                transition-all duration-300
                hover:border-[#20B2A6]/50
                hover:bg-[#20B2A6]/10
                hover:text-[#20B2A6]
              "
            >
              {tag}
            </span>
          ))}
        </div>

        {/* PROJECT ACTION BUTTONS */}
        <div className="mt-auto flex flex-wrap gap-3">

          {/* GITHUB BUTTON */}
          {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group/btn inline-flex flex-1
              items-center justify-center gap-2
              rounded-xl border border-[#20B2A6]/40
              bg-[#20B2A6]/10
              px-4 py-3 text-sm font-semibold text-white
              transition-all duration-300
              hover:-translate-y-1
              hover:border-[#20B2A6]
              hover:bg-[#20B2A6]/20
              hover:shadow-[0_6px_20px_rgba(32,178,166,0.2)]
              active:scale-95
              focus-visible:outline-2
              focus-visible:outline-[#20B2A6]
            "
          >
            <FaGithub className="h-5 w-5 text-[#20B2A6]" />
            GitHub
            <ArrowUpRight
              className="
                h-4 w-4 text-[#20B2A6]
                transition-transform duration-300
                group-hover/btn:translate-x-1
                group-hover/btn:-translate-y-1
              "
            />
          </a>

          ) : project.privateRepo ? (
            <span className="flex-1 rounded-xl border border-white/10 px-4 py-3 text-center text-sm text-white/60">
              Private repository
            </span>
          ) : null}

          {project.dashboard && (
            <a href={project.dashboard} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#20B2A6]/40 px-4 py-3 text-sm font-semibold text-white hover:bg-[#20B2A6]/20 focus-visible:outline-2 focus-visible:outline-[#20B2A6]">
              <ExternalLink className="h-4 w-4 text-[#20B2A6]" />
              Power BI Report
            </a>
          )}

          {/* LIVE DEMO BUTTON */}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex flex-1
                items-center justify-center gap-2
                rounded-xl bg-[#20B2A6]
                px-4 py-3
                text-sm font-semibold text-[#06191B]
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-[#2CCABB]
                hover:shadow-[0_6px_25px_rgba(32,178,166,0.3)]
                active:scale-95
                focus-visible:outline-2
                focus-visible:outline-[#20B2A6]
              "
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          )}
        </div>
        {project.liveNote && (
          <p className="mt-3 text-xs leading-relaxed text-white/55">{project.liveNote}</p>
        )}
      </div>
    </article>
  );
};

// ========================================
// PROJECTS SECTION
// ========================================

export const Projects = () => {
  return (
    <section
      id="projects"
      className="
        relative flex min-h-[100svh]
        w-full flex-col overflow-hidden
        bg-background scroll-mt-20
      "
    >
      {/* BACKGROUND GLOWS */}
      <div
        className="
          pointer-events-none absolute right-0 top-1/4
          h-96 w-96 rounded-full
          bg-[#20B2A6]/5 blur-3xl
        "
      />

      <div
        className="
          pointer-events-none absolute bottom-1/4 left-0
          h-72 w-72 rounded-full
          bg-[#20B2A6]/5 blur-3xl
        "
      />

      {/* MAIN CONTENT */}
      <div
        className="
          container relative z-10 mx-auto
          w-full flex-1 px-5 pt-24 pb-8
          sm:px-8 lg:px-10 lg:pt-28
        "
      >
        {/* SECTION HEADER */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span
            className="
              text-xs font-medium uppercase tracking-widest
              text-[#20B2A6] sm:text-sm
            "
          >
            Featured Work
          </span>

          <h2
            className="
              mt-4 mb-5 text-3xl font-bold
              leading-tight text-secondary-foreground
              sm:text-4xl lg:text-5xl
            "
          >
            Projects that{" "}
            <span className="font-serif italic font-normal text-white">
              make an impact.
            </span>
          </h2>

          <p
            className="
              mx-auto max-w-2xl
              text-sm leading-relaxed text-muted-foreground
              sm:text-base
            "
          >
            Explore my projects in software engineering, applied AI,
            data engineering, and business intelligence.
            From cloud-hosted applications and optimized data pipelines
            to explainable matching and interactive analytics.
          </p>
        </div>

        {/* FEATURED PROJECTS GRID */}
        <div
          className="
            grid grid-cols-1 gap-6
            md:grid-cols-2
            xl:grid-cols-3
            lg:gap-8
          "
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>

        {/* VIEW ALL PROJECTS */}
        <div className="mt-12 flex justify-center">
          <a
            href="https://github.com/vishusinghsohi"
            target="_blank"
            rel="noopener noreferrer"
            className="
              group inline-flex items-center
              justify-center gap-3
              rounded-xl border border-[#20B2A6]/50
              bg-[#20B2A6]/10
              px-7 py-3.5
              text-sm font-semibold text-white
              backdrop-blur-md
              transition-all duration-300
              hover:-translate-y-1
              hover:border-[#20B2A6]
              hover:bg-[#20B2A6]/20
              hover:shadow-[0_10px_35px_rgba(32,178,166,0.25)]
              active:scale-95
              sm:text-base
            "
          >
            <FaGithub className="h-5 w-5 text-[#20B2A6]" />

            View All Projects

            <ArrowUpRight
              className="
                h-5 w-5 text-[#20B2A6]
                transition-transform duration-300
                group-hover:translate-x-1
                group-hover:-translate-y-1
              "
            />
          </a>
        </div>
      </div>

      {/* SCROLL TO CONTACT */}
      <div className="relative z-20 mt-auto flex justify-center pt-8 pb-6">
        <NextSectionArrow
            targetId="experience"
            currentId="projects"
            label="Scroll to Experience section"
          />
      </div>
    </section>
  );
};
