'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';
import { getAssetUrl, getOptimizedUrl } from '@/lib/assetUrl';
import { trackEvent } from '@/lib/analytics';

const lines = {
  location: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  degree: 'm1 9 11-5 11 5-11 5L1 9Zm4.5 2.4v5.4q6.5 5.4 13 0v-5.4M23 9v7',
  team: 'M15 20v-1.7a4.8 4.8 0 0 0-4.8-4.8H6.8A4.8 4.8 0 0 0 2 18.3V20M12.2 7.2a3.7 3.7 0 1 1-7.4 0 3.7 3.7 0 0 1 7.4 0ZM16 3.8a3.6 3.6 0 0 1 0 6.9M17.5 13.7a4.8 4.8 0 0 1 4.4 4.8V20',
  layers: 'm2 7 10-5 10 5-10 5L2 7ZM2 12l10 5 10-5M2 17l10 5 10-5',
  qa: 'M12 2Q8 5 3.7 5.4v5C3.7 16.5 8 20 12 22c4-2 8.3-5.5 8.3-11.6v-5Q16 5 12 2ZM8.3 12l2.5 2.5 5-5',
  doc: 'M5 2h9l5 5v15H5ZM14 2v6h5M8.5 12h7m-7 4h5',
  up: 'M5 19 19 5M6 5h13v13',
  compare: 'm8.2 6.5-5.5 5.5 5.5 5.5m7.6-11 5.5 5.5-5.5 5.5',
};

function Icon({ name }) {
  return (
    <svg className="yp-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={lines[name]} />
    </svg>
  );
}

const examples = [
  {
    icon: 'team',
    label: 'Teamwork',
    opening: 'At ',
    name: 'OpenDhi',
    copy: ', I worked with product and engineering on ADT Solution’s payroll redesign. I compared Multiplier and Skuad, then used RICE scoring to prioritise the changes.',
  },
  {
    icon: 'layers',
    label: 'Design systems',
    opening: 'For ',
    name: 'Bhaiyaa',
    copy: ', I defined Figma tokens and component states across four services. I gave engineers Lottie and Rive specs so the animations behaved consistently.',
  },
  {
    icon: 'qa',
    label: 'QA testing',
    opening: 'At ',
    name: 'GM Imports Australia',
    copy: ', I tested the wholesale store on mobile. I checked carton prices, tried invalid form entries and walked through quote requests and credit applications.',
  },
];

function Practice() {
  const [index, pick] = useState(0);
  const id = useId(),
    tabRefs = useRef([]),
    bar = useRef(null);

  useEffect(() => {
    let cancelled = false;
    function position() {
      if (cancelled) return;
      const el = tabRefs.current[index],
        mark = bar.current;
      if (!el || !mark) return;
      mark.style.width = el.offsetWidth + 'px';
      mark.style.transform = 'translateX(' + el.offsetLeft + 'px)';
    }
    position();
    document.fonts?.ready?.then(position);
    const obs = new ResizeObserver(position);
    tabRefs.current.forEach((t) => {
      if (t) obs.observe(t);
    });
    if (bar.current?.parentElement) obs.observe(bar.current.parentElement);
    return () => {
      cancelled = true;
      obs.disconnect();
    };
  }, [index]);

  function key(e) {
    if (e.metaKey || e.altKey || e.ctrlKey) return;
    const n = examples.length;
    const keys = { ArrowLeft: (index + n - 1) % n, ArrowRight: (index + 1) % n, Home: 0, End: n - 1 };
    if (!Object.hasOwn(keys, e.key)) return;
    e.preventDefault();
    const k = keys[e.key];
    pick(k);
    tabRefs.current[k]?.focus();
  }

  return (
    <div className="yp-practice">
      <div className="yp-tabs" role="tablist" aria-label="How I work" onKeyDown={key}>
        {examples.map((item, i) => (
          <button
            type="button"
            id={id + '-tab-' + i}
            key={item.icon}
            role="tab"
            aria-selected={index === i}
            aria-controls={id + '-proof-' + i}
            tabIndex={index === i ? 0 : -1}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            onClick={() => pick(i)}
          >
            <Icon name={item.icon} />
            {item.label}
          </button>
        ))}
        <span className="yp-ink" ref={bar} aria-hidden="true" />
      </div>
      <div className="yp-examples">
        {examples.map((item, i) => (
          <div
            key={item.icon}
            role="tabpanel"
            id={id + '-proof-' + i}
            aria-labelledby={id + '-tab-' + i}
            tabIndex={index === i ? 0 : -1}
            aria-hidden={index !== i}
          >
            <p>
              {item.opening}
              <strong>{item.name}</strong>
              {item.copy}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// A cut edge over two fixed, registered portraits. The small offsets are percentages
// of the printed area and are intentionally quieter around the eyes.
const contour = [
  [7.4, 0],
  [5.8, 3.25],
  [5.88, 3.7],
  [3.2, 8.75],
  [4.6, 8.8],
  [1.55, 16.2],
  [1.82, 16.7],
  [0.8, 20.4],
  [1.75, 20.6],
  [0.4, 24],
  [0.7, 24.4],
  [-0.2, 29.6],
  [0.55, 29.72],
  [0.1, 34],
  [-0.2, 36],
  [-0.05, 40],
  [-0.65, 43.9],
  [0.18, 44],
  [-0.1, 48.1],
  [0.3, 51.5],
  [0.66, 51.7],
  [0.1, 56.8],
  [0.55, 57],
  [-1.25, 62.8],
  [0.56, 62.89],
  [0, 68.7],
  [-0.3, 72],
  [-1.5, 74],
  [-1.2, 75.1],
  [-2.6, 78.6],
  [-0.85, 78.9],
  [-3.9, 85.6],
  [-3.4, 86],
  [-5.2, 92.7],
  [-3.8, 93.1],
  [-6.4, 100],
];

function edge(isPaper) {
  const points = contour.map(([x, y], i) => {
    const offset = x + (isPaper ? [1.02, 0.78, 1.25, 0.65, 0.93, 0.76, 1.1][i % 7] : 0);
    return 'calc(var(--yp-x) + ' + offset.toFixed(2) + '%) ' + y + '%';
  });
  return 'polygon(0% 0%, ' + points.join(', ') + ', 0% 100%)';
}

const cut = edge(false),
  paper = edge(true);
const INITIAL = 49.5;

function Portrait({ assets, frameRef, sliderRef, portraits }) {
  const comicSrc = portraits?.['yp-comic'] || getAssetUrl(assets + '/yash-ink.webp');
  const studioSrc = portraits?.studio || getAssetUrl(assets + '/yash-portrait.jpg');
  const nameSrc = portraits?.['yp-name'] || getOptimizedUrl(assets + '/yash-wordmark.png');

  return (
    <div className="yp-art">
      <svg className="yp-rays" viewBox="0 0 110 106" aria-hidden="true" fill="currentColor">
        <path d="M93 53C85 36 72 12 80 5c6-5 16-4 18 4l2 42q0 8-7 2Z" />
        <path d="M71 67 22 33q-8-8 0-16 7-9 15-2l40 47q4 9-6 5Z" />
        <path d="M55 89Q9 73 6 82q-6 11 5 16l45-3q8-2-1-6Z" />
      </svg>
      <div className="yp-print">
        <div className="yp-scene" ref={frameRef}>
          <img
            className="yp-comic"
            src={comicSrc}
            width="791"
            height="992"
            alt=""
            draggable="false"
          />
          <div className="yp-paper" style={{ clipPath: paper }} aria-hidden="true" />
          <div className="yp-studio" style={{ clipPath: cut }}>
            <img
              src={studioSrc}
              width="1000"
              height="1000"
              alt="Yash Srivastava in a black blazer, with a comic illustration of the same portrait."
              draggable="false"
            />
          </div>
          <div className="yp-shade" aria-hidden="true" />
          <img
            className="yp-name"
            src={nameSrc}
            width="3880"
            height="800"
            alt="Yash Srivastava"
            draggable="false"
          />
          <div className="yp-drag" aria-hidden="true">
            <Icon name="compare" />
          </div>
          <div className="yp-tip" aria-hidden="true">
            <svg viewBox="0 0 77 34">
              <path
                d="M72 29C51 32 19 26 5 6M4 6l4 18M4 6l18 3"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Drag me</span>
          </div>
          <input
            ref={sliderRef}
            type="range"
            aria-label="Reveal the photo or the comic portrait"
            min={0}
            max={100}
            step={0.5}
            defaultValue={INITIAL}
            aria-valuetext="50% photo, 50% comic"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive homepage About panel featuring the draggable split photo/comic portrait and role tabs.
 */
export default function HomeAbout({
  assetBase = '/yash-profile/assets',
  aboutHref = '/about/',
  resumeHref = '/resume/',
  id = 'about',
  theme,
  portraits,
}) {
  const { theme: siteTheme } = useTheme();
  const resolvedTheme = theme ?? (siteTheme === 'light' ? 'light' : 'dark');
  const root = useRef(null);
  const frameRef = useRef(null);
  const sliderRef = useRef(null);
  const touched = useRef(false);

  useEffect(() => {
    const section = root.current,
      pic = frameRef.current,
      range = sliderRef.current;
    if (!section || !pic || !range) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0,
      observer = null;

    function setFraction(p) {
      // Move the torn edge fully out of sight at the stops.
      const extended = p < 10 ? p - 9 * (1 - p / 10) : p > 90 ? p + 9 * (p / 10 - 9) : p;
      pic.style.setProperty('--yp-x', extended + '%');
      pic.style.setProperty('--yp-handle', p + '%');
    }

    function change() {
      touched.current = true;
      cancelAnimationFrame(raf);
      pic.dataset.touched = 'true';
      const p = range.valueAsNumber;
      setFraction(p);
      range.setAttribute('aria-valuetext', Math.round(p) + '% photo, ' + (100 - Math.round(p)) + '% comic');
    }

    function start() {
      observer?.disconnect();
      section.dataset.entrance = 'play';
      if (preference.matches || touched.current) return;
      const time = performance.now();
      const draw = (now) => {
        if (touched.current) return;
        const t = Math.max(0, Math.min(1, (now - time - 240) / 1360));
        // A single sweep with a gentle overshoot, then control belongs to the reader.
        const ease = t * t * (3 - 2 * t);
        const p = INITIAL + (100 - INITIAL) * (1 - ease) - 8.1 * Math.pow(Math.sin(Math.PI * t), 2) * t;
        setFraction(p);
        if (t < 1) raf = requestAnimationFrame(draw);
      };
      setFraction(100);
      raf = requestAnimationFrame(draw);
    }

    function reduce() {
      if (!preference.matches) return;
      observer?.disconnect();
      cancelAnimationFrame(raf);
      section.dataset.entrance = 'rest';
      if (!touched.current) setFraction(INITIAL);
    }

    function jump() {
      if (!touched.current) {
        cancelAnimationFrame(raf);
        setFraction(INITIAL);
      }
    }

    function nudge(e) {
      if (
        !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key) ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey
      )
        return;
      e.preventDefault();
      const sign = e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 1;
      range.valueAsNumber = Math.max(
        0,
        Math.min(100, range.valueAsNumber + sign * (e.shiftKey ? 10 : 2.5)),
      );
      change();
    }

    range.addEventListener('keydown', nudge);
    range.addEventListener('input', change);
    range.addEventListener('focus', jump);
    preference.addEventListener('change', reduce);

    if (!preference.matches && 'IntersectionObserver' in window) {
      section.dataset.entrance = 'waiting';
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) start();
        },
        { threshold: 0.075, rootMargin: '0px 0px 4% 0px' },
      );
      observer.observe(section);
    } else reduce();

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      range.removeEventListener('input', change);
      range.removeEventListener('keydown', nudge);
      range.removeEventListener('focus', jump);
      preference.removeEventListener('change', reduce);
      delete section.dataset.entrance;
    };
  }, []);

  return (
    <section
      className="yp"
      id={id}
      data-theme={resolvedTheme}
      ref={root}
      aria-labelledby={id + '-heading'}
    >
      <div className="yp-bounds">
        <div className="yp-inner">
          <Portrait
            assets={assetBase}
            frameRef={frameRef}
            sliderRef={sliderRef}
            portraits={portraits}
          />
          <div className="yp-head">
            <div className="yp-eyebrow">
              <svg viewBox="0 0 28 28" aria-hidden="true">
                <path
                  d="M14 1v26M2.74 7.5l22.52 13M2.74 20.5l22.52-13"
                  stroke="currentColor"
                  strokeWidth="5.1"
                />
              </svg>
              About me
            </div>
            <h2 id={id + '-heading'}>
              <span>
                <b>From Figma</b>
              </span>{' '}
              <span>
                <em>to production.</em>
              </span>
            </h2>
          </div>
          <div className="yp-body">
            <div className="yp-meta">
              <span>
                <Icon name="location" />
                Bengaluru, India
              </span>
              <i aria-hidden="true" />
              <span>
                <Icon name="degree" />
                M.Des, DIT University
              </span>
            </div>
            <p className="yp-bio">
              I design dashboards and mobile apps. I also build Shopify stores with HTML, CSS and Liquid,
              then test forms, pricing and checkout on desktop and mobile.
            </p>
            <Practice />
            <div className="yp-actions">
              <Link prefetch={false} className="yp-more" href={aboutHref}>
                More about me <Icon name="up" />
              </Link>
              <Link
                prefetch={false}
                className="yp-cv"
                href={resumeHref}
                onClick={() => trackEvent('resume_view', { source_page: '/#about' })}
              >
                <Icon name="doc" />
                View résumé
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
