"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

export const skills = [
  {
    name: "Design tools",
    icon: "pen",
    colour: "#78adff",
    sheet: "studio",
    position: "0 0",
    caption: "Every pixel has a purpose.",
    items: ["Figma", "FigJam", "Adobe XD", "Illustrator", "Photoshop", "After Effects", "Blender"],
  },
  {
    name: "Frontend",
    icon: "code",
    colour: "#ffb748",
    sheet: "studio",
    position: "100% 0",
    caption: "I build what I design.",
    items: [
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "React (basic)",
      "Component handoff",
      "Shopify development",
      "Liquid templates",
    ],
  },
  {
    name: "Product & research",
    icon: "search",
    colour: "#ff7461",
    sheet: "studio",
    position: "0 100%",
    caption: "What is getting in the way?",
    items: [
      "User interviews",
      "Jobs to be done",
      "Personas",
      "Journey maps",
      "Heuristic evaluation",
      "Usability testing",
      "A/B testing",
    ],
  },
  {
    name: "UI & interaction",
    icon: "pointer",
    colour: "#eba3ed",
    sheet: "craft",
    position: "0 0",
    caption: "What happens after the tap?",
    items: [
      "Wireframes",
      "User flows",
      "Information architecture",
      "Design systems",
      "Components & variants",
      "Auto layout",
      "8pt grid",
      "Micro-interactions",
    ],
  },
  {
    name: "Prototyping & handoff",
    icon: "layers",
    colour: "#74d9a2",
    sheet: "craft",
    position: "100% 0",
    caption: "Show how each state works.",
    items: [
      "Figma prototypes",
      "Dev Mode & specs",
      "Redlines",
      "Design tokens",
      "Component docs",
      "Lottie / Rive",
    ],
  },
  {
    name: "Accessibility",
    icon: "person",
    colour: "#ffa95b",
    sheet: "craft",
    position: "0 100%",
    caption: "Can I use it with just a keyboard?",
    items: [
      "WCAG 2.1 AA",
      "Colour contrast",
      "Keyboard navigation",
      "Focus order",
      "Semantic structure",
      "Screen reader basics",
    ],
  },
  {
    name: "Analytics & QA",
    icon: "chart",
    colour: "#6ed8ed",
    sheet: "studio",
    position: "100% 100%",
    caption: "Test the whole journey.",
    items: [
      "GA4",
      "Hotjar",
      "Mixpanel / Heap",
      "CleverTap",
      "Lighthouse",
      "axe DevTools",
      "BrowserStack",
      "Jira",
      "End-to-end QA testing",
      "UX testing & CRO audits",
    ],
  },
  {
    name: "Graphic designing",
    icon: "palette",
    colour: "#ffd20b",
    sheet: "studio",
    position: "0 0",
    caption: "Every surface carries the story.",
    items: [
      "Graphic designing",
      "Brand identity",
      "Packaging & product labels",
      "Carton dielines",
      "Hospitality menus",
      "Product catalogues",
      "Social campaign posters",
    ],
  },
  {
    name: "Shopify & eCommerce",
    icon: "bag",
    colour: "#90de84",
    sheet: "studio",
    position: "100% 0",
    caption: "Make wholesale buying effortless.",
    items: [
      "Shopify development",
      "Shopify B2B storefronts",
      "Liquid templates",
      "Collection & SKU taxonomy",
      "Excl. GST & carton pricing",
      "Quote-on-request UX",
      "Trade Account onboarding",
      "Digital credit applications",
    ],
  },
  {
    name: "AI Creative Director",
    icon: "film",
    colour: "#ff8fab",
    sheet: "craft",
    position: "0 100%",
    caption: "Directing story, rhythm and frame.",
    items: [
      "AI Creative Director",
      "AI short films",
      "Storyboarding & scripting",
      "Visual consistency",
      "AI video generation",
      "Voice, score & sound design",
      "Interactive comic books",
    ],
  },
  {
    name: "SEO & Digital Marketing",
    icon: "megaphone",
    colour: "#66ddeb",
    sheet: "studio",
    position: "100% 100%",
    caption: "Built to be found and shared.",
    items: [
      "Digital marketing specialist",
      "On-page SEO",
      "Collection & product metadata",
      "Search-friendly URL structure",
      "Image alt optimization",
      "Social media management",
      "Promotional reels",
      "Digital ad campaigns",
    ],
  },
];

export const roles = [
  {
    name: "GM Imports Australia",
    role: "Shopify, UI/UX, graphics & SEO",
    date: "Present",
    place: "Australia · Remote",
    live: true,
    colour: "#ffcf13",
    note: "I designed, built and tested a wholesale Shopify store with online trade and credit applications. I also design packaging and manage SEO and social content.",
    link: "/work/10/",
    cta: "View case study",
  },
  {
    name: "Freelance",
    role: "UI/UX Designer",
    date: "Aug 2024 – Present",
    place: "India & global · Remote",
    live: true,
    colour: "#66ddeb",
    note: "I designed responsive wireframes for Resole.io, a visual identity for Aaduri and an interface system for the Frutos health app.",
    link: "/work/",
    cta: "View work",
  },
  {
    name: "Lovely Professional University",
    role: "Assistant Professor",
    date: "Jan 2026 – Jun 2026",
    place: "Punjab, India",
    colour: "#ff775e",
    note: "I taught UI/UX to undergraduate and postgraduate students, mentored design projects and helped develop coursework in human-computer interaction.",
    link: "/resume/",
    cta: "View résumé",
  },
  {
    name: "OpenDhi",
    role: "UI/UX Design Intern",
    date: "Aug 2025 – Dec 2025",
    place: "Hyderabad, India",
    colour: "#b89aff",
    note: "I worked on the Bhaiyaa app and its Figma components. For ADT Solution, I redesigned the payroll pages, comparison tables and tax calculator.",
    link: "/work/1/",
    cta: "View ADT case study",
  },
  {
    name: "Myrik",
    role: "UI/UX Design Intern",
    date: "Apr 2024 – Jun 2024",
    place: "Mumbai, India",
    colour: "#90de84",
    note: "I researched and prototyped an electric ride booking flow. Usability tests helped me refine how riders share their location and check fares.",
    link: "/work/2/",
    cta: "View Myrik case study",
  },
  {
    name: "CollegeDekho",
    role: "UI/UX Design Intern",
    date: "Jan 2024 – Apr 2024",
    place: "Delhi, India",
    colour: "#ffac48",
    note: "I interviewed IELTS candidates and working professionals, then prototyped an app for Hindi speakers practising English pronunciation.",
    link: "/resume/",
    cta: "View résumé",
  },
];

const paths = {
  up: "M5 19 19 5M6 5h13v13",
  right: "M3 12h18M13 4l8 8-8 8",
  left: "M21 12H3m8-8-8 8 8 8",
  resume: "M5 2h9l5 5v15H5ZM14 2v6h5M8.5 12h7m-7 4h5",
  pin: "M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  case: "M5 7h14q2 0 2 2v10q0 1-2 1H5q-2 0-2-1V9q0-2 2-2ZM9 7V4h6v3M3 12q9 4 18 0M12 13v3",
  pen: "M2.8 21.2 6 7l8-2 5 5-2 8-14.2 3.2Zm0 0 7.6-7.6M14 5l3-3 5 5-3 3m-5 2a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 1 1 4.4 0",
  code: "m7.5 6-6 6 6 6M16.5 6l6 6-6 6M14 3l-4 18",
  search: "M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.5 6 6M7 9q.5-2 3-2.5",
  pointer: "m4 3 16.5 7.6-7.1 2.6-2.8 7.3L4 3Zm10 11 7 7",
  layers: "m2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5",
  person: "M14.1 4a2.1 2.1 0 1 1-4.2 0 2.1 2.1 0 1 1 4.2 0ZM3 8q9 3 18 0M12 10v4l-5 8m5-8 5 8",
  chart: "M3 3v18h18M8 16v-5m5 5V4m5 12V8",
  more: "M5 12h14M12 5v14",
  less: "M5 12h14",
  close: "M5 5l14 14M19 5 5 19",
  list: "M3 5h.5M3 12h.5M3 19h.5M8 5h13M8 12h13M8 19h13",
  grid: "M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",
  flip: "M5 10a8.2 8.2 0 1 1 .6 6M5 4v6h6",
  palette:
    "M12 3a9 9 0 0 0 0 18c1.5 0 2.2-.9 2.2-2 0-.6-.2-1.1-.2-1.5 0-1 .8-1.5 1.8-1.5H18a3 3 0 0 0 3-3c0-5-4-10-9-10Zm-4.5 8.5h.01M10.5 7.5h.01M14.5 7.5h.01M16.5 10.5h.01",
  bag: "M5 7h14l1 13H4L5 7Zm4 2V6a3 3 0 0 1 6 0v3",
  film: "M3 6h18v12H3V6Zm4 0v12M17 6v12M3 10h4M17 10h4M3 14h4M17 14h4M10.5 9.5l4.5 2.5-4.5 2.5V9.5Z",
  megaphone: "M3 11v2a1 1 0 0 0 1 1h2.5l7.5 4.5V5.5L6.5 10H4a1 1 0 0 0-1 1Zm3.5 3 1.5 5M17 8.5a4 4 0 0 1 0 7",
};

const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" className="yc-icon" focusable="false" aria-hidden="true">
    <path d={paths[name]} />
  </svg>
);

const num = (n) => String(n).padStart(2, "0");

function trackRoleLink(role) {
  if (role.link === "/resume/") {
    trackEvent("resume_view", { source_page: "/about/#experience" });
  } else if (role.link.startsWith("/work/")) {
    trackEvent("case_study_open", {
      source_page: "/about/#experience",
      project: role.name,
      destination: role.link,
    });
  }
}

function Mark({ index, children }) {
  return (
    <div className="yc-mark">
      <span>Issue #{num(index)}</span>
      <i aria-hidden="true" />
      {children}
    </div>
  );
}

function Stroke() {
  return (
    <svg className="yc-stroke" aria-hidden="true" viewBox="0 0 360 29" preserveAspectRatio="none">
      <path
        fill="currentColor"
        d="M0 19Q121 -3 329 6L295 9 358 10 337 13 350 15Q206 9 13 25L25 21 4 24Z"
      />
      <path
        d="M17 21Q157 3 359 10M49 27Q205 10 292 14M7 15Q99 3 183 4"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function FactIcon({ type }) {
  const color = "#ffd01a";
  return (
    <svg
      viewBox="0 0 80 76"
      aria-hidden="true"
      className="yc-fact-art"
      stroke="#111"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {type === "bolt" ? (
        <g transform="rotate(5 40 38)">
          <path d="M34 8 18 45l18-1-6 28 36-43-19 1 11-22Z" fill="#111" />
          <path d="M31 4 15 41l18-1-6 28 36-43-19 1L55 4Z" fill={color} />
          <path d="m35 10-8 17" stroke="#fff" strokeWidth="4" />
          <path d="m56 10 6-5M64 20l11-3M12 49l-7 6M18 53l-5 12M7 34l-5-1" />
        </g>
      ) : type === "pages" ? (
        <g transform="rotate(-8 38 38)">
          <path d="M13 17 56 8l10 51-42 10Z" fill="#141414" />
          <path d="M8 16 53 6l9 51-44 9Z" fill={color} />
          <path d="M23 11h34l10 10v45H23Z" fill="#151515" />
          <path d="M19 8h34l10 10v44H19Z" fill="#fff" />
          <path d="M53 8v12h10M26 42h30m-30 7h25m-25 7h15" />
          <path fill={color} d="M26 24h30v12H26Z" />
          <path d="m66 11 6-5m-2 13 7-1" />
        </g>
      ) : (
        <g transform="rotate(-7 39 36)">
          <path d="M18 34v19q19 16 42 0V33" fill="#111" />
          <path d="M16 30v20q21 16 42 0V31" fill={color} />
          <path d="m3 31 37-17 36 17-36 18Z" fill="#131313" />
          <path d="m3 26 37-17 36 17-36 17Z" fill={color} />
          <path d="m23 23 13-6" stroke="#fff" strokeWidth="4" />
          <path d="m39 26 27 9v13" fill="none" />
          <path d="M66 45q-4 0-4 5l-2 10h12l-3-11q0-4-3-4Z" fill={color} />
          <path d="M37 26h5m-31-9L6 12m15 0-4-7M6 41l-4 4" />
        </g>
      )}
    </svg>
  );
}

/**
 * Issue #01 — Origin story cover portrait, bio, CTAs, and 3 profile facts strip.
 */
export function OriginCover({ base = "" }) {
  return (
    <section className="yc-origin" id="origin-story" aria-labelledby="yc-title">
      <div className="yc-portrait">
        <div
          className="yc-cover-art"
          role="img"
          aria-label="Comic portrait of Yash Srivastava in a black blazer, framed by a gold ink burst."
        />
        <div className="yc-copy">
          <Mark index={1}>Origin story</Mark>
          <h1 id="yc-title">
            <span>Designing with</span>{" "}
            <strong>
              Heart <em>&amp;</em>
            </strong>{" "}
            <span>
              Curiosity<span className="yc-dot">.</span>
              <Stroke />
            </span>
          </h1>
          <p>
            I’m <b>Yash Srivastava</b>, a product designer for B2B SaaS and eCommerce. At{" "}
            <b>GM Imports Australia</b>, I built a Shopify store where wholesale buyers can order
            supplies and apply for trade credit.
          </p>
          <div className="yc-locale">
            <span>
              <Icon name="pin" />
              Bengaluru, India
            </span>
            <i />
            <span>
              <Icon name="case" />
              Working remotely
            </span>
          </div>
          <div className="yc-actions">
            <Link prefetch={false} className="yc-btn yc-solid" href={`${base}/contact/`}>
              Get in touch <Icon name="up" />
            </Link>
            <Link
              prefetch={false}
              className="yc-btn yc-ghost"
              href={`${base}/resume/`}
              onClick={() => trackEvent("resume_view", { source_page: "/about/#origin-story" })}
            >
              <Icon name="resume" />
              View résumé
            </Link>
          </div>
        </div>
        <div className="yc-sign" aria-hidden="true">
          Yash Srivastava
          <Stroke />
        </div>
      </div>

      <div className="yc-strip">
        <div className="yc-fact">
          <FactIcon type="bolt" />
          <strong>2+</strong>
          <span>
            Years in design
            <br />
            &amp; development
          </span>
        </div>
        <Link prefetch={false} className="yc-fact" href={`${base}/work/`}>
          <FactIcon type="pages" />
          <strong>04</strong>
          <span>
            Featured
            <br />
            case studies <Icon name="up" />
          </span>
        </Link>
        <div className="yc-fact">
          <FactIcon type="cap" />
          <strong>M.Des</strong>
          <span>
            DIT University
            <br />
            <small>2022 – 2024</small>
          </span>
        </div>
      </div>
    </section>
  );
}

function Scene({ skill }) {
  return (
    <div className="yc-scene" aria-hidden="true" key={skill.icon}>
      <div className={`yc-still yc-${skill.sheet}`} style={{ backgroundPosition: skill.position }} />
      <div className="yc-quote">{skill.caption}</div>
    </div>
  );
}

/**
 * Issue #02 — Interactive 7-group Skills & Tools panel with synchronized comic art.
 */
export function Toolbox() {
  const [active, pick] = useState(0);
  const [last, setLast] = useState(0);
  const entries = useRef([]);

  function select(i) {
    const open = active !== i;
    setLast(i);
    pick(open ? i : -1);
    if (open && entries.current[i]?.closest(".yc")?.clientWidth <= 760) {
      requestAnimationFrame(() => {
        const b = entries.current[i];
        if (!b) return;
        const r = b.getBoundingClientRect();
        if (r.top < 88 || r.top > window.innerHeight * 0.36) {
          b.scrollIntoView({ block: "start", behavior: "instant" });
        }
      });
    }
  }

  function shortcut(e, i) {
    const keys = { ArrowUp: i - 1, ArrowDown: i + 1, Home: 0, End: skills.length - 1 };
    if (!Object.prototype.hasOwnProperty.call(keys, e.key) || e.metaKey || e.altKey || e.ctrlKey) {
      return;
    }
    const next = (keys[e.key] + skills.length) % skills.length;
    e.preventDefault();
    entries.current[next]?.focus();
  }

  return (
    <section className="yc-chapter yc-tools" id="skills" aria-labelledby="yc-tools-title">
      <div className="yc-heading">
        <div>
          <Mark index={2}>Skills &amp; tools</Mark>
          <h2 id="yc-tools-title">
            What I <em>work with</em>
          </h2>
        </div>
        <div className="yc-flash" aria-hidden="true" />
      </div>

      <div className="yc-board">
        <div className="yc-picture">
          <Scene skill={skills[last]} />
        </div>
        <div className="yc-categories">
          {skills.map((s, i) => (
            <div
              className="yc-group"
              data-active={active === i}
              key={s.name}
              style={{ "--tone": s.colour }}
            >
              <h3>
                <button
                  type="button"
                  id={`yc-skill-${i}`}
                  aria-expanded={active === i}
                  aria-controls={`yc-list-${i}`}
                  ref={(el) => {
                    entries.current[i] = el;
                  }}
                  onClick={() => select(i)}
                  onKeyDown={(e) => shortcut(e, i)}
                >
                  <span className="yc-square">
                    <Icon name={s.icon} />
                  </span>
                  {s.name}
                  <Icon name={active === i ? "less" : "more"} />
                </button>
              </h3>
              <div
                id={`yc-list-${i}`}
                role="region"
                aria-labelledby={`yc-skill-${i}`}
                hidden={active !== i}
              >
                {active === i ? <Scene skill={s} /> : null}
                <ul>
                  {s.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RoleArt({ index }) {
  return (
    <div aria-hidden="true" className="yc-snapshot">
      <span style={{ backgroundPosition: `${(index % 2) * 100}% ${Math.floor(index / 2) * 50}%` }} />
    </div>
  );
}

function Moment({ role, index, base, suppress }) {
  const [back, setBack] = useState(false);

  return (
    <article
      onKeyDown={(e) => {
        if (back && e.key === "Escape") {
          e.preventDefault();
          setBack(false);
          e.currentTarget.querySelector(".yc-turn")?.focus({ preventScroll: true });
        }
      }}
      className="yc-moment"
      data-back={back}
      style={{ "--tone": role.colour }}
    >
      <button
        className="yc-turn"
        type="button"
        aria-label={`${back ? "Return to " : "Flip "}${role.name}`}
        aria-expanded={back}
        aria-controls={`yc-more-${index}`}
        onClick={(e) => {
          if (!e.detail || performance.now() - suppress.current > 360) {
            setBack(!back);
          }
        }}
      >
        <Icon name={back ? "close" : "flip"} />
      </button>

      <div className="yc-swing">
        <div className="yc-clip" aria-hidden="true">
          <i />
        </div>
        <div className="yc-fold">
          <div className="yc-front">
            <RoleArt index={index} />
            <div className="yc-memo">
              <div className="yc-when">
                {role.live ? <i /> : null}
                {role.date}
              </div>
              <h3>{role.name}</h3>
              <p>{role.role}</p>
            </div>
          </div>
          <div className="yc-reverse" id={`yc-more-${index}`} aria-hidden={!back}>
            <strong>{role.name}</strong>
            <div>
              <Icon name="pin" />
              {role.place}
            </div>
            <p>{role.note}</p>
            <Link
              prefetch={false}
              href={`${base}${role.link}`}
              tabIndex={back ? 0 : -1}
              onClick={() => trackRoleLink(role)}
            >
              {role.cta} <Icon name="up" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * Issue #03 — Hanging polaroid experience clothesline carousel + Timeline toggle.
 */
export function Experience({ base = "" }) {
  const [timeline, toggle] = useState(false);
  const [first, setFirst] = useState(0);
  const [size, setSize] = useState(3);
  const box = useRef(null);
  const railRef = useRef(null);
  const wallRef = useRef(null);
  const gesture = useRef(null);
  const suppress = useRef(-1000);

  useEffect(() => {
    const obs = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      const n = w <= 625 ? 1 : w <= 960 ? 2 : 3;
      setSize(n);
      setFirst((prev) => Math.floor(prev / n) * n);
    });
    if (box.current) obs.observe(box.current);
    return () => obs.disconnect();
  }, []);

  const move = (delta) => setFirst((f) => (f + roles.length + delta * size) % roles.length);

  function resetDragVisuals() {
    if (railRef.current) railRef.current.dataset.dragging = "false";
    if (wallRef.current) {
      wallRef.current.style.setProperty("--yc-drag-x", "0px");
      wallRef.current.style.setProperty("--yc-drag-tilt", "0deg");
    }
  }

  function keys(e) {
    if (e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || timeline) return;
    const go = {
      ArrowLeft: () => move(-1),
      ArrowRight: () => move(1),
      Home: () => setFirst(0),
      End: () => setFirst(roles.length - size),
    };
    if (Object.prototype.hasOwnProperty.call(go, e.key)) {
      e.preventDefault();
      go[e.key]();
      if (e.target.closest(".yc-rail")) {
        box.current?.querySelector(".yc-next")?.focus({ preventScroll: true });
      }
    }
  }

  function start(e) {
    if (e.isPrimary && e.button === 0 && !e.target.closest("a")) {
      gesture.current = [e.clientX, e.clientY, e.pointerId, false];
    }
  }

  function trackDrag(e) {
    const g = gesture.current;
    if (!g || g[2] !== e.pointerId) return;
    const x = e.clientX - g[0];
    const y = e.clientY - g[1];
    if (!g[3] && Math.abs(x) > 5 && Math.abs(x) > Math.abs(y) * 1.1) {
      g[3] = true;
      if (railRef.current) {
        railRef.current.dataset.dragging = "true";
        try {
          railRef.current.setPointerCapture(e.pointerId);
        } catch {
          // Ignore synthetic pointer capture failure
        }
      }
    }
    if (g[3] && wallRef.current) {
      const clampedX = Math.max(-240, Math.min(240, x));
      const tilt = Math.max(-6.5, Math.min(6.5, -clampedX * 0.045));
      wallRef.current.style.setProperty("--yc-drag-x", `${clampedX.toFixed(1)}px`);
      wallRef.current.style.setProperty("--yc-drag-tilt", `${tilt.toFixed(2)}deg`);
    }
  }

  function end(e) {
    const g = gesture.current;
    if (!g || g[2] !== e.pointerId) return;
    const x = e.clientX - g[0];
    const y = e.clientY - g[1];
    gesture.current = null;
    resetDragVisuals();
    if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.32) {
      suppress.current = performance.now();
      move(x < 0 ? 1 : -1);
    } else if (g[3]) {
      suppress.current = performance.now();
    }
  }

  return (
    <section
      className="yc-chapter yc-exp"
      id="experience"
      ref={box}
      aria-labelledby="yc-exp-title"
      onKeyDown={keys}
    >
      <div className="yc-heading">
        <div>
          <Mark index={3}>Experience</Mark>
          <h2 id="yc-exp-title">
            Moments <em>captured</em>
          </h2>
        </div>
        <div className="yc-controls">
          <button
            className="yc-swap"
            type="button"
            onClick={() => toggle((v) => !v)}
            aria-pressed={timeline}
            aria-controls="yc-roles"
          >
            <Icon name={timeline ? "grid" : "list"} />
            {timeline ? "Cards" : "Timeline"}
          </button>
          {!timeline ? (
            <div className="yc-nav">
              <button type="button" aria-label="Previous roles" onClick={() => move(-1)}>
                <Icon name="left" />
              </button>
              <button className="yc-next" type="button" aria-label="Next roles" onClick={() => move(1)}>
                <Icon name="right" />
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <div id="yc-roles">
        {timeline ? (
          <ol className="yc-history">
            {roles.map((r, i) => (
              <li key={r.name} style={{ "--tone": r.colour }}>
                <RoleArt index={i} />
                <div>
                  <div className="yc-when">
                    {r.live ? <i /> : null}
                    {r.date}
                  </div>
                  <h3>{r.name}</h3>
                  <strong>
                    {r.role} · {r.place}
                  </strong>
                  <p>{r.note}</p>
                </div>
                <Link
                  prefetch={false}
                  className="yc-follow"
                  href={`${base}${r.link}`}
                  aria-label={`${r.cta} for ${r.name}`}
                  onClick={() => trackRoleLink(r)}
                >
                  <Icon name="up" />
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <div className="yc-carousel">
            <div
              ref={railRef}
              className="yc-rail"
              data-dragging="false"
              role="group"
              aria-roledescription="carousel"
              aria-label="Work experience — drag sideways or click cards to flip"
              onPointerDown={start}
              onPointerMove={trackDrag}
              onPointerUp={end}
              onPointerCancel={() => {
                gesture.current = null;
                resetDragVisuals();
              }}
            >
              <div className="yc-sky" aria-hidden="true" />
              <div className="yc-wire" aria-hidden="true" />
              <div ref={wallRef} className="yc-wall" key={`${first}-${size}`} data-size={size}>
                {roles.slice(first, first + size).map((r, i) => (
                  <Moment key={r.name} role={r} index={i + first} base={base} suppress={suppress} />
                ))}
              </div>
            </div>
            <div className="yc-progress">
              <span>
                <Icon name="flip" />
                Flip a card to see my work
              </span>
              <span className="yc-range" role="status" aria-live="polite">
                {num(first + 1)}
                {size > 1 ? ` – ${num(first + size)}` : ""} <span>/ {num(roles.length)}</span>
              </span>
              <div className="yc-pages">
                {Array.from({ length: roles.length / size }, (_, n) => (
                  <button
                    key={n}
                    type="button"
                    aria-label={`Show ${roles[n * size].name}${size > 1 ? " and next roles" : ""}`}
                    aria-pressed={n * size === first}
                    onClick={() => setFirst(n * size)}
                  >
                    <i />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Renders Issue #01 Origin Story, Issue #02 Skills & Tools, and Issue #03 Experience.
 */
export default function AboutComic({ base = "" }) {
  return (
    <div className="yc-backdrop">
      <div className="yc" data-yash-comic="">
        <div className="yc-wrap">
          <OriginCover base={base} />
          <Toolbox />
          <Experience base={base} />
        </div>
      </div>
    </div>
  );
}
