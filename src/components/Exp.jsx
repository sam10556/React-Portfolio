import { motion, useReducedMotion } from "framer-motion";

const experiences = [
  {
    company: "Ninety North Software Limited (Ywork.ai)",
    role: "Growth Engineer",
    type: "Remote, UK-facing role",
    location: "Gandhinagar, Gujarat, India",
    period: "July 2025 – Present",
    current: true,
    highlights: [
      "80% less lead sourcing time",
      "200 qualified leads in 2 months",
      "~40% email open rates",
      "20% higher demo-to-close rate",
    ],
    points: [
      "Built a Python scraper that pulls and cleans prospect data (UK construction subcontractors) from Apollo.io, Pomanda and company websites, with Hunter email verification. This cut lead sourcing and cleaning time by 80%.",
      "Engineered a personalized onboarding system that captures signup intent, stores user segments in the profile, renders tailored dashboards and checklists, and triggers milestone-based emails when activation events are missed within 24 hours.",
      "Ran Google, Meta and LinkedIn Ads end to end (ICPs, creatives, GA4/GTM, retargeting pixels) and built an automated pipeline that unifies spend, click and conversion data across all three.",
      "Launched the “AI vs. Manual” campaign from scratch, generating 200 qualified leads in 2 months. Automated lead enrichment, qualification and real-time HubSpot routing, which led to demos with 3 enterprise prospects.",
      "Built an engagement-tracking pipeline (Next.js event capture, Python processing, HubSpot API sync) that gives SDRs real-time visibility into on-site behavior so they can prioritize outreach.",
      "Built a pipeline that cleans sales call and demo transcripts and feeds them to an LLM for coaching insights and recurring customer issues, contributing to a 20% increase in demo-to-close rate.",
      "Ran email campaigns with ~40% open rates, contributed to the AI chat experience (frontend), and ran customer feedback demos to inform product improvements.",
    ],
    tags: [
      "Python",
      "Apollo.io",
      "Hunter",
      "HubSpot API",
      "GA4",
      "Tag Manager",
      "Next.js",
      "LLM",
      "Google Ads",
      "Meta Ads",
      "LinkedIn Ads",
    ],
  },
  {
    company: "SphereRays Technolabs Pvt. Ltd.",
    role: "PHP Laravel Filament Backend Developer Intern",
    type: "Internship",
    location: "Rajkot, Gujarat, India",
    period: "January 2024 – July 2024",
    current: false,
    highlights: ["~50% less reporting time"],
    points: [
      "Built admin panels, dashboards and role-based access systems from scratch for real client projects, in a 3-person team working directly with the founder.",
      "Redesigned the admin dashboard UI and optimized forms, reducing reporting time by ~50%.",
    ],
    tags: ["PHP", "Laravel", "Filament"],
  },
];

const Experience = () => {
  const reduceMotion = useReducedMotion();

  const reveal = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.5, ease: "easeOut" },
      };

  return (
    <section
      id="experience"
      className="bg-[#F9F9F9] dark:bg-[#0e1012] w-full py-32 lg:py-44"
    >
      <div className="mx-auto max-w-[120rem] lg:px-16 md:px-16 px-8">
        {/* Heading */}
        <div className="mb-20 text-center lg:text-start">
          <h2 className="text-[#2D2E32] dark:text-white lg:text-[6.5rem] md:text-7xl sm:text-6xl text-6xl font-bold">
            Experience
          </h2>
          <p className="mt-6 max-w-[60rem] text-[#555555] dark:text-gray-300 text-[1.8rem] mx-auto lg:mx-0">
            Where I've built growth systems, from lead sourcing to onboarding
            to sales analytics.
          </p>
        </div>

        {/* Timeline */}
        <ol className="relative border-l-2 border-gray-300 dark:border-gray-700 ml-3 md:ml-4">
          {experiences.map((exp) => (
            <motion.li
              key={exp.company + exp.period}
              className="relative pl-8 md:pl-14 pb-20 last:pb-0"
              {...reveal}
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-[0.9rem] top-3 h-6 w-6 rounded-full border-4 border-[#F9F9F9] dark:border-[#0e1012] ${
                  exp.current ? "bg-[#147EFB]" : "bg-gray-400 dark:bg-gray-600"
                }`}
              />

              <div className="rounded-2xl bg-white dark:bg-[#16181c] border border-gray-200 dark:border-white/10 shadow-sm p-8 md:p-12">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div>
                    <h3 className="text-[#2D2E32] dark:text-white text-[2.8rem] md:text-[3.2rem] font-semibold leading-tight">
                      {exp.role}
                    </h3>
                    <p className="mt-2 text-[#147EFB] text-[2rem] font-medium">
                      {exp.company}
                    </p>
                  </div>

                  <div className="text-[#767676] dark:text-gray-400 text-[1.6rem] lg:text-right">
                    <p className="text-[#2D2E32] dark:text-gray-200 font-medium flex items-center gap-3 lg:justify-end">
                      {exp.period}
                      {exp.current && (
                        <span className="rounded-full bg-[#147EFB]/10 text-[#147EFB] text-[1.3rem] font-medium px-3 py-1">
                          Current
                        </span>
                      )}
                    </p>
                    <p className="mt-1">{exp.location}</p>
                    <p>{exp.type}</p>
                  </div>
                </div>

                {/* Results */}
                <ul className="mt-8 flex flex-wrap gap-3">
                  {exp.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-lg bg-[#F9F9F9] dark:bg-white/5 border border-gray-200 dark:border-white/10 text-[#2D2E32] dark:text-gray-200 text-[1.5rem] font-medium px-4 py-2"
                    >
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Details */}
                <ul className="mt-8 flex flex-col gap-4 max-w-[90rem]">
                  {exp.points.map((p) => (
                    <li
                      key={p}
                      className="relative pl-6 text-[#555555] dark:text-gray-300 text-[1.6rem] leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[1.1rem] before:h-2 before:w-2 before:rounded-full before:bg-[#147EFB]"
                    >
                      {p}
                    </li>
                  ))}
                </ul>

                {/* Tools used */}
                <ul className="mt-8 flex flex-wrap gap-2">
                  {exp.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-gray-300 dark:border-gray-600 text-[#555555] dark:text-gray-300 text-[1.4rem] px-4 py-1"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;