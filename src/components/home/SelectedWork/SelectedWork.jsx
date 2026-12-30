"use client";
/* eslint-disable @next/next/no-img-element */

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { getOptimizedUrl } from "@/lib/assetUrl";
import { trackEvent } from "@/lib/analytics";

const projects = [
  {
    id: "gm",
    title: "GM Imports Australia",
    href: "/work/10/",
    status: "Live store",
    summary: "Built a Shopify storefront with online trade and credit applications.",
    label: "Shopify B2B  ·  Shipped",
    brief:
      "Wholesale buyers needed to see carton prices, request quotes and apply for trade credit without emailing forms.",
    made: "I designed and built the storefront, including GST labels, quote requests and online applications for trade accounts and credit.",
    screens: [
      {
        label: "Desktop",
        alt: "GM Imports wholesale storefront with category navigation and sugarcane packaging.",
        className: "sw-monitor sw-store",
        file: "gm-desktop.jpg",
        width: 1366,
        height: 948,
      },
      {
        label: "Mobile",
        alt: "Mobile layout of the GM Imports store with the product carousel and shopping links.",
        className: "sw-handset sw-store-m",
        file: "gm-mobile.jpg",
        width: 390,
        height: 852,
      },
    ],
  },
  {
    id: "campus",
    title: "Campus Bites",
    href: "/work/8/",
    status: "Prototype",
    summary: "Connected student orders, kitchen queues and pickup.",
    label: "Food ordering  ·  Prototype",
    brief:
      "At lunchtime, students crowded the counter while kitchen staff called out orders and tracked unpaid tickets.",
    made: "I prototyped a student ordering flow, a live kitchen queue and pickup codes. I also designed the admin dashboard for store activity and fees.",
    screens: [
      {
        label: "Dashboard",
        alt: "Campus Bites admin dashboard with order totals, store status and fees by store.",
        className: "sw-monitor sw-admin",
        file: "campus-admin.png",
        width: 1000,
        height: 464,
      },
      {
        label: "Student app",
        alt: "Food courts near campus with availability and crowd levels.",
        className: "sw-handset sw-order",
        file: "campus-mobile.png",
        width: 420,
        height: 938,
      },
    ],
  },
  {
    id: "myrik",
    title: "Myrik",
    href: "/work/2/",
    status: "Internship",
    summary: "Designed a booking flow that shows fares upfront.",
    label: "Mobility  ·  Internship",
    brief:
      "First-time riders were unsure when to share their location and how much their trip would cost.",
    made: "I researched the booking process and tested a flow that explains location access and shows the fare before the rider confirms.",
    screens: [
      {
        label: "Home",
        alt: "The Myrik home screen with nearby vehicles, ride scheduling and a destination field.",
        className: "sw-handset sw-home",
        file: "myrik-home.png",
        width: 414,
        height: 740,
      },
      {
        label: "Booking",
        alt: "Options to share a ride or book a private vehicle and choose passenger numbers.",
        className: "sw-handset sw-book",
        file: "myrik-booking.png",
        width: 412,
        height: 740,
      },
      {
        label: "Tracking",
        alt: "The pickup route and driver details after booking.",
        className: "sw-handset sw-track",
        file: "myrik-tracking.png",
        width: 366,
        height: 650,
      },
    ],
    start: 1,
  },
  {
    id: "adt",
    title: "ADT Solution",
    href: "/work/1/",
    status: "Redesign proposal",
    summary: "Redesigned how HR teams compare global payroll services.",
    label: "B2B SaaS  ·  Internship",
    brief:
      "HR and finance teams needed to compare payroll services before deciding whether to book a demo.",
    made: "I proposed a new page structure, a pricing comparison and a gross-to-net pay calculator to help teams evaluate their options.",
    screens: [
      {
        label: "Payroll",
        alt: "ADT global payroll page with a product overview and demo options.",
        className: "sw-monitor sw-payroll",
        file: "adt-payroll.jpg",
        width: 1399,
        height: 971,
      },
      {
        label: "Pricing",
        alt: "The proposed pricing table, pay calculator and frequently asked questions.",
        className: "sw-sheet",
        file: "adt-pricing.png",
        width: 337,
        height: 1000,
        tall: true,
      },
    ],
  },
];

const noSubscribe = () => () => {};
const yes = () => true;
const no = () => false;
const two = (n) => String(n).padStart(2, "0");

const Icon = ({ name }) => (
  <svg aria-hidden="true">
    <use href={`#sw-${name}`} />
  </svg>
);

/**
 * Homepage and landing Selected Work grid/list showcase with interactive preview modal.
 */
export default function SelectedWork({
  assetBase = "/selected-work/assets",
  linkBase = "",
  theme,
  sectionId,
  id = "work",
  showFooterLinks = true,
  sourcePage = "/",
}) {
  const { theme: siteTheme } = useTheme();
  const resolvedTheme = theme ?? (siteTheme === "light" ? "light" : "dark");
  const resolvedId = sectionId || id || "work";

  const interactive = useSyncExternalStore(noSubscribe, yes, no);
  const [layout, setLayout] = useState("grid");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(0);

  const dialog = useRef(null);
  const imagePane = useRef(null);
  const origin = useRef(null);
  const drag = useRef(null);

  const project = projects[index];
  const screen = project.screens[selected];
  const src = (s) => getOptimizedUrl(`${assetBase}/screens/${s.file}`);

  function choose(i) {
    setSelected(i);
    if (imagePane.current) imagePane.current.scrollTop = 0;
  }

  function switchProject(n) {
    const i = ((n % projects.length) + projects.length) % projects.length;
    const chosen = projects[i].start || 0;
    const focused = dialog.current?.querySelector(".sw-choices button:focus");
    if (focused && Number(focused.dataset.screen) >= projects[i].screens.length) {
      dialog.current
        .querySelectorAll(".sw-choices button")
        [chosen]?.focus({ preventScroll: true });
    }
    setIndex(i);
    choose(chosen);
    if (dialog.current) dialog.current.scrollTop = 0;
  }

  function openPreview(event, i) {
    origin.current = event.currentTarget;
    switchProject(i);
    dialog.current?.showModal();
    dialog.current?.querySelector(".sw-close")?.focus({ preventScroll: true });
  }

  function handleKeys(e) {
    if (e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) return;
    if (e.target === imagePane.current && screen.tall && ["Home", "End"].includes(e.key)) {
      return;
    }
    const actions = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      Home: 0,
      End: projects.length - 1,
    };
    if (Object.prototype.hasOwnProperty.call(actions, e.key)) {
      e.preventDefault();
      switchProject(actions[e.key]);
    }
  }

  function startSwipe(e) {
    if (!e.isPrimary || e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer capture errors
    }
  }

  function endSwipe(e) {
    const from = drag.current;
    if (!from || e.pointerId !== from.id) return;
    const dx = e.clientX - from.x;
    const dy = e.clientY - from.y;
    drag.current = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > 1.4 * Math.abs(dy)) {
      switchProject(index + (dx > 0 ? -1 : 1));
    }
  }

  function dismissOutside(e) {
    if (e.target !== e.currentTarget) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    ) {
      e.currentTarget.close();
    }
  }

  return (
    <div className="ysw-wrap" data-theme={resolvedTheme}>
      <section
        className="ysw"
        id={resolvedId}
        aria-labelledby="ysw-title"
        data-view={layout}
        data-theme={resolvedTheme}
      >
        <svg
          className="ysw-defs"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <symbol id="sw-up" viewBox="0 0 24 24">
              <path d="M5.2 18.8 18.8 5.2m-12.3 0h12.3v12.3" />
            </symbol>
            <symbol id="sw-right" viewBox="0 0 24 24">
              <path d="M3 12h18M13 4l8 8-8 8" />
            </symbol>
            <symbol id="sw-grid" viewBox="0 0 24 24">
              <rect x="3" y="3" width="7" height="7" rx="1.15" />
              <rect x="14" y="3" width="7" height="7" rx="1.15" />
              <rect x="3" y="14" width="7" height="7" rx="1.15" />
              <rect x="14" y="14" width="7" height="7" rx="1.15" />
            </symbol>
            <symbol id="sw-list" viewBox="0 0 24 24">
              <path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5" />
            </symbol>
            <symbol id="sw-plus" viewBox="0 0 24 24">
              <path d="M9.5 4H4v5.5M14.5 4H20v5.5M20 14.5V20h-5.5M9.5 20H4v-5.5" />
            </symbol>
            <symbol id="sw-close" viewBox="0 0 24 24">
              <path d="m5 5 14 14M5 19 19 5" />
            </symbol>
            <symbol id="sw-star" viewBox="0 0 48 48">
              <path d="M24 1v46M4 12.5l40 23m0-23-40 23" strokeWidth="9" strokeLinecap="butt" />
            </symbol>
            <symbol id="sw-bag" viewBox="0 0 24 24">
              <path d="M4 7h16l1 13q.1 1-1 1H4q-1 0-1-1L4 7Z" />
              <path d="M8 10V6a4 4 0 0 1 8 0v4" />
            </symbol>
            <symbol id="sw-user" viewBox="0 0 24 24">
              <circle cx="10" cy="7.5" r="4" />
              <path d="M3 20a7 7 0 0 1 13-3M17 12h5M19.5 9.5v5" />
            </symbol>
          </defs>
        </svg>

        <div className="ysw-inner">
          <div className="sw-header">
            <div className="sw-heading">
              <div className="sw-overline">
                <Icon name="star" />
                Case studies
              </div>
              <h2 id="ysw-title">
                Selected <em>Work</em>
              </h2>
            </div>

            <div className="sw-tools">
              <div
                className="sw-modes"
                role="group"
                aria-label="Project layout"
                hidden={!interactive}
              >
                {["grid", "list"].map((m, i) => (
                  <button
                    key={m}
                    type="button"
                    data-layout={m}
                    title={i ? "List view" : "Grid view"}
                    aria-label={i ? "List view" : "Grid view"}
                    aria-pressed={layout === m}
                    aria-controls="sw-collection"
                    onClick={() => setLayout(m)}
                  >
                    <Icon name={m} />
                  </button>
                ))}
              </div>
              <Link prefetch={false} className="sw-primary sw-archive" href={`${linkBase}/work/`}>
                View all work <Icon name="up" />
              </Link>
            </div>
          </div>

          <div id="sw-collection" className="sw-collection">
            {projects.map((p, i) => (
              <article key={p.id} className="sw-project" data-case={p.id}>
                <Link
                  prefetch={false}
                  className="sw-case"
                  href={`${linkBase}${p.href}`}
                  aria-labelledby={`sw-name-${p.id} sw-action-${p.id}`}
                  aria-describedby={`sw-desc-${p.id}`}
                  onClick={() =>
                    trackEvent("case_study_open", {
                      source_page: sourcePage,
                      project: p.title,
                      destination: `${linkBase}${p.href}`,
                    })
                  }
                >
                  <div className="sw-cover">
                    <div className="sw-art" aria-hidden="true">
                      {p.screens.map((s) => (
                        <div key={s.file} className={s.className}>
                          <img
                            src={src(s)}
                            width={s.width}
                            height={s.height}
                            alt=""
                            draggable={false}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="sw-info">
                    <div className="sw-heading-row">
                      <h3 id={`sw-name-${p.id}`}>{p.title}</h3>
                      <span className={`sw-tag${p.id === "gm" ? " sw-live" : ""}`}>
                        {p.status}
                      </span>
                    </div>
                    <p id={`sw-desc-${p.id}`}>{p.summary}</p>
                  </div>
                  <span className="sw-go">
                    <span className="sw-sr" id={`sw-action-${p.id}`}>
                      View case study
                    </span>
                    <Icon name="up" />
                  </span>
                </Link>
                <button
                  type="button"
                  className="sw-preview"
                  title={`Preview ${p.title}`}
                  aria-label={`Preview ${p.title}`}
                  aria-haspopup="dialog"
                  aria-controls="sw-dialog"
                  hidden={!interactive}
                  onClick={(e) => openPreview(e, i)}
                >
                  <Icon name="plus" />
                </button>
              </article>
            ))}
          </div>

          {showFooterLinks && (
            <div className="sw-foot">
              <Link prefetch={false} href={`${linkBase}/product-designer/`}>
                <Icon name="user" />
                Hiring a product designer? <Icon name="right" />
              </Link>
              <Link prefetch={false} href={`${linkBase}/shopify-developer/`}>
                <Icon name="bag" />
                Need a Shopify B2B store? <Icon name="right" />
              </Link>
            </div>
          )}
        </div>

        <dialog
          ref={dialog}
          id="sw-dialog"
          className="sw-dialog"
          aria-labelledby="sw-title-active"
          onKeyDown={handleKeys}
          onClick={dismissOutside}
          onClose={() => {
            drag.current = null;
            origin.current?.focus({ preventScroll: true });
          }}
        >
          <div className="sw-modal-head">
            <div className="sw-position">
              <span className="sw-current">{two(index + 1)}</span>
              <span>/</span>
              {two(projects.length)}
            </div>
            <div className="sw-modal-actions">
              {[-1, 1].map((d) => (
                <button
                  type="button"
                  key={d}
                  data-change={d}
                  aria-label={d === 1 ? "Next project" : "Previous project"}
                  title={d === 1 ? "Next project" : "Previous project"}
                  onClick={() => switchProject(index + d)}
                >
                  <Icon name="right" />
                </button>
              ))}
              <button
                type="button"
                className="sw-close"
                aria-label="Close preview"
                title="Close preview"
                onClick={() => dialog.current?.close()}
              >
                <Icon name="close" />
              </button>
            </div>
          </div>

          <div className="sw-modal-body">
            <div className="sw-gallery">
              <div
                className="sw-screen"
                ref={imagePane}
                tabIndex={0}
                role="group"
                aria-label={
                  screen.label +
                  (screen.tall ? " screen. Scroll for the full page." : " screen.")
                }
                data-portrait={screen.height > screen.width && !screen.tall}
                data-tall={!!screen.tall}
                onPointerDown={startSwipe}
                onPointerCancel={() => {
                  drag.current = null;
                }}
                onPointerUp={endSwipe}
              >
                <img
                  key={screen.file}
                  className="sw-enter"
                  alt={screen.alt}
                  src={src(screen)}
                  draggable={false}
                  loading="lazy"
                />
              </div>
              <div className="sw-choices" role="group" aria-label="Choose a screen">
                {project.screens.map((s, i) => (
                  <button
                    key={s.file}
                    data-screen={i}
                    type="button"
                    aria-pressed={selected === i}
                    onClick={() => choose(i)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="sw-story sw-enter">
              <p className="sw-kicker">{project.label}</p>
              <h3 id="sw-title-active">{project.title}</h3>
              <p className="sw-brief">{project.brief}</p>
              <h4>My contribution</h4>
              <p className="sw-made">{project.made}</p>
              <Link
                prefetch={false}
                className="sw-primary sw-detail"
                href={`${linkBase}${project.href}`}
                onClick={() =>
                  trackEvent("case_study_open", {
                    source_page: sourcePage,
                    project: project.title,
                    destination: `${linkBase}${project.href}`,
                  })
                }
              >
                View case study <Icon name="up" />
              </Link>
            </div>
          </div>

          <p className="sw-sr sw-announcement" aria-live="polite" aria-atomic="true">
            Project {index + 1} of {projects.length}. {project.title}. {screen.label}.
          </p>
        </dialog>
      </section>
    </div>
  );
}
