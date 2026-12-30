"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useId, useRef, useState } from "react";
import educationData from "@/data/education.json";
import { useTheme } from "@/context/ThemeContext";
import { getAssetUrl } from "@/lib/assetUrl";

const CAMPUS_META = {
  dit: {
    site: "dit",
    poster: "/education-3d/posters/DIT-University.webp",
    model: "/education-3d/models/DIT-University.glb",
    modelFilename: "DIT-University.glb",
    alt: "Miniature of DIT University with its tall central tower and outdoor staircases",
    startTime: { datetime: "2022-09", label: "Sept 2022" },
    endTime: { datetime: "2024-05", label: "May 2024" },
  },
  su: {
    site: "su",
    poster: "/education-3d/posters/Sambalpur-University.webp",
    model: "/education-3d/models/Sambalpur-University.glb",
    modelFilename: "Sambalpur-University.glb",
    alt: "Miniature of Sambalpur University with brick towers and its arched gate",
    startTime: { datetime: "2018-07", label: "Jul 2018" },
    endTime: { datetime: "2021-04", label: "Apr 2021" },
  },
};

const CAMERA_VIEWS = {
  dit: { height: 4.33, position: [-14, 17, 27], extent: 17.6 },
  su: { height: 3.51, position: [-13, 16, 29], extent: 16.6 },
};

const CAMPUSES = educationData.map((item) => {
  const key = item.institution.includes("DIT") ? "dit" : "su";
  return {
    ...item,
    ...CAMPUS_META[key],
  };
});

function disposeObjectResources(object) {
  if (!object) return;
  object.traverse((node) => {
    if (node.geometry) node.geometry.dispose();
    if (node.material) {
      const materials = Array.isArray(node.material) ? node.material : [node.material];
      for (const mat of materials) {
        if (!mat) continue;
        for (const prop of Object.values(mat)) {
          if (prop && typeof prop === "object" && typeof prop.dispose === "function") {
            prop.dispose();
          }
        }
        mat.dispose();
      }
    }
  });
}

/**
 * Academic Background section with campus miniatures and on-demand Three.js 3D modal viewer.
 */
export default function Education() {
  const { theme } = useTheme();
  const baseId = useId();
  const headingId = `${baseId}-academic-title`;
  const courseTitleId = `${baseId}-course-title`;
  const campusTitleId = `${baseId}-campus-title`;
  const instructionsId = `${baseId}-instructions`;

  const courseworkDialogRef = useRef(null);
  const viewerDialogRef = useRef(null);
  const viewportRef = useRef(null);
  const openerRef = useRef(null);

  const engineRef = useRef({
    three: null,
    GLTFLoader: null,
    OrbitControls: null,
    renderer: null,
    camera: null,
    scene: null,
    controls: null,
    sun: null,
    asset: null,
    currentSite: null,
    active: false,
    token: 0,
    lastTime: 0,
    requestId: 0,
    prefersMotion: true,
    resizeObserver: null,
    onVisibilityChange: null,
    models: new Map(),
  });

  const [courseDialogOpen, setCourseDialogOpen] = useState(false);
  const [viewerState, setViewerState] = useState({
    open: false,
    site: "dit",
    kicker: CAMPUSES[0]?.degree || "Masters in Design",
    title: CAMPUSES[0]?.institution || "DIT University",
    posterSrc: getAssetUrl(CAMPUSES[0]?.poster || "/education-3d/posters/DIT-University.webp"),
    posterAlt: CAMPUSES[0]?.alt || "Campus 3D poster",
    modelSrc: getAssetUrl(CAMPUSES[0]?.model || "/education-3d/models/DIT-University.glb"),
    downloadName: CAMPUSES[0]?.modelFilename || "DIT-University.glb",
    loading: false,
    ready: false,
    unavailable: false,
    spinning: false,
  });

  const restoreFocusToOpener = useCallback(() => {
    const opener = openerRef.current;
    openerRef.current = null;
    if (opener && typeof opener.focus === "function" && opener.isConnected) {
      requestAnimationFrame(() => opener.focus());
    }
  }, []);

  const requestFrame = useCallback(() => {
    const eng = engineRef.current;
    if (!eng.active || eng.requestId || document.hidden) return;
    eng.requestId = requestAnimationFrame((t) => {
      eng.requestId = 0;
      if (!eng.active || !eng.controls || !eng.renderer || !eng.scene || !eng.camera) return;
      const dt = Math.min((t - eng.lastTime) / 1000, 0.05);
      eng.lastTime = t;
      const moving = eng.controls.update(dt);
      eng.renderer.render(eng.scene, eng.camera);
      if (moving || eng.controls.autoRotate) requestFrame();
    });
  }, []);

  const setSpin = useCallback(
    (enabled) => {
      const eng = engineRef.current;
      if (eng.controls) eng.controls.autoRotate = enabled;
      setViewerState((prev) => (prev.spinning === enabled ? prev : { ...prev, spinning: enabled }));
      if (enabled) requestFrame();
    },
    [requestFrame],
  );

  const frameViewport = useCallback(() => {
    const eng = engineRef.current;
    const dialog = viewerDialogRef.current;
    const viewport = viewportRef.current;
    if (!eng.renderer || !eng.currentSite || !dialog?.open || !viewport || !eng.camera) return;
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    if (w < 1 || h < 1) return;
    const aspect = w / h;
    const half = Math.max(CAMERA_VIEWS[eng.currentSite].extent, 18.64 / aspect) / 2;
    eng.camera.top = half;
    eng.camera.bottom = -half;
    eng.camera.left = -half * aspect;
    eng.camera.right = -eng.camera.left;
    eng.camera.updateProjectionMatrix();
    eng.renderer.setSize(w, h, false);
    requestFrame();
  }, [requestFrame]);

  const resetCamera = useCallback(() => {
    const eng = engineRef.current;
    if (!eng.controls || !eng.currentSite || !eng.camera) return;
    setSpin(false);
    eng.controls.enableDamping = false;
    eng.controls.update(0);
    eng.controls.enableDamping = eng.prefersMotion;
    const view = CAMERA_VIEWS[eng.currentSite];
    eng.controls.target.set(0, view.height, 0);
    eng.camera.position.fromArray(view.position).add(eng.controls.target);
    eng.camera.zoom = 1;
    eng.camera.lookAt(eng.controls.target);
    frameViewport();
    eng.controls.update(0);
    requestFrame();
  }, [frameViewport, requestFrame, setSpin]);

  const zoomCamera = useCallback(
    (mult) => {
      const eng = engineRef.current;
      const T = eng.three;
      if (!eng.active || !T || !eng.camera || !eng.controls) return;
      eng.camera.zoom = T.MathUtils.clamp(
        eng.camera.zoom * mult,
        eng.controls.minZoom,
        eng.controls.maxZoom,
      );
      eng.camera.updateProjectionMatrix();
      requestFrame();
    },
    [requestFrame],
  );

  const keyTurnCamera = useCallback(
    (horizontal, vertical) => {
      const eng = engineRef.current;
      const T = eng.three;
      if (!eng.active || !T || !eng.camera || !eng.controls) return;
      setSpin(false);
      const angle = new T.Spherical().setFromVector3(
        eng.camera.position.clone().sub(eng.controls.target),
      );
      angle.theta += horizontal;
      angle.phi = T.MathUtils.clamp(
        angle.phi + vertical,
        eng.controls.minPolarAngle,
        eng.controls.maxPolarAngle,
      );
      eng.camera.position.setFromSpherical(angle).add(eng.controls.target);
      eng.camera.lookAt(eng.controls.target);
      requestFrame();
    },
    [requestFrame, setSpin],
  );

  const activateFallback = useCallback(() => {
    const eng = engineRef.current;
    eng.active = false;
    if (eng.renderer) eng.renderer.domElement.hidden = true;
    setSpin(false);
    setViewerState((prev) => ({
      ...prev,
      loading: false,
      ready: false,
      unavailable: true,
      spinning: false,
    }));
  }, [setSpin]);

  const ensureThreeEngine = useCallback(async () => {
    const eng = engineRef.current;
    const viewport = viewportRef.current;
    if (!viewport) throw new Error("Missing 3D viewport");

    if (!eng.three) {
      const [threeMod, gltfMod, orbitMod] = await Promise.all([
        import("three"),
        import("three/addons/loaders/GLTFLoader.js"),
        import("three/addons/controls/OrbitControls.js"),
      ]);
      eng.three = threeMod;
      eng.GLTFLoader = gltfMod.GLTFLoader;
      eng.OrbitControls = orbitMod.OrbitControls;
    }

    if (eng.renderer) return eng;

    const T = eng.three;
    eng.prefersMotion = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new T.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    eng.renderer = renderer;
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate = false;

    const canvas = renderer.domElement;
    canvas.setAttribute("role", "img");
    canvas.tabIndex = 0;
    canvas.hidden = true;

    canvas.addEventListener("webglcontextlost", (evt) => {
      evt.preventDefault();
      if (viewerDialogRef.current?.open) activateFallback();
    });
    canvas.addEventListener("webglcontextrestored", () => {
      if (eng.scene && eng.renderer) eng.renderer.resetState();
    });

    viewport.prepend(canvas);

    const camera = new T.OrthographicCamera(-10, 10, 10, -10, 0.1, 100);
    camera.position.set(-14, 21, 27);
    eng.camera = camera;

    const scene = new T.Scene();
    eng.scene = scene;
    scene.add(new T.HemisphereLight(0xfff7ea, 0xbac9e6, 1.65));

    const sun = new T.DirectionalLight(0xfff2e0, 2.15);
    sun.position.set(-10, 20, 12);
    sun.target.position.set(0, 3, 0);
    scene.add(sun, sun.target);
    sun.castShadow = true;
    Object.assign(sun.shadow.camera, {
      top: 13,
      left: -13,
      right: 13,
      bottom: -13,
      near: 0.5,
      far: 55,
    });
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.normalBias = 0.016;
    sun.shadow.bias = -0.00017;
    eng.sun = sun;

    const fill = new T.DirectionalLight(0xdbeaff, 0.83);
    fill.position.set(9, 7, 6);
    scene.add(fill);

    const rim = new T.DirectionalLight(0xffdfaa, 1.33);
    rim.position.set(6, 11, -11);
    scene.add(rim);

    const controls = new eng.OrbitControls(camera, canvas);
    Object.assign(controls, {
      enablePan: false,
      enableDamping: eng.prefersMotion,
      dampingFactor: 0.115,
      rotateSpeed: 0.67,
      minPolarAngle: 0.17,
      maxPolarAngle: 1.57,
      minZoom: 0.65,
      maxZoom: 3.8,
      autoRotateSpeed: 2.45,
    });
    controls.addEventListener("change", requestFrame);
    controls.addEventListener("start", () => {
      setSpin(false);
      requestFrame();
    });
    eng.controls = controls;

    canvas.addEventListener("keydown", (e) => {
      if (e.metaKey || e.altKey || e.ctrlKey) return;
      const handlers = {
        ArrowLeft: () => keyTurnCamera(-0.16, 0),
        ArrowRight: () => keyTurnCamera(0.16, 0),
        ArrowUp: () => keyTurnCamera(0, -0.12),
        ArrowDown: () => keyTurnCamera(0, 0.12),
        "+": () => zoomCamera(1.2),
        "=": () => zoomCamera(1.2),
        "-": () => zoomCamera(1 / 1.2),
        0: resetCamera,
        " ": () => setSpin(!eng.controls?.autoRotate),
      };
      const fn = handlers[e.key];
      if (fn) {
        e.preventDefault();
        fn();
      }
    });

    eng.resizeObserver = new ResizeObserver(frameViewport);
    eng.resizeObserver.observe(viewport);

    eng.onVisibilityChange = () => requestFrame();
    document.addEventListener("visibilitychange", eng.onVisibilityChange);

    return eng;
  }, [activateFallback, frameViewport, keyTurnCamera, requestFrame, resetCamera, setSpin, zoomCamera]);

  const handleViewerClosed = useCallback(() => {
    const eng = engineRef.current;
    eng.token += 1;
    eng.active = false;
    setSpin(false);
    if (eng.requestId) {
      cancelAnimationFrame(eng.requestId);
      eng.requestId = 0;
    }
    if (eng.renderer) eng.renderer.domElement.hidden = true;
    setViewerState((prev) => ({
      ...prev,
      open: false,
      loading: false,
      ready: false,
      spinning: false,
    }));
    restoreFocusToOpener();
  }, [restoreFocusToOpener, setSpin]);

  const openCampusViewer = useCallback(
    async (campus, triggerEl) => {
      const dialog = viewerDialogRef.current;
      if (!dialog || dialog.open) return;

      openerRef.current = triggerEl || document.activeElement;
      const eng = engineRef.current;
      const run = ++eng.token;
      eng.currentSite = campus.site;
      eng.active = false;

      if (eng.renderer) eng.renderer.domElement.hidden = true;

      const posterUrl = getAssetUrl(campus.poster);
      const modelUrl = getAssetUrl(campus.model);

      setViewerState({
        open: true,
        site: campus.site,
        kicker: campus.degree,
        title: campus.institution,
        posterSrc: posterUrl,
        posterAlt: campus.alt,
        modelSrc: modelUrl,
        downloadName: campus.modelFilename,
        loading: true,
        ready: false,
        unavailable: false,
        spinning: false,
      });

      dialog.showModal();

      try {
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        if (!dialog.open || run !== eng.token) return;

        await ensureThreeEngine();
        if (!dialog.open || run !== eng.token) return;

        if (!eng.models.has(campus.site)) {
          eng.models.set(campus.site, { url: modelUrl });
        }
        const entry = eng.models.get(campus.site);
        if (!entry.loading) {
          entry.loading = new eng.GLTFLoader()
            .loadAsync(entry.url)
            .then((gltf) => {
              gltf.scene.traverse((obj) => {
                if (obj.isMesh) {
                  obj.castShadow = true;
                  obj.receiveShadow = true;
                }
              });
              return gltf.scene;
            })
            .catch((err) => {
              delete entry.loading;
              throw err;
            });
        }

        const loadedScene = await entry.loading;
        if (!dialog.open || run !== eng.token) return;

        if (eng.asset && eng.scene) {
          eng.scene.remove(eng.asset);
        }
        eng.asset = loadedScene;
        eng.scene.add(loadedScene);
        eng.renderer.shadowMap.needsUpdate = true;
        eng.active = true;
        resetCamera();

        const canvas = eng.renderer.domElement;
        canvas.setAttribute(
          "aria-label",
          `${campus.institution} 3D model. Arrow keys rotate, plus and minus zoom, 0 resets.`,
        );
        canvas.hidden = false;
        canvas.focus({ preventScroll: true });
        eng.renderer.render(eng.scene, eng.camera);

        setViewerState((prev) => ({
          ...prev,
          loading: false,
          ready: true,
          unavailable: false,
        }));
      } catch (error) {
        if (dialog.open && run === eng.token) {
          console.warn("3D preview unavailable", error);
          activateFallback();
        }
      }
    },
    [activateFallback, ensureThreeEngine, resetCamera],
  );

  const openCoursework = useCallback((triggerEl) => {
    const dialog = courseworkDialogRef.current;
    if (!dialog || dialog.open) return;
    openerRef.current = triggerEl || document.activeElement;
    setCourseDialogOpen(true);
    dialog.showModal();
  }, []);

  const closeCoursework = useCallback(() => {
    const dialog = courseworkDialogRef.current;
    if (dialog?.open) dialog.close();
  }, []);

  const handleCourseworkClosed = useCallback(() => {
    setCourseDialogOpen(false);
    restoreFocusToOpener();
  }, [restoreFocusToOpener]);

  const handleDialogBackdropClick = useCallback((e) => {
    const modal = e.currentTarget;
    if (e.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    ) {
      modal.close();
    }
  }, []);

  useEffect(() => {
    const eng = engineRef.current;
    return () => {
      eng.token += 1;
      eng.active = false;
      if (eng.requestId) cancelAnimationFrame(eng.requestId);
      if (eng.resizeObserver) eng.resizeObserver.disconnect();
      if (eng.onVisibilityChange) {
        document.removeEventListener("visibilitychange", eng.onVisibilityChange);
      }
      for (const entry of eng.models.values()) {
        if (entry.loading) {
          entry.loading.then((sceneObj) => disposeObjectResources(sceneObj)).catch(() => {});
        }
      }
      eng.models.clear();
      if (eng.controls) eng.controls.dispose();
      if (eng.renderer) {
        eng.renderer.dispose();
        eng.renderer.domElement?.remove();
      }
    };
  }, []);

  const ditCampus = CAMPUSES.find((c) => c.site === "dit") || CAMPUSES[0];

  return (
    <section
      className="academia"
      data-theme={theme === "light" ? "light" : "dark"}
      aria-labelledby={headingId}
    >
      <svg className="a-icons" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <symbol id="a-degree" viewBox="0 0 24 24">
          <path d="m2 8 10-5 10 5-10 5zM6 10v6q6 5 12 0v-6M22 8v8" />
        </symbol>
        <symbol id="a-map" viewBox="0 0 24 24">
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.8" />
        </symbol>
        <symbol id="a-date" viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M7 3v4m10-4v4M3 11h18" />
        </symbol>
        <symbol id="a-3d" viewBox="0 0 24 24">
          <path d="M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10" />
        </symbol>
        <symbol id="a-book" viewBox="0 0 24 24">
          <path d="M12 6q-4-3-10-2v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15" />
        </symbol>
        <symbol id="a-close" viewBox="0 0 24 24">
          <path d="m6 6 12 12m0-12L6 18" />
        </symbol>
        <symbol id="a-reset" viewBox="0 0 24 24">
          <path d="M4 12a8.2 8.2 0 1 0 2.4-5.8L4 9m0-6v6h6" />
        </symbol>
        <symbol id="a-play" viewBox="0 0 24 24">
          <path d="M6 4v16l13-8z" fill="currentColor" />
        </symbol>
        <symbol id="a-pause" viewBox="0 0 24 24">
          <path d="M8 5v14m8-14v14" strokeWidth="4" />
        </symbol>
        <symbol id="a-in" viewBox="0 0 24 24">
          <path d="M4 12h16M12 4v16" />
        </symbol>
        <symbol id="a-out" viewBox="0 0 24 24">
          <path d="M4 12h16" />
        </symbol>
        <symbol id="a-save" viewBox="0 0 24 24">
          <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
        </symbol>
        <symbol id="a-arrow" viewBox="0 0 24 24">
          <path d="M6 18 18 6h-9m9 0v9" />
        </symbol>
      </svg>

      <div className="a-inset">
        <div className="a-mast">
          <p>
            <svg aria-hidden="true">
              <use href="#a-degree" />
            </svg>
            Education
          </p>
          <h2 id={headingId}>
            Academic <em>Background</em>
          </h2>
        </div>

        <div className="a-pair">
          {CAMPUSES.map((campus) => (
            <article
              key={campus.id}
              className="a-card"
              data-site={campus.site}
              data-model={getAssetUrl(campus.model)}
            >
              <button
                className="a-view"
                type="button"
                aria-label={`Explore ${campus.institution} in 3D`}
                aria-haspopup="dialog"
                onClick={(e) => openCampusViewer(campus, e.currentTarget)}
              >
                <img
                  src={getAssetUrl(campus.poster)}
                  width={1088}
                  height={1020}
                  alt={campus.alt}
                />
                <span className="a-label">
                  <svg aria-hidden="true">
                    <use href="#a-3d" />
                  </svg>
                  View 3D
                </span>
              </button>

              <div className="a-copy">
                <h3>{campus.institution}</h3>
                <div className="a-degree">
                  <h4>{campus.degree}</h4>
                  {Array.isArray(campus.coursework) && campus.coursework.length > 0 && (
                    <button
                      className="a-courses"
                      aria-haspopup="dialog"
                      aria-expanded={courseDialogOpen}
                      type="button"
                      onClick={(e) => openCoursework(e.currentTarget)}
                    >
                      <svg aria-hidden="true">
                        <use href="#a-book" />
                      </svg>
                      Coursework
                      <svg aria-hidden="true">
                        <use href="#a-arrow" />
                      </svg>
                    </button>
                  )}
                </div>

                <div className="a-meta">
                  <span>
                    <svg aria-hidden="true">
                      <use href="#a-date" />
                    </svg>
                    <time dateTime={campus.startTime.datetime}>{campus.startTime.label}</time>
                    {" \u2013 "}
                    <time dateTime={campus.endTime.datetime}>{campus.endTime.label}</time>
                  </span>
                  <span>
                    <svg aria-hidden="true">
                      <use href="#a-map" />
                    </svg>
                    {campus.location}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={courseworkDialogRef}
        className="a-list"
        aria-labelledby={courseTitleId}
        onClick={handleDialogBackdropClick}
        onClose={handleCourseworkClosed}
      >
        <div className="a-dialog-head">
          <div>
            <p>
              {ditCampus.institution} &middot; {ditCampus.degree}
            </p>
            <h3 id={courseTitleId}>Relevant coursework</h3>
          </div>
          <button
            className="a-close"
            aria-label="Close coursework"
            type="button"
            onClick={closeCoursework}
          >
            <svg aria-hidden="true">
              <use href="#a-close" />
            </svg>
          </button>
        </div>
        <ul>
          {ditCampus.coursework.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      </dialog>

      <dialog
        ref={viewerDialogRef}
        className="a-viewer"
        data-site={viewerState.site}
        aria-labelledby={campusTitleId}
        aria-describedby={instructionsId}
        onClick={handleDialogBackdropClick}
        onClose={handleViewerClosed}
      >
        <div className="a-dialog-head">
          <div>
            <p className="a-kicker">{viewerState.kicker}</p>
            <h3 id={campusTitleId}>{viewerState.title}</h3>
          </div>
          <button
            type="button"
            className="a-close"
            aria-label="Close 3D view"
            onClick={() => viewerDialogRef.current?.close()}
          >
            <svg aria-hidden="true">
              <use href="#a-close" />
            </svg>
          </button>
        </div>

        <div className="a-window" ref={viewportRef}>
          <img
            className="a-fallback"
            src={viewerState.posterSrc}
            alt={viewerState.posterAlt}
            hidden={viewerState.ready && !viewerState.unavailable}
          />
          <p className="a-loading" role="status" hidden={!viewerState.loading}>
            Loading 3D model…
          </p>
        </div>

        <p className="a-instructions" id={instructionsId}>
          {viewerState.unavailable
            ? "3D is unavailable here. Download the GLB to open it in a 3D viewer."
            : "Drag or use the arrow keys to rotate. Pinch or scroll to zoom."}
        </p>

        <div className="a-actions">
          <button
            className="a-spin"
            aria-pressed={viewerState.spinning}
            type="button"
            hidden={viewerState.unavailable}
            disabled={!viewerState.ready}
            onClick={() => setSpin(!engineRef.current.controls?.autoRotate)}
          >
            <svg aria-hidden="true">
              <use href={viewerState.spinning ? "#a-pause" : "#a-play"} />
            </svg>
            <span>{viewerState.spinning ? "Pause" : "Spin"}</span>
          </button>
          <button
            className="a-zoom-out"
            aria-label="Zoom out"
            title="Zoom out"
            type="button"
            hidden={viewerState.unavailable}
            disabled={!viewerState.ready}
            onClick={() => zoomCamera(1 / 1.23)}
          >
            <svg aria-hidden="true">
              <use href="#a-out" />
            </svg>
          </button>
          <button
            className="a-zoom-in"
            aria-label="Zoom in"
            title="Zoom in"
            type="button"
            hidden={viewerState.unavailable}
            disabled={!viewerState.ready}
            onClick={() => zoomCamera(1.23)}
          >
            <svg aria-hidden="true">
              <use href="#a-in" />
            </svg>
          </button>
          <button
            className="a-reset"
            aria-label="Reset view"
            title="Reset view"
            type="button"
            hidden={viewerState.unavailable}
            disabled={!viewerState.ready}
            onClick={resetCamera}
          >
            <svg aria-hidden="true">
              <use href="#a-reset" />
            </svg>
          </button>
          <a
            download={viewerState.downloadName}
            href={viewerState.modelSrc}
            className="a-download"
            aria-label="Download 3D model as GLB"
          >
            <svg aria-hidden="true">
              <use href="#a-save" />
            </svg>
            GLB
          </a>
        </div>
      </dialog>
    </section>
  );
}
