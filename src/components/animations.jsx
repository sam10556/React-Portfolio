import { motion } from "framer-motion";

/**
 * Three looping GTM illustrations, drawn as inline SVG.
 * - Neutral parts use currentColor, so they follow light/dark mode.
 * - Accent parts use your blue (#147EFB).
 *
 * Usage:
 *   <WaterfallEnrichment />
 *   <OutboundCampaign />
 *   <LeadRouting />
 *
 * Every component takes `framed` (default true: card background + border)
 * and `className`. Pass framed={false} to drop them straight onto a section.
 */

const BLUE = "#147EFB";
const LOOP = 6; // seconds per loop for the timeline-based animations

const textColor = "text-[#2d2e32] dark:text-white";

const Frame = ({ framed, className = "", children }) => (
  <div
    className={`${textColor} ${
      framed
        ? "rounded-2xl bg-white dark:bg-[#16181c] border border-gray-200 dark:border-white/10 shadow-sm p-6"
        : ""
    } ${className}`}
  >
    {children}
  </div>
);

// Fades an element in at `start`, out at `end` (both 0-1 fractions of LOOP)
const window_ = (start, end) => ({
  animate: { opacity: [0, 0, 1, 1, 0, 0] },
  transition: {
    duration: LOOP,
    repeat: Infinity,
    ease: "linear",
    times: [0, start, start + 0.03, end, end + 0.03, 1],
  },
});

/* ------------------------------------------------------------------ */
/* 1. Waterfall enrichment                                             */
/* A lead tries source 1, source 2, then source 3. The first two miss, */
/* the third hits, and the empty email field fills in.                 */
/* ------------------------------------------------------------------ */
export const WaterfallEnrichment = ({ framed = true, className = "" }) => {
  const sources = [
    { x: 110, y: 15, label: "Source 1", hit: false, at: [0.22, 0.36] },
    { x: 150, y: 80, label: "Source 2", hit: false, at: [0.47, 0.61] },
    { x: 190, y: 145, label: "Source 3", hit: true, at: [0.72, 0.92] },
  ];

  return (
    <Frame framed={framed} className={className}>
      <svg
        viewBox="0 0 300 200"
        className="w-full h-auto"
        role="img"
        aria-label="Waterfall enrichment: a lead is checked against three data sources in order until one returns an email"
      >
        {/* Connectors */}
        <g stroke="currentColor" strokeOpacity="0.25" strokeDasharray="4 4" fill="none">
          <path d="M70 100 C90 100 90 35 110 35" />
          <path d="M155 55 C155 70 195 65 195 80" />
          <path d="M195 120 C195 135 235 130 235 145" />
        </g>

        {/* Lead card */}
        <rect x="10" y="70" width="60" height="60" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.35" />
        <rect x="20" y="82" width="36" height="6" rx="3" fill="currentColor" fillOpacity="0.5" />
        <rect x="20" y="100" width="36" height="6" rx="3" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeDasharray="3 3" />
        <motion.rect x="20" y="100" width="36" height="6" rx="3" fill={BLUE} {...window_(0.8, 0.93)} />
        <text x="40" y="122" textAnchor="middle" fontSize="9" fill="currentColor" fillOpacity="0.6">
          email
        </text>

        {/* Sources */}
        {sources.map((s) => (
          <g key={s.label}>
            <rect x={s.x} y={s.y} width="90" height="40" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.35" />
            {s.hit && (
              <motion.rect
                x={s.x}
                y={s.y}
                width="90"
                height="40"
                rx="8"
                fill="none"
                stroke={BLUE}
                strokeWidth="2"
                {...window_(s.at[0], s.at[1])}
              />
            )}
            <text x={s.x + 14} y={s.y + 24} fontSize="12" fill="currentColor" fillOpacity="0.85">
              {s.label}
            </text>

            {/* Result mark: X for a miss, tick for a hit */}
            <g transform={`translate(${s.x + 72} ${s.y + 20})`}>
              {s.hit ? (
                <motion.path
                  d="M-6 0 L-2 5 L6 -5"
                  stroke={BLUE}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  {...window_(s.at[0], s.at[1])}
                />
              ) : (
                <motion.path
                  d="M-5 -5 L5 5 M5 -5 L-5 5"
                  stroke="currentColor"
                  strokeOpacity="0.6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  {...window_(s.at[0], s.at[1])}
                />
              )}
            </g>
          </g>
        ))}

        {/* Travelling lookup */}
        <motion.circle
          r="5"
          fill={BLUE}
          initial={{ opacity: 0 }}
          animate={{
            cx: [70, 155, 195, 235, 235],
            cy: [100, 35, 100, 165, 165],
            opacity: [0, 1, 1, 1, 0],
          }}
          transition={{
            duration: LOOP,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.2, 0.45, 0.7, 0.78],
          }}
        />
      </svg>
    </Frame>
  );
};

/* ------------------------------------------------------------------ */
/* 2. Outbound campaign                                                */
/* Email, then LinkedIn, then a call. A progress line draws across and */
/* ends in a reply.                                                    */
/* ------------------------------------------------------------------ */
const pop = (start) => ({
  animate: { opacity: [0, 0, 1, 1, 0], scale: [0.6, 0.6, 1, 1, 1] },
  transition: {
    duration: LOOP,
    repeat: Infinity,
    ease: "easeOut",
    times: [0, start, start + 0.05, 0.93, 1],
  },
  style: { transformBox: "fill-box", transformOrigin: "center" },
});

export const OutboundCampaign = ({ framed = true, className = "" }) => (
  <Frame framed={framed} className={className}>
    <svg
      viewBox="0 0 320 140"
      className="w-full h-auto"
      role="img"
      aria-label="Outbound campaign: an email, a LinkedIn touch and a call, ending in a reply"
    >
      {/* Track + progress line */}
      <path d="M50 60 H285" stroke="currentColor" strokeOpacity="0.15" strokeWidth="2" fill="none" />
      <motion.path
        d="M50 60 H285"
        stroke={BLUE}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        animate={{ pathLength: [0, 0, 1, 1, 1], opacity: [1, 1, 1, 1, 0] }}
        transition={{
          duration: LOOP,
          repeat: Infinity,
          ease: "linear",
          times: [0, 0.05, 0.75, 0.93, 1],
        }}
      />

      {/* Touch 1: email */}
      <motion.g {...pop(0.05)}>
        <circle cx="50" cy="60" r="24" fill="none" stroke="currentColor" strokeOpacity="0.4" />
        <g transform="translate(50 60)" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
          <rect x="-10" y="-7" width="20" height="14" rx="2" />
          <path d="M-10 -5 L0 2 L10 -5" />
        </g>
      </motion.g>

      {/* Touch 2: LinkedIn */}
      <motion.g {...pop(0.3)}>
        <circle cx="130" cy="60" r="24" fill="none" stroke="currentColor" strokeOpacity="0.4" />
        <text x="130" y="66" textAnchor="middle" fontSize="17" fontWeight="700" fill="currentColor">
          in
        </text>
      </motion.g>

      {/* Touch 3: call */}
      <motion.g {...pop(0.55)}>
        <circle cx="210" cy="60" r="24" fill="none" stroke="currentColor" strokeOpacity="0.4" />
        <g transform="translate(210 60)" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <rect x="-6" y="-10" width="12" height="20" rx="3" />
          <path d="M-2 6 H2" />
        </g>
      </motion.g>

      {/* Reply */}
      <motion.circle
        cx="285"
        cy="60"
        fill="none"
        stroke={BLUE}
        animate={{ r: [22, 22, 38, 38], opacity: [0, 0.6, 0, 0] }}
        transition={{ duration: LOOP, repeat: Infinity, ease: "easeOut", times: [0, 0.75, 0.92, 1] }}
      />
      <motion.g {...pop(0.75)}>
        <circle cx="285" cy="60" r="22" fill={BLUE} />
        <path d="M276 60 L283 67 L295 53" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </motion.g>

      {/* Labels */}
      <g fontSize="11" textAnchor="middle" fill="currentColor" fillOpacity="0.75">
        <text x="50" y="106">Email</text>
        <text x="130" y="106">LinkedIn</text>
        <text x="210" y="106">Call</text>
      </g>
      <text x="285" y="106" textAnchor="middle" fontSize="11" fontWeight="600" fill={BLUE}>
        Reply
      </text>
    </svg>
  </Frame>
);

/* ------------------------------------------------------------------ */
/* 3. Lead routing                                                     */
/* Leads enter, get scored, and split to SDR / nurture / drop.         */
/* ------------------------------------------------------------------ */
const routes = [
  { y: 35, label: "SDR", mid: [180, 68], hot: true },
  { y: 100, label: "Nurture", mid: [180, 100], hot: false },
  { y: 165, label: "Drop", mid: [180, 132], hot: false },
];

export const LeadRouting = ({ framed = true, className = "" }) => (
  <Frame framed={framed} className={className}>
    <svg
      viewBox="0 0 300 200"
      className="w-full h-auto"
      role="img"
      aria-label="Lead routing: incoming leads are scored and sent to an SDR, a nurture sequence, or dropped"
    >
      {/* Paths */}
      <g stroke="currentColor" strokeOpacity="0.25" strokeDasharray="4 4" fill="none">
        <path d="M40 100 H92" />
        <path d="M128 100 C170 100 190 35 228 35" />
        <path d="M128 100 H228" />
        <path d="M128 100 C170 100 190 165 228 165" />
      </g>

      {/* Lead source */}
      <circle cx="30" cy="100" r="10" fill="none" stroke="currentColor" strokeOpacity="0.5" />
      <text x="30" y="124" textAnchor="middle" fontSize="10" fill="currentColor" fillOpacity="0.7">
        Lead
      </text>

      {/* Scoring diamond */}
      <path d="M110 80 L130 100 L110 120 L90 100 Z" fill="none" stroke={BLUE} strokeWidth="1.8" strokeLinejoin="round" />
      <text x="110" y="103" textAnchor="middle" fontSize="9" fill="currentColor" fillOpacity="0.85">
        Score
      </text>

      {/* Destinations */}
      {routes.map((r, i) => (
        <g key={r.label}>
          <motion.rect
            x="228"
            y={r.y - 15}
            width="64"
            height="30"
            rx="8"
            fill="none"
            stroke={r.hot ? BLUE : "currentColor"}
            strokeWidth={r.hot ? 2 : 1.5}
            initial={{ strokeOpacity: 0.35 }}
            animate={{ strokeOpacity: [0.35, 0.35, 1, 0.35] }}
            transition={{
              duration: 1.6,
              delay: i * 1.6,
              repeat: Infinity,
              repeatDelay: 3.2,
              times: [0, 0.8, 0.9, 1],
            }}
          />
          <text x="260" y={r.y + 4} textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.85">
            {r.label}
          </text>
        </g>
      ))}

      {/* Leads in motion, one to each destination in turn */}
      {routes.map((r, i) => (
        <motion.circle
          key={r.label}
          r="5"
          fill={BLUE}
          initial={{ opacity: 0 }}
          animate={{
            cx: [30, 110, r.mid[0], 255, 255],
            cy: [100, 100, r.mid[1], r.y, r.y],
            opacity: [0, 1, 1, 1, 0],
          }}
          transition={{
            duration: 1.6,
            delay: i * 1.6,
            repeat: Infinity,
            repeatDelay: 3.2,
            ease: "easeInOut",
            times: [0, 0.25, 0.55, 0.85, 1],
          }}
        />
      ))}
    </svg>
  </Frame>
);

export default { WaterfallEnrichment, OutboundCampaign, LeadRouting };