import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { WaterfallEnrichment, OutboundCampaign, LeadRouting } from "./animations";

// One flat list, icons only, in each brand's original colours.
// `icon`       = full-colour logo from Iconify's "logos" set
// `local`      = optional SVG/PNG of your own in /public/icons (tried first)
// `domain`     = last-resort fallback: the site's favicon
// `invertDark` = for black logos that would vanish on a dark background
const stack = [
  { name: "Clay", local: "/icons/clay.svg", domain: "clay.com" },
  { name: "Apollo.io", local: "/icons/apollo.svg", domain: "apollo.io" },
  { name: "Hunter", local: "/icons/hunter.svg", domain: "hunter.io" },
  { name: "HubSpot", icon: "logos/hubspot-icon", domain: "hubspot.com" },
  { name: "Zapier", icon: "logos/zapier-icon", domain: "zapier.com" },
  { name: "GA4", icon: "logos/google-analytics", domain: "analytics.google.com" },
  { name: "Power BI", icon: "logos/microsoft-power-bi", domain: "powerbi.com" },
  { name: "Python", icon: "logos/python", domain: "python.org" },
  { name: "Node.js", icon: "logos/nodejs-icon", domain: "nodejs.org" },
  { name: "Next.js", icon: "logos/nextjs-icon", domain: "nextjs.org", invertDark: true },
  { name: "MongoDB", icon: "logos/mongodb-icon", domain: "mongodb.com" },
];

const tileAnim = {
  initial: { opacity: 0, y: 30 },
  animate: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 * i, duration: 0.4 },
  }),
};

const ToolIcon = ({ tool, index, onEnter, onLeave }) => {
  // Try each source in order; move to the next if one fails to load
  const sources = [
    tool.local,
    tool.icon && `https://api.iconify.design/${tool.icon}.svg`,
    `https://www.google.com/s2/favicons?domain=${tool.domain}&sz=128`,
  ].filter(Boolean);

  const [step, setStep] = useState(0);
  const src = sources[step];
  const isFavicon = step === sources.length - 1;

  return (
    <motion.li
      variants={tileAnim}
      initial="initial"
      whileInView="animate"
      custom={index}
    >
      <img
        src={src}
        alt={tool.name}
        title={tool.name}
        loading="lazy"
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        onError={() => setStep((s) => Math.min(s + 1, sources.length - 1))}
        className={`h-[3.6rem] w-[3.6rem] sm:h-[4.2rem] sm:w-[4.2rem] lg:h-[4.6rem] lg:w-[4.6rem] object-contain transition-transform duration-300 ease-in-out hover:-translate-y-1.5 ${
          isFavicon ? "rounded-lg" : ""
        } ${tool.invertDark ? "dark:invert" : ""}`}
      />
    </motion.li>
  );
};

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const mouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", mouseMove);
    return () => window.removeEventListener("mousemove", mouseMove);
  }, []);

  useEffect(() => {
    const matchDark = window.matchMedia("(prefers-color-scheme: dark)");

    setIsDarkMode(matchDark.matches);

    const handleChange = (e) => setIsDarkMode(e.matches);
    matchDark.addEventListener("change", handleChange);

    return () => matchDark.removeEventListener("change", handleChange);
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 8,
      y: mousePosition.y - 8,
      height: 16,
      width: 16,
      backgroundColor: isDarkMode ? "#ffffff" : "#0e1012",
      mixBlendMode: isDarkMode ? "difference" : "normal",
      opacity: 0, // Hide in default
    },
    text: {
      x: mousePosition.x - 25,
      y: mousePosition.y - 25,
      height: 50,
      width: 50,
      backgroundColor: isDarkMode ? "#ffffff" : "#0e1012",
      mixBlendMode: "difference",
      opacity: 1, // Show when on text
    },
  };

  const textEnter = () => setCursorVariant("text");
  const textLeave = () => setCursorVariant("default");

  return (
    <div
      id="home"
      className="bg-[#F9F9F9] dark:bg-[#0e1012] flex flex-col h-auto lg:h-[100vh] w-full relative justify-center py-44 lg:py-0 px-0"
      style={{ cursor: "auto" }} // Force default system cursor globally
    >
      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999]"
        style={{ backgroundColor: "#0e1012" }}
        variants={variants}
        animate={cursorVariant}
        transition={{ type: "tween", ease: "backOut" }}
      />

      <div className="mx-auto max-w-[120rem] lg:px-16 md:px-16 px-8 py-0">
        <div className="flex flex-col lg:flex-row text-center items-center gap-12 lg:gap-40 h-auto lg:h-[80rem] justify-center relative">
          {/* Hero Main Section */}
          <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-40 relative">
            {/* Hero Text */}
            <div className="flex flex-col md:text-center lg:text-start max-w-[50rem] gap-2 relative">
              <h1
                onMouseEnter={textEnter}
                onMouseLeave={textLeave}
                className="text-[#2D2E32] dark:text-white lg:text-[6.5rem] md:text-7xl sm:text-6xl text-6xl mb-8 mt-8 font-bold"
              >
                Growth Engineer 🧲
              </h1>

              <p className="text-[#555555] dark:text-gray-300 text-[1.8rem]">
                Hi, I'm Samyak Shah. I build the automation and revenue
                systems that connect marketing, sales, and growth data.
              </p>

              {/* Social Icons */}
              <span className="flex lg:justify-start md:justify-center justify-center gap-5 my-10">
                {/* LinkedIn Icon */}
                <a
                  href="https://www.linkedin.com/in/samyak-shah-dev/"
                  aria-label="LinkedIn"
                  className="text-[#2d2e32] dark:text-white text-5xl transition-all hover:text-[#147EFB] dark:hover:text-[#147EFB]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path>
                    <path d="M8 11l0 5"></path>
                    <path d="M8 8l0 .01"></path>
                    <path d="M12 16l0 -5"></path>
                    <path d="M16 16v-3a2 2 0 0 0 -4 0"></path>
                  </svg>
                </a>

                {/* GitHub Icon */}
                <a
                  href="https://github.com/sam10556"
                  aria-label="GitHub"
                  className="text-[#2d2e32] dark:text-white text-5xl transition-all hover:text-[#147EFB] dark:hover:text-[#147EFB]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5"></path>
                  </svg>
                </a>
              </span>
            </div>

            {/* Hero Image */}
            <div
              className="hero-img h-[30rem] w-[30rem] lg:h-[37rem] lg:w-[37rem] bg-gray-300 dark:bg-gray-700 rounded-full"
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            ></div>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-col lg:flex-row items-center bottom-20 left-0 lg:absolute static text-center gap-8 lg:gap-12 lg:max-w-full">
            <p
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
              className="text-[#2d2e32] dark:text-white text-3xl font-semibold border-b-2 lg:border-b-0 lg:border-r-2 border-[#2d2e32] dark:border-gray-600 pb-6 lg:pb-0 lg:pr-10 whitespace-nowrap"
            >
              GTM Stack
            </p>

            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-6 sm:gap-x-10 lg:gap-x-12">
              {stack.map((tool, i) => (
                <ToolIcon
                  key={tool.name}
                  tool={tool}
                  index={i}
                  onEnter={textEnter}
                  onLeave={textLeave}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;