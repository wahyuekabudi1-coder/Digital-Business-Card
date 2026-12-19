import React, { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaChevronRight, FaChevronLeft, FaCheckCircle } from "react-icons/fa";
import {
  EXECUTIVE_PROFILES,
  DEFAULT_PROFILE_INDEX,
  getProfileIndexById,
} from "../config/profiles.js";
import { SmartJourneyDecor, SmartTechDecor } from "./BrandDecorations.jsx";
import ExecutiveProfileView from "./ExecutiveProfileView.jsx";
import WeChatModal from "./WeChatModal.jsx";
import { downloadVCard } from "../utils/vcard.js";
import "./BusinessCard.css";

const ROTATE_DEG_COMMIT_THRESHOLD = 24;
const DRAG_DEGREES_PER_PX = 0.44;
const ROTATION_DURATION_MS = 780;

function supportsPreserve3D() {
  if (typeof window === "undefined" || typeof CSS === "undefined" || !CSS.supports) {
    return true;
  }
  return CSS.supports("transform-style", "preserve-3d");
}

const BusinessCard = () => {
  const prefersReducedMotion = useReducedMotion();
  const [canUse3D] = useState(() => supportsPreserve3D());
  const useCylinder3D = canUse3D && !prefersReducedMotion;

  const [rotationStep, setRotationStep] = useState(() => {
    if (typeof window === "undefined") return DEFAULT_PROFILE_INDEX;
    const params = new URLSearchParams(window.location.search);
    return getProfileIndexById(params.get("profile"));
  });

  const [fallbackDir, setFallbackDir] = useState(1);
  const [dragDegrees, setDragDegrees] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isRotating, setIsRotating] = useState(false);
  const [cylinderWidth, setCylinderWidth] = useState(404);
  const [portraitFailedMap, setPortraitFailedMap] = useState({});
  const [wechatModalState, setWechatModalState] = useState({
    isOpen: false,
    wechatId: "SJTRANS",
    wechatQr: null,
  });
  const [toastMessage, setToastMessage] = useState("");

  const toastTimerRef = useRef(null);
  const rotateTimerRef = useRef(null);
  const pointerStartRef = useRef(null);
  const cylinderFrameRef = useRef(null);

  const totalProfiles = EXECUTIVE_PROFILES.length;
  const activeIndex = ((rotationStep % totalProfiles) + totalProfiles) % totalProfiles;
  const activeProfile = EXECUTIVE_PROFILES[activeIndex];
  const otherProfile = EXECUTIVE_PROFILES[(activeIndex + 1) % totalProfiles];
  const isSmartTech = activeProfile.themeKey === "smart-tech";

  // Keep exact cylinder width measured so side transition spines meet front & back edges with 0px gap
  useEffect(() => {
    const node = cylinderFrameRef.current;
    if (!node) return;
    const updateWidth = () => {
      const rect = node.getBoundingClientRect();
      if (rect.width > 0) {
        setCylinderWidth(Math.round(rect.width));
      }
    };
    updateWidth();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(updateWidth);
      ro.observe(node);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const showToast = useCallback((msg) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMessage(msg);
    toastTimerRef.current = setTimeout(() => setToastMessage(""), 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (rotateTimerRef.current) clearTimeout(rotateTimerRef.current);
    };
  }, []);

  // Synchronize mobile browser theme-color bar with active profile
  useEffect(() => {
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme && activeProfile.themeColor) {
      metaTheme.setAttribute("content", activeProfile.themeColor);
    }
  }, [activeProfile.themeColor]);

  const triggerRotatePulse = useCallback(() => {
    if (rotateTimerRef.current) clearTimeout(rotateTimerRef.current);
    setIsRotating(true);
    rotateTimerRef.current = setTimeout(() => {
      setIsRotating(false);
    }, ROTATION_DURATION_MS);
  }, []);

  const rotateBy = useCallback(
    (deltaSteps) => {
      if (!deltaSteps) return;
      setFallbackDir(deltaSteps > 0 ? 1 : -1);
      setRotationStep((prev) => prev + deltaSteps);
      setWechatModalState((prev) => ({ ...prev, isOpen: false }));
      triggerRotatePulse();
    },
    [triggerRotatePulse]
  );

  const rotateNext = useCallback(() => rotateBy(1), [rotateBy]);
  const rotatePrev = useCallback(() => rotateBy(-1), [rotateBy]);

  const selectProfile = useCallback(
    (targetIdx) => {
      if (targetIdx === activeIndex) return;
      rotateBy(targetIdx > activeIndex ? 1 : -1);
    },
    [activeIndex, rotateBy]
  );

  // Keyboard Left / Right arrow rotation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (wechatModalState.isOpen) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        rotateNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        rotatePrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [rotateNext, rotatePrev, wechatModalState.isOpen]);

  // Real-time 1:1 touch swipe cylinder rotation (preserves vertical page scroll)
  const handleTouchStart = (e) => {
    if (wechatModalState.isOpen || e.touches.length !== 1) return;
    const touch = e.touches[0];
    pointerStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      locked: null,
      type: "touch",
    };
  };

  const handleTouchMove = (e) => {
    if (!pointerStartRef.current || pointerStartRef.current.type !== "touch") {
      return;
    }
    const touch = e.touches[0];
    const dx = touch.clientX - pointerStartRef.current.x;
    const dy = touch.clientY - pointerStartRef.current.y;

    if (
      pointerStartRef.current.locked === null &&
      (Math.abs(dx) > 10 || Math.abs(dy) > 10)
    ) {
      pointerStartRef.current.locked =
        Math.abs(dx) > Math.abs(dy) * 1.12 ? "x" : "y";
    }

    if (pointerStartRef.current.locked === "x") {
      setIsDragging(true);
      const deg = Math.max(-128, Math.min(128, dx * DRAG_DEGREES_PER_PX));
      setDragDegrees(deg);
    }
  };

  const commitDrag = (finalDeg) => {
    setIsDragging(false);
    setDragDegrees(0);
    if (Math.abs(finalDeg) >= ROTATE_DEG_COMMIT_THRESHOLD) {
      // Swipe left (negative dx/deg) rotates forward to next face; swipe right rotates back
      if (finalDeg < 0) rotateNext();
      else rotatePrev();
    }
    pointerStartRef.current = null;
  };

  const handleTouchEnd = (e) => {
    if (!pointerStartRef.current || pointerStartRef.current.type !== "touch") {
      return;
    }
    if (pointerStartRef.current.locked === "x" && e.changedTouches.length > 0) {
      const dx = e.changedTouches[0].clientX - pointerStartRef.current.x;
      const deg = Math.max(-128, Math.min(128, dx * DRAG_DEGREES_PER_PX));
      commitDrag(deg);
    } else {
      setIsDragging(false);
      setDragDegrees(0);
      pointerStartRef.current = null;
    }
  };

  // Real-time desktop mouse drag cylinder rotation
  const handleMouseDown = (e) => {
    if (wechatModalState.isOpen || e.button !== 0) return;
    if (e.target.closest("a, button, input, textarea, [role='dialog']")) return;
    pointerStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      locked: null,
      type: "mouse",
    };
  };

  const handleMouseMove = (e) => {
    if (!pointerStartRef.current || pointerStartRef.current.type !== "mouse") {
      return;
    }
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;

    if (
      pointerStartRef.current.locked === null &&
      (Math.abs(dx) > 7 || Math.abs(dy) > 7)
    ) {
      pointerStartRef.current.locked = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }

    if (pointerStartRef.current.locked === "x") {
      setIsDragging(true);
      const deg = Math.max(-128, Math.min(128, dx * DRAG_DEGREES_PER_PX));
      setDragDegrees(deg);
    }
  };

  const handleMouseUp = (e) => {
    if (!pointerStartRef.current || pointerStartRef.current.type !== "mouse") {
      return;
    }
    if (pointerStartRef.current.locked === "x") {
      const dx = e.clientX - pointerStartRef.current.x;
      const deg = Math.max(-128, Math.min(128, dx * DRAG_DEGREES_PER_PX));
      commitDrag(deg);
    } else {
      setIsDragging(false);
      setDragDegrees(0);
      pointerStartRef.current = null;
    }
  };

  const handleSaveContactForProfile = (profileObj) => {
    try {
      downloadVCard(profileObj);
      showToast(profileObj.saveContactToast);
    } catch (e) {
      console.error("Save contact failed", e);
    }
  };

  const handleOpenWeChat = (contact) => {
    setWechatModalState({
      isOpen: true,
      wechatId: contact.wechatId || "SJTRANS",
      wechatQr: contact.wechatQr || null,
    });
  };

  // Compute exact 3D cylinder transform
  const settledAngle = -rotationStep * 180;
  const liveAngle = settledAngle + dragDegrees;
  const cylDepth = Math.max(58, Math.min(82, Math.round(cylinderWidth * 0.19)));
  const pullBackZ = isDragging || isRotating ? 26 : 0;

  // Dynamic ambient theme preview when dragging past 90deg halfway point
  const previewStep = Math.round(-liveAngle / 180);
  const previewIndex =
    ((previewStep % totalProfiles) + totalProfiles) % totalProfiles;
  const visualIsSmartTech = previewIndex === 1;

  const fallbackVariants = {
    enter: (dir) => ({
      x: prefersReducedMotion ? 0 : dir > 0 ? 48 : -48,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        duration: prefersReducedMotion ? 0.14 : 0.45,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: (dir) => ({
      x: prefersReducedMotion ? 0 : dir > 0 ? -48 : 48,
      opacity: 0,
      transition: {
        duration: prefersReducedMotion ? 0.1 : 0.25,
        ease: [0.4, 0, 1, 1],
      },
    }),
  };

  const journeyProfile = EXECUTIVE_PROFILES[0];
  const techProfile = EXECUTIVE_PROFILES[1];

  return (
    <div
      className={`dbc-stage dbc-theme--${visualIsSmartTech ? "smart-tech" : "smart-journey"}`}
      data-active-profile={activeProfile.id}
    >
      {/* Smooth GPU-composited atmospheric stage lighting */}
      <div
        className={`dbc-stage-bg dbc-stage-bg--journey ${!visualIsSmartTech ? "is-active" : ""}`}
        aria-hidden="true"
      />
      <div
        className={`dbc-stage-bg dbc-stage-bg--tech ${visualIsSmartTech ? "is-active" : ""}`}
        aria-hidden="true"
      />

      <div className="cyl-layout-shell">
        {/* Stationary Minimalist Cylinder Controller HUD (Above the 3D Column) */}
        <nav className="cyl-hud" aria-label="3D Cylinder executive profile navigation">
          <div className="cyl-hud-left" aria-live="polite">
            <span className="cyl-hud-index">
              <span className="cyl-hud-current">{activeProfile.indexLabel}</span>
              <span className="cyl-hud-slash" aria-hidden="true">
                /
              </span>
              <span>{String(totalProfiles).padStart(2, "0")}</span>
            </span>
            <span className="cyl-hud-sep" aria-hidden="true">
              ·
            </span>
            <span className="cyl-hud-brand">{activeProfile.brand.name}</span>
          </div>

          <div className="cyl-hud-controls">
            <button
              type="button"
              className="dbc-nav-icon-btn"
              onClick={rotatePrev}
              aria-label="Rotate cylinder left to previous profile"
            >
              <FaChevronLeft aria-hidden="true" />
            </button>

            <div
              className="dbc-dots"
              role="tablist"
              aria-label="Select executive face on cylinder"
            >
              {EXECUTIVE_PROFILES.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`${item.indexLabel} — ${item.brand.name}`}
                    className={`dbc-dot ${isSelected ? "is-active" : ""}`}
                    onClick={() => selectProfile(idx)}
                  />
                );
              })}
            </div>

            <button
              type="button"
              className="dbc-nav-icon-btn"
              onClick={rotateNext}
              aria-label="Rotate cylinder right to next profile"
            >
              <FaChevronRight aria-hidden="true" />
            </button>
          </div>
        </nav>

        {/* Main 3D Stage Row (Desktop side arrows + Central 3D Vertical Cylinder) */}
        <div className="cyl-stage-row">
          <button
            type="button"
            className="dbc-side-nav dbc-side-nav--prev"
            onClick={rotatePrev}
            aria-label={`Rotate cylinder to ${otherProfile.brand.name}`}
            title={`Rotate to ${otherProfile.brand.name}`}
          >
            <FaChevronLeft aria-hidden="true" />
          </button>

          {useCylinder3D ? (
            <div
              ref={cylinderFrameRef}
              className={`cyl-viewport ${isDragging ? "is-dragging" : ""}`}
              style={{
                "--cyl-w": `${cylinderWidth}px`,
                "--cyl-depth": `${cylDepth}px`,
              }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              <div
                className={`cyl-rotor ${isDragging ? "is-dragging" : ""}`}
                style={{
                  transform: `translateZ(${-(cylDepth + pullBackZ)}px) rotateY(${liveAngle}deg)`,
                }}
              >
                {/* FACE 01 (0deg): SMART JOURNEY — Emerald & Gold */}
                <article
                  className={`cyl-face cyl-face--front dbc-theme--smart-journey ${activeIndex === 0 ? "is-front" : "is-rear"}`}
                  aria-hidden={activeIndex !== 0}
                  aria-label="Smart Journey Digital Business Card"
                >
                  <div className="dbc-card-bg dbc-card-bg--journey is-active" aria-hidden="true" />
                  <SmartJourneyDecor isActive />
                  <div className="cyl-curvature-light cyl-curvature-light--journey" aria-hidden="true" />
                  <div className="cyl-rim-top cyl-rim-top--journey" aria-hidden="true" />

                  <ExecutiveProfileView
                    profile={journeyProfile}
                    otherProfileName={techProfile.brand.name}
                    isActive={activeIndex === 0}
                    hasValidPortrait={
                      Boolean(journeyProfile.executive.portrait) &&
                      !portraitFailedMap[journeyProfile.id]
                    }
                    onPortraitError={() =>
                      setPortraitFailedMap((prev) => ({
                        ...prev,
                        [journeyProfile.id]: true,
                      }))
                    }
                    onSaveContact={() => handleSaveContactForProfile(journeyProfile)}
                    onOpenWeChat={handleOpenWeChat}
                    onRotateNext={rotateNext}
                  />
                </article>

                {/* FACE 02 (180deg): SMART TECH DIGITAL INDONESIA — Deep Navy & Cyan */}
                <article
                  className={`cyl-face cyl-face--back dbc-theme--smart-tech ${activeIndex === 1 ? "is-front" : "is-rear"}`}
                  aria-hidden={activeIndex !== 1}
                  aria-label="Smart Tech Digital Indonesia Digital Business Card"
                >
                  <div className="dbc-card-bg dbc-card-bg--tech is-active" aria-hidden="true" />
                  <SmartTechDecor isActive />
                  <div className="cyl-curvature-light cyl-curvature-light--tech" aria-hidden="true" />
                  <div className="cyl-rim-top cyl-rim-top--tech" aria-hidden="true" />

                  <ExecutiveProfileView
                    profile={techProfile}
                    otherProfileName={journeyProfile.brand.name}
                    isActive={activeIndex === 1}
                    hasValidPortrait={
                      Boolean(techProfile.executive.portrait) &&
                      !portraitFailedMap[techProfile.id]
                    }
                    onPortraitError={() =>
                      setPortraitFailedMap((prev) => ({
                        ...prev,
                        [techProfile.id]: true,
                      }))
                    }
                    onSaveContact={() => handleSaveContactForProfile(techProfile)}
                    onOpenWeChat={handleOpenWeChat}
                    onRotateNext={rotateNext}
                  />
                </article>

                {/* CURVED CYLINDER TRANSITION SPINE — RIGHT (+90deg) */}
                <div className="cyl-spine cyl-spine--right" aria-hidden="true">
                  <div className="cyl-spine-seam" />
                  <span className="cyl-spine-label">
                    SMART JOURNEY × SMART TECH
                  </span>
                </div>

                {/* CURVED CYLINDER TRANSITION SPINE — LEFT (-90deg) */}
                <div className="cyl-spine cyl-spine--left" aria-hidden="true">
                  <div className="cyl-spine-seam" />
                  <span className="cyl-spine-label">
                    SMART TECH × SMART JOURNEY
                  </span>
                </div>
              </div>

              {/* Grounded soft elliptical pedestal reflection & shadow */}
              <div
                className={`cyl-floor-shadow ${isDragging || isRotating ? "is-turning" : ""}`}
                aria-hidden="true"
              />
            </div>
          ) : (
            /* Accessible Reduced-Motion & Non-3D Browser Fallback */
            <main
              ref={cylinderFrameRef}
              className="dbc-card cyl-fallback-card"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              aria-label={`${activeProfile.brand.name} Digital Business Card`}
            >
              <div
                className={`dbc-card-bg dbc-card-bg--journey ${!isSmartTech ? "is-active" : ""}`}
                aria-hidden="true"
              />
              <div
                className={`dbc-card-bg dbc-card-bg--tech ${isSmartTech ? "is-active" : ""}`}
                aria-hidden="true"
              />
              <SmartJourneyDecor isActive={!isSmartTech} />
              <SmartTechDecor isActive={isSmartTech} />

              <AnimatePresence mode="wait" custom={fallbackDir} initial={false}>
                <motion.div
                  key={activeProfile.id}
                  custom={fallbackDir}
                  variants={fallbackVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="dbc-slide-panel"
                >
                  <ExecutiveProfileView
                    profile={activeProfile}
                    otherProfileName={otherProfile.brand.name}
                    isActive
                    hasValidPortrait={
                      Boolean(activeProfile.executive.portrait) &&
                      !portraitFailedMap[activeProfile.id]
                    }
                    onPortraitError={() =>
                      setPortraitFailedMap((prev) => ({
                        ...prev,
                        [activeProfile.id]: true,
                      }))
                    }
                    onSaveContact={() => handleSaveContactForProfile(activeProfile)}
                    onOpenWeChat={handleOpenWeChat}
                    onRotateNext={rotateNext}
                  />
                </motion.div>
              </AnimatePresence>
            </main>
          )}

          <button
            type="button"
            className="dbc-side-nav dbc-side-nav--next"
            onClick={rotateNext}
            aria-label={`Rotate cylinder to ${otherProfile.brand.name}`}
            title={`Rotate to ${otherProfile.brand.name}`}
          >
            <FaChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Profile-specific WeChat Barcode Modal */}
      <WeChatModal
        isOpen={wechatModalState.isOpen}
        onClose={() =>
          setWechatModalState((prev) => ({ ...prev, isOpen: false }))
        }
        wechatId={wechatModalState.wechatId}
        wechatQr={wechatModalState.wechatQr}
        themeKey={activeProfile.themeKey}
      />

      {/* Subtle Confirmation Toast */}
      {toastMessage && (
        <div className="dbc-toast" role="status" aria-live="polite">
          <FaCheckCircle className="dbc-toast-icon" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default BusinessCard;
