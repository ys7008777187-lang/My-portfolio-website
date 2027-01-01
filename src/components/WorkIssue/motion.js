import { collections } from './collections'

/** Particles render only over the hero. Keep the large city a static decoded image. */
function cityWeather(scene, signal) {
  const canvas = scene.querySelector('canvas'),
    ctx = canvas.getContext('2d')
  const plane = scene.querySelector('.yw-picture')
  let width = 0,
    height = 0,
    frame = 0,
    previous = 0,
    on = false,
    active = false,
    resize
  let mx = 0,
    my = 0,
    tx = 0,
    ty = 0,
    time = 0
  const random = (min, max) => min + Math.random() * (max - min)
  const motes = Array.from({ length: 65 }, () => ({
    x: random(0.12, 1.03),
    y: Math.random(),
    z: Math.random(),
    angle: random(0, 6.283),
  }))
  const drops = Array.from({ length: 100 }, () => ({
    x: random(0.11, 1.15),
    y: Math.random(),
    z: Math.random(),
  }))
  function measure() {
    width = scene.clientWidth
    height = scene.clientHeight
    const d = Math.min(1.5, window.devicePixelRatio || 1, 1800 / Math.max(width, 1))
    if (!width || !height || !ctx) return
    canvas.width = Math.round(width * d)
    canvas.height = Math.round(height * d)
    ctx.setTransform(d, 0, 0, d, 0, 0)
  }
  function draw(now) {
    if (!active) return
    frame = requestAnimationFrame(draw)
    if (previous && now - previous < 31) return
    const dt = previous ? Math.min(0.055, (now - previous) * 0.001) : 0.033
    previous = now
    time += dt
    if (!width || !height || !ctx) return
    mx += (tx - mx) * 0.11
    my += (ty - my) * 0.11
    if (Math.abs(mx) + Math.abs(my) > 0.015)
      plane.style.transform = 'translate3d(' + mx.toFixed(2) + 'px,' + my.toFixed(2) + 'px,0)'
    else if (plane.style.transform) plane.style.transform = ''
    ctx.clearRect(0, 0, width, height)
    const compact = width < 720
    const n = compact ? 38 : 92
    ctx.lineWidth = 0.85
    for (let i = 0; i < n; i++) {
      const d = drops[i]
      d.y += dt * (0.36 + d.z * 0.47)
      d.x -= dt * (0.034 + d.z * 0.04)
      if (d.y > 1.04) {
        d.y = -0.1
        d.x = random(0.17, 1.17)
      }
      const x = d.x * width + mx * d.z,
        y = d.y * height + my * d.z,
        l = 5 + d.z * 15
      const opacity = Math.min(1, Math.max(0, (d.x - 0.21) * 3)) * (0.055 + d.z * 0.16)
      ctx.strokeStyle = 'rgba(255,237,217,' + opacity + ')'
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x - l * 0.21, y + l)
      ctx.stroke()
    }
    for (let i = 0; i < (compact ? 29 : 60); i++) {
      const p = motes[i],
        a = p.angle + time * (0.45 + p.z)
      p.y -= dt * (0.031 + p.z * 0.046)
      p.x += dt * (0.006 + 0.015 * Math.sin(a))
      if (p.y < 0 || p.x > 1.08) {
        p.y = 1.02
        p.x = random(0.18, 1.04)
      }
      let x = p.x * width + mx * (0.5 + p.z * 2) + Math.cos(a) * 9,
        y = p.y * height + my * (0.5 + p.z * 2),
        r = 0.45 + 1.4 * p.z
      const opacity =
        Math.min(1, Math.max(0, (p.x - 0.19) * 3.5)) *
        Math.max(0, Math.min(1, p.y * 5, (1 - p.y) * 5)) *
        (0.55 + 0.38 * Math.sin(a * 1.9))
      ctx.fillStyle = 'rgba(255,139,24,' + opacity * 0.2 + ')'
      ctx.beginPath()
      ctx.ellipse(x, y, r * 2, r * 2.7, 0.6, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = 'rgba(255,199,80,' + opacity + ')'
      ctx.beginPath()
      ctx.ellipse(x, y, r * 0.64, r * 1.55, 0.45 + 0.3 * Math.sin(a), 0, Math.PI * 2)
      ctx.fill()
    }
  }
  scene.addEventListener(
    'pointermove',
    (e) => {
      if (!active || e.pointerType !== 'mouse') return
      const b = scene.getBoundingClientRect()
      tx = (0.5 - (e.clientX - b.left) / b.width) * 16
      ty = (0.5 - (e.clientY - b.top) / b.height) * 10
    },
    { passive: true, signal },
  )
  scene.addEventListener(
    'pointerleave',
    () => {
      tx = ty = 0
    },
    { signal },
  )
  if (window.ResizeObserver) {
    resize = new ResizeObserver(() => {
      if (active) measure()
    })
    resize.observe(scene)
  } else window.addEventListener('resize', measure, { passive: true, signal })
  function set(value) {
    on = Boolean(value && ctx)
    if (on === active) return
    active = on
    if (active) {
      measure()
      previous = 0
      frame = requestAnimationFrame(draw)
    } else {
      cancelAnimationFrame(frame)
      if (ctx) ctx.clearRect(0, 0, width, height)
      tx = ty = mx = my = 0
      plane.style.transform = ''
    }
  }
  return {
    set,
    dispose() {
      set(false)
      resize?.disconnect()
    },
  }
}

function gallery(root, listen, change, isStill) {
  const dialog = root.querySelector('.yw-gallery'),
    media = dialog.querySelector('.yw-media')
  const base = root.dataset.assets + '/samples/',
    domain = root.dataset.site || ''
  const find = (s) => dialog.querySelector(s)
  let category,
    index = 0,
    opener,
    start = null
  function render() {
    const entry = category.examples[index]
    const still = base + entry.still + '.webp'
    const part = document.createElement(entry.clip ? 'video' : 'img')
    if (entry.clip) {
      part.muted = true
      part.defaultMuted = true
      part.controls = true
      part.playsInline = true
      part.setAttribute('aria-label', entry.alt + ' Silent video excerpt.')
      part.poster = still
      part.preload = 'none'
      part.src = base + entry.still + '.mp4'
    } else {
      part.src = still
      part.alt = entry.alt
    }
    part.addEventListener(
      'error',
      () => {
        if (!media.contains(part)) return
        const fallback = document.createElement('p')
        fallback.textContent = 'This preview could not load. You can still open the full collection.'
        if (entry.clip) {
          const img = document.createElement('img')
          img.src = still
          img.alt = entry.alt
          img.onerror = () => media.replaceChildren(fallback)
          media.replaceChildren(img)
        } else media.replaceChildren(fallback)
      },
      { once: true },
    )
    media.querySelector('video')?.pause()
    media.replaceChildren(part)
    find('#yw-dialog-heading').textContent = category.title + ' · Preview'
    find('.yw-position').textContent = index + 1 + ' / ' + category.examples.length
    find('.yw-medium').textContent = entry.medium + (entry.clip ? ' · Muted clip' : '')
    find('h3').textContent = entry.title
    find('.yw-summary').textContent = entry.note
    const link = find('.yw-read')
    link.href = domain + (entry.path || category.path)
    link.textContent = entry.path
      ? 'View case study'
      : category.id === 'graphics'
        ? 'All artwork'
        : 'All videos'
    if (entry.clip && !isStill() && !navigator.connection?.saveData) part.play().catch(() => {})
  }
  function step(n) {
    index = (index + n + category.examples.length) % category.examples.length
    render()
  }
  function reset() {
    media.querySelector('video')?.pause()
    media.replaceChildren()
    change()
    if (opener?.isConnected) opener.focus({ preventScroll: true })
    opener = null
  }
  if (typeof dialog.showModal === 'function') {
    for (const button of root.querySelectorAll('.yw-preview')) {
      button.hidden = false
      listen(button, 'click', () => {
        opener = button
        category = collections.find((c) => c.id === button.closest('.yw-slot').dataset.kind)
        dialog.dataset.kind = category.id
        index = 0
        dialog.showModal()
        change()
        render()
        find('.yw-close').focus({ preventScroll: true })
      })
    }
  }
  listen(find('.yw-close'), 'click', () => dialog.close())
  listen(dialog, 'click', (e) => {
    if (e.target === dialog) dialog.close()
  })
  listen(dialog, 'close', () => {
    if (!dialog.open) reset()
  })
  listen(dialog, 'keydown', (e) => {
    if (e.target.tagName === 'VIDEO' || e.metaKey || e.altKey || e.ctrlKey) return
    if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault()
      step(e.key === 'ArrowLeft' ? -1 : 1)
    }
  })
  dialog
    .querySelectorAll('[data-step]')
    .forEach((b) => listen(b, 'click', () => step(Number(b.dataset.step))))
  listen(
    media,
    'touchstart',
    (e) => {
      start = e.touches.length === 1 && e.target.tagName !== 'VIDEO' ? e.touches[0] : null
    },
    { passive: true },
  )
  listen(
    media,
    'touchend',
    (e) => {
      if (!start) return
      const dx = e.changedTouches[0].clientX - start.clientX,
        dy = e.changedTouches[0].clientY - start.clientY
      if (Math.abs(dx) > 48 && Math.abs(dy) < Math.abs(dx) * 0.6) step(dx > 0 ? -1 : 1)
      start = null
    },
    { passive: true },
  )
  listen(media, 'touchcancel', () => {
    start = null
  })
  return () => {
    if (dialog.open) dialog.close()
    reset()
  }
}

const LAUNCH_META = {
  uiux: { code: '01 // UI · UX SYSTEMS', sub: 'Opening case studies' },
  graphics: { code: '02 // COMICS & BRAND ART', sub: 'Opening artwork gallery' },
  video: { code: '03 // MOTION & REELS', sub: 'Rolling 24fps reel' },
}

export function activateIssue(root, options = {}) {
  const controller = new AbortController()
  const listen = (node, event, fn, evOptions = {}) =>
    node?.addEventListener(event, fn, { ...evOptions, signal: controller.signal })
  const hero = root.querySelector('.yw-scene')
  const launch = root.querySelector('.yw-launch')
  const artwork = cityWeather(hero, controller.signal)
  const preference = matchMedia('(prefers-reduced-motion: reduce)')
  const dialog = root.querySelector('dialog')
  const prefetched = new Set()
  let paused = preference.matches,
    visible = true,
    navLock = false,
    launchTimer = 0,
    safetyTimer = 0
  function resetLaunch() {
    clearTimeout(launchTimer)
    clearTimeout(safetyTimer)
    launchTimer = 0
    safetyTimer = 0
    navLock = false
    root.classList.remove('yw-launching-view')
    if (launch) {
      launch.classList.remove('yw-launch-active')
      launch.removeAttribute('data-kind')
    }
    root.querySelectorAll('.yw-slot.yw-launching').forEach((el) => el.classList.remove('yw-launching'))
  }
  function update() {
    const run = !paused && visible && !document.hidden && !dialog.open
    if (paused) root.classList.add('yw-seen')
    root.classList.toggle('yw-still', paused)
    root.classList.toggle('yw-sleep', !run)
    root.classList.toggle('yw-live', !paused)
    artwork.set(run)
  }
  const cleanGallery = gallery(root, listen, update, () => paused)
  listen(preference, 'change', (e) => {
    paused = e.matches
    if (paused) dialog.querySelector('video')?.pause()
    update()
  })
  const prefetchLink = (href) => {
    if (!href || !href.startsWith('/') || root.dataset.site || prefetched.has(href)) return
    prefetched.add(href)
    options.onPrefetch?.(href)
  }
  const navigateWithMotion = (href, kind, slot) => {
    if (navLock) return
    navLock = true
    if (dialog.open) {
      dialog.querySelector('video')?.pause()
      dialog.close()
    }
    const meta = LAUNCH_META[kind] || LAUNCH_META.uiux
    const item = collections.find((c) => c.id === kind)
    if (slot) slot.classList.add('yw-launching')
    if (launch && !paused) {
      launch.dataset.kind = kind
      const code = launch.querySelector('.yw-launch-code')
      const title = launch.querySelector('.yw-launch-title')
      const sub = launch.querySelector('.yw-launch-sub')
      if (code) code.textContent = meta.code
      if (title) title.textContent = item?.title || 'Selected Work'
      if (sub) sub.textContent = meta.sub
      launch.classList.remove('yw-launch-active')
      void launch.offsetWidth
      launch.classList.add('yw-launch-active')
      root.classList.add('yw-launching-view')
    }
    const delay = paused ? 0 : 290
    launchTimer = setTimeout(() => {
      if (options.onNavigate) options.onNavigate(href)
      else window.location.assign(href)
    }, delay)
    safetyTimer = setTimeout(resetLaunch, delay + 900)
  }
  root.querySelectorAll('.yw-category, .yw-read').forEach((link) => {
    listen(
      link,
      'pointerenter',
      () => prefetchLink(link.getAttribute('href')),
      { passive: true },
    )
    listen(
      link,
      'focusin',
      () => prefetchLink(link.getAttribute('href')),
      { passive: true },
    )
    listen(link, 'click', (e) => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.defaultPrevented) return
      const href = link.getAttribute('href')
      if (!href || !href.startsWith('/') || root.dataset.site) return
      e.preventDefault()
      const slot = link.closest('.yw-slot')
      const kind = slot?.dataset.kind || dialog.dataset.kind || 'uiux'
      navigateWithMotion(href, kind, slot)
    })
  })
  const slots = Array.from(root.querySelectorAll('.yw-slot'))
  const observer = window.IntersectionObserver
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.target === hero) {
              visible = entry.isIntersecting
              update()
            } else if (entry.isIntersecting) {
              entry.target.classList.add('yw-in')
              observer.unobserve(entry.target)
            }
          })
        },
        { threshold: 0 },
      )
    : null
  observer?.observe(hero)
  slots.forEach((slot) => {
    observer?.observe(slot)
    const card = slot.querySelector('.yw-card')
    const reset = () => {
      for (const name of ['--rx', '--ry', '--sx', '--sy']) card.style.removeProperty(name)
    }
    listen(
      slot,
      'pointermove',
      (e) => {
        if (paused || dialog.open || e.pointerType !== 'mouse') return
        const r = slot.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width - 0.5,
          y = (e.clientY - r.top) / r.height - 0.5
        card.style.setProperty('--rx', (-y * 4.5).toFixed(2) + 'deg')
        card.style.setProperty('--ry', (x * 5).toFixed(2) + 'deg')
        card.style.setProperty('--sx', (-x * 14).toFixed(1) + 'px')
        card.style.setProperty('--sy', (-y * 10).toFixed(1) + 'px')
      },
      { passive: true },
    )
    listen(slot, 'pointerleave', reset)
  })
  listen(root.querySelector('.yw-jump'), 'click', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.defaultPrevented) return
    e.preventDefault()
    const target = root.querySelector('#yw-collections')
    target.focus({ preventScroll: true })
    target.scrollIntoView({ behavior: paused ? 'instant' : 'smooth', block: 'start' })
  })
  listen(document, 'visibilitychange', () => {
    if (document.hidden) dialog.querySelector('video')?.pause()
    update()
  })
  listen(window, 'pagehide', () => {
    artwork.set(false)
    dialog.querySelector('video')?.pause()
    resetLaunch()
  })
  listen(window, 'pageshow', () => {
    resetLaunch()
    update()
  })
  update()
  root.classList.add('yw-ready')
  return () => {
    resetLaunch()
    controller.abort()
    observer?.disconnect()
    cleanGallery()
    artwork.dispose()
    root.classList.remove('yw-ready', 'yw-live', 'yw-still', 'yw-sleep', 'yw-seen', 'yw-launching-view')
  }
}
