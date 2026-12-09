import { SectionLabel } from "@/components";
import { Timeline, type TimelineEntry } from "./Timeline";

// Newest first. About reads the "Present" entries for its "Currently" fact.
export const timeline: TimelineEntry[] = [
  {
    year: "April 2026 - October 2026",
    title: "Software Developer (Contract, Project-Based)",
    company: "Alchemy Dev",
    description:
      "Worked as a project-based contractor, building and shipping full-stack products for Alchemy Dev's clients in finance, logistics and e-commerce as sole or lead developer, from first scope through production. I built LogisX on my own, a trucking dispatch platform in daily use, plus DOX on Google Cloud Run, a regulated investor onboarding flow and Python trading services on Kubernetes. Stack: TypeScript, React, Next.js, Vue, Node.js, Python, FastAPI, PostgreSQL, Docker, Google Cloud and AWS.",
  },
  {
    year: "March 2024 - July 2026",
    title: "Computer Programmer (DRMD-DRIM Section Head)",
    company: "Department of Social Welfare and Development",
    description:
      "Contributed to disaster response efforts by leading a team of 4 in the information management section, and designed and built its web systems: the DROMIC reporting system, an offline-first ECT Post Monitoring app for field surveyors, beneficiary validation and masterlist deduplication. Built with Laravel, Vue, Inertia.js, React, TypeScript and MySQL, all in service of communities when they need it most.",
  },
  {
    year: "February 2018 - March 2024",
    title: "Information Technology Officer",
    company: "Gingoog City Water District",
    description:
      "Supported the organization as its sole developer and IT officer, managing IT operations and servers while building the billing, customer records and inventory systems, first in PHP and then rebuilt as full-stack Laravel apps on MySQL on a VPS, plus an Android app built with Apache Cordova. A fulfilling role where I could help deliver reliable service to the community.",
  },
  {
    year: "September 2017 - February 2018",
    title: "Multimedia Officer",
    company: "Axelum Resources Corporation (Coconut Milk Powder)",
    description:
      "Contributed to employee development by creating audio-visual training modules and instructional content, and built a web-based training portal in Laravel where employees, especially new hires, watch the videos as their guide. A meaningful experience in using creativity to support learning, safety awareness, and team growth within the organization.",
  },
  {
    year: "September 2016 - July 2017",
    title: "IT Staff / IT Officer",
    company: "Mindanao Forge Company Inc.",
    description:
      "Started my career here, handling IT support and maintenance while also developing the company's first mobile e-commerce app with Apache Cordova and a PHP backend. A valuable learning experience that built my foundation in both technical problem-solving and software development.",
  },
  {
    year: "2016",
    title: "Bachelor of Science in Information Technology",
    company: "Christ the King College",
    description:
      "Completed my degree with a solid foundation in programming, database management, networking, and systems analysis. This education equipped me with the technical knowledge and problem-solving mindset that continues to guide my professional journey.",
  },
  {
    year: "November 2015 - February 2016",
    title: "Software Developer Intern",
    company: "Philippine Long Distance Telephone Company (PLDT)",
    description:
      "Gained hands-on experience in software development during my internship at one of the Philippines' largest telecommunications companies. Worked alongside experienced developers, contributing to internal tools and learning industry-standard practices in a corporate environment.",
  },
  {
    year: "June 2013 - December 2019",
    title: "Freelance Web Developer",
    company: "OnlineJobs.ph",
    description:
      "Started freelancing while pursuing my degree and continued through 2019, building websites and web applications for international clients with PHP and later Laravel on MySQL. This experience taught me self-discipline, client communication, and time management—balancing real-world projects with my studies and, later, full-time roles.",
  },
];

// #experience (nav: About): the work history as a git log (`gitlog`, one
// reveal per commit). From lg the log sits in a pane that scrolls itself
// (.snap-pane in home.css), so the section stays one screen tall and
// HomeSnap leaves a wheel over the pane alone.
export function ExperienceSection() {
  return (
    <section
      id="experience"
      data-nav="about"
      className="snap-fit relative py-16 lg:py-8"
    >
      <div className="snap-body container-site">
        <div
          data-reveal="gitlog"
          className="gitlog-head mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-2"
        >
          <div>
            <SectionLabel>git log --graph</SectionLabel>
            <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl xl:text-5xl">
              Experience{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Timeline
              </span>
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            {timeline.length} commits, newest first
          </p>
        </div>
        <div
          role="region"
          aria-label="Experience timeline"
          tabIndex={0}
          className="snap-pane rounded-xl border border-border bg-card/40 px-4 py-6 sm:px-6 lg:px-8"
        >
          <Timeline items={timeline} />
        </div>
      </div>
    </section>
  );
}
