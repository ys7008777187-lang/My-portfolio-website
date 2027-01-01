'use client'
import React, { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { collections } from './collections'
import { activateIssue } from './motion'
import './issue.css'

const paths = {
  layers: (
    <>
      <path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5" />
    </>
  ),
  palette: (
    <>
      <path d="M12 2a10 10 0 0 0 0 20c2 0 3.4-1.6 2.2-3.7-1.3-2.3.1-4.3 2.8-4.3h1a4 4 0 0 0 4-4c0-4.2-4.8-8-10-8Z" />
      <g fill="currentColor" stroke="none">
        <circle cx="7.1" cy="9.2" r="1.45" />
        <circle cx="12" cy="6.6" r="1.45" />
        <circle cx="16.9" cy="9.2" r="1.45" />
        <circle cx="7.2" cy="14.5" r="1.45" />
      </g>
    </>
  ),
  film: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="1.5" />
      <path d="M7 3v18M17 3v18M3 12h18M3 7.5h4M17 7.5h4M3 16.5h4M17 16.5h4" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12c2-4 5-7 10-7s8 3 10 7c-2 4-5 7-10 7S4 16 2 12Z" />
      <circle cx="12" cy="12" r="3.1" />
    </>
  ),
  close: <path d="M5 5l14 14M5 19 19 5" />,
  menu: <path d="M3 7h18M3 12h18M3 17h18" />,
  folder: (
    <path d="M2 19V5c0-.6.4-1 1-1h6l2 3h10c.6 0 1 .4 1 1v11c0 .6-.4 1-1 1H3c-.6 0-1-.4-1-1ZM2 10h20" />
  ),
  mouse: (
    <>
      <rect x="5" y="1.5" width="14" height="21" rx="7" />
      <path strokeWidth="2.5" className="yw-wheel" d="M12 6v3" />
    </>
  ),
}
export function Icon({ name, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.85"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

function Gallery() {
  return (
    <dialog className="yw-gallery" aria-labelledby="yw-dialog-heading">
      <div className="yw-frame">
        <div className="yw-dialog-bar">
          <h2 id="yw-dialog-heading"></h2>
          <button type="button" className="yw-close" aria-label="Close preview">
            <Icon name="close" size={24} />
          </button>
        </div>
        <div className="yw-media"></div>
        <div className="yw-caption" aria-live="polite" aria-atomic="true">
          <p className="yw-medium"></p>
          <h3></h3>
          <p className="yw-summary"></p>
        </div>
        <div className="yw-tools">
          <div className="yw-pager">
            <button type="button" data-step="-1" aria-label="Previous sample">
              Prev
            </button>
            <span className="yw-position"></span>
            <button type="button" data-step="1" aria-label="Next sample">
              Next
            </button>
          </div>
          <a className="yw-read"></a>
        </div>
      </div>
    </dialog>
  )
}

function Cover({ section: s, assetBase, siteBase, count }) {
  return (
    <article className="yw-slot" data-kind={s.id}>
      <div className="yw-card">
        <div className="yw-art" aria-hidden="true">
          <img
            loading="lazy"
            decoding="async"
            width="840"
            height="469"
            src={assetBase + '/art-' + s.id + '.webp'}
            alt=""
          />
          <div className="yw-cut"></div>
          <span className="yw-number">{s.number}</span>
          <span className="yw-badge">
            <Icon name={s.icon} size={19} />
            {count}
          </span>
        </div>
        <div className="yw-details">
          <p className="yw-subtitle">{s.subtitle}</p>
          <h2>
            <a
              className="yw-category"
              aria-label={'Explore ' + s.title + ', ' + count + ' projects'}
              href={siteBase + s.path}
            >
              {s.title}
            </a>
          </h2>
          <p className="yw-description">{s.description}</p>
          <div className="yw-actions">
            <span className="yw-explore" aria-hidden="true">
              <Icon name="folder" size={19} />
              Explore<span className="yw-action-count"> all {count}</span>
            </span>
            <button
              className="yw-preview"
              type="button"
              hidden
              aria-haspopup="dialog"
              aria-label={'Preview ' + s.title}
            >
              <Icon name="eye" size={18} />
              Preview
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

// A page section only. Keep the parent layout's header, footer and contact block.
export default function WorkIssue({ assetBase = '/work-motion', siteBase = '', counts = {} }) {
  const root = useRef(null)
  const router = useRouter()
  const routerRef = useRef(router)
  useEffect(() => {
    routerRef.current = router
  }, [router])
  useEffect(
    () =>
      activateIssue(root.current, {
        onNavigate: (href) => routerRef.current.push(href),
        onPrefetch: (href) => routerRef.current.prefetch?.(href),
      }),
    [assetBase, siteBase],
  )
  return (
    <section
      ref={root}
      className="ys02"
      aria-labelledby="yw-title"
      data-assets={assetBase}
      data-site={siteBase}
    >
      <div className="yw-scene">
        <div className="yw-picture" aria-hidden="true">
          <div className="yw-plane">
            <picture>
              <source media="(max-width: 660px)" srcSet={assetBase + '/city-small.jpg'} />
              <img alt="" width="1920" height="1088" fetchPriority="high" src={assetBase + '/city.jpg'} />
            </picture>
            <div className="yw-sun"></div>
            <div className="yw-steam yw-steam-l"></div>
            <div className="yw-steam yw-steam-r"></div>
          </div>
        </div>
        <canvas className="yw-weather" aria-hidden="true" />
        <div className="yw-benday" aria-hidden="true"></div>
        <div className="yw-width yw-hero">
          <div className="yw-copy">
            <div className="yw-stamp">
              <div className="yw-issue">
                Issue <strong>#02</strong>
              </div>
              <span lang="ja">私の作品</span>
            </div>
            <h1 id="yw-title" aria-label="My Works">
              <span aria-hidden="true">My</span> <span aria-hidden="true">Works</span>
            </h1>
            <p>From storefronts to comic books, explore my work in product design, graphics and motion.</p>
            <a className="yw-jump" href="#yw-collections">
              <Icon name="mouse" size={26} />
              <span>Scroll to explore</span>
            </a>
          </div>
          <div className="yw-balloon" aria-hidden="true">
            <span>Welcome to the</span>
            <strong>Creative universe!</strong>
          </div>
        </div>
      </div>
      <div className="yw-archive">
        <div
          id="yw-collections"
          role="region"
          aria-label="Work collections"
          tabIndex="-1"
          className="yw-width yw-grid"
        >
          {collections.map((s) => (
            <Cover
              section={s}
              key={s.id}
              count={counts[s.id] ?? s.count}
              assetBase={assetBase}
              siteBase={siteBase}
            />
          ))}
        </div>
      </div>
      <Gallery />
      <div className="yw-launch" aria-hidden="true">
        <div className="yw-launch-bg"></div>
        <div className="yw-launch-fx"></div>
        <div className="yw-launch-card">
          <span className="yw-launch-code"></span>
          <strong className="yw-launch-title"></strong>
          <span className="yw-launch-sub"></span>
        </div>
      </div>
    </section>
  )
}
