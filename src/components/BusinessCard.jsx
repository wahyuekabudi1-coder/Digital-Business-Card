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

const SWIPE_THRESHOLD = 46;

const BusinessCard = () => {
  const prefersReducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(() => {
    if (typeof window === "undefined") return DEFAULT_PROFILE_INDEX;
    const params = new URLSearchParams(window.location.search);
    return getProfileIndexById(params.get("profile"));
  });

  const [direction, setDirection] = useState(1);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [portraitFailedMap, setPortraitFailedMap] = useState({});
  const [wechatModalState, setWechatModalState] = useState({
    isOpen: false,
    wechatId: "SJTRANS",
    wechatQr: null,
  });
  const [toastMessage, setToastMessage] = useState("");

  const toastTimerRef = useRef(null);
  const pointerStartRef = useRef(null);

  const totalProfiles = EXECUTIVE_PROFILES.length;
  const activeProfile = EXECUTIVE_PROFILES[activeIndex];
  const otherProfile = EXECUTIVE_PROFILES[(activeIndex + 1) % totalProfiles];
  const isSmartTech = activeProfile.themeKey === "smart-tech";

  const showToast = useCallback((msg) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMessage(msg);
    toastTimerRef.current = setTimeout(() => setToastMessage(""), 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Synchronize browser theme-color bar with active brand theme
  useEffect(() => {
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme && activeProfile.themeColor) {
      metaTheme.setAttribute("content", activeProfile.themeColor);
    }
  }, [activeProfile.themeColor]);

  const goToProfile = useCallback(
    (targetIndex, explicitDirection) => {
      const normalized =
        ((targetIndex % totalProfiles) + totalProfiles) % totalProfiles;
      if (normalized === activeIndex) return;

      const computedDirection =
        explicitDirection !== undefined
          ? explicitDirection
          : normalized > activeIndex
            ? 1
            : -1;

      setDirection(computedDirection);
      setActiveIndex(normalized);
      setWechatModalState((prev) => ({ ...prev, isOpen: false }));
    },
    [activeIndex, totalProfiles]
  );

  const handleNext = useCallback(() => {
    goToProfile(activeIndex + 1, 1);
  }, [activeIndex, goToProfile]);

  const handlePrev = useCallback(() => {
    goToProfile(activeIndex - 1, -1);
  }, [activeIndex, goToProfile]);

  // Keyboard navigation (Left/Right arrow keys)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (wechatModalState.isOpen) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNext, handlePrev, wechatModalState.isOpen]);

  // Horizontal touch swipe with smart vertical scroll preservation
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

    if (pointerStartRef.current.locked === null && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
      pointerStartRef.current.locked =
        Math.abs(dx) > Math.abs(dy) * 1.15 ? "x" : "y";
    }

    if (pointerStartRef.current.locked === "x") {
      setIsDragging(true);
      setDragOffset(Math.max(-68, Math.min(68, dx * 0.42)));
    }
  };

  const finishSwipe = (dx) => {
    setIsDragging(false);
    setDragOffset(0);
    if (Math.abs(dx) >= SWIPE_THRESHOLD) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
    pointerStartRef.current = null;
  };

  const handleTouchEnd = (e) => {
    if (!pointerStartRef.current || pointerStartRef.current.type !== "touch") {
      return;
    }
    if (pointerStartRef.current.locked === "x" && e.changedTouches.length > 0) {
      finishSwipe(e.changedTouches[0].clientX - pointerStartRef.current.x);
    } else {
      setIsDragging(false);
      setDragOffset(0);
      pointerStartRef.current = null;
    }
  };

  // Desktop mouse drag support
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

    if (pointerStartRef.current.locked === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      pointerStartRef.current.locked = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }

    if (pointerStartRef.current.locked === "x") {
      setIsDragging(true);
      setDragOffset(Math.max(-68, Math.min(68, dx * 0.42)));
    }
  };

  const handleMouseUp = (e) => {
    if (!pointerStartRef.current || pointerStartRef.current.type !== "mouse") {
      return;
    }
    if (pointerStartRef.current.locked === "x") {
      finishSwipe(e.clientX - pointerStartRef.current.x);
    } else {
      setIsDragging(false);
      setDragOffset(0);
      pointerStartRef.current = null;
    }
  };

  const handleSaveContact = () => {
    try {
      downloadVCard(activeProfile);
      showToast(activeProfile.saveContactToast);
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

  // Cinematic 350–450ms horizontal slide transition
  const slideVariants = {
    enter: (dir) => ({
      x: prefersReducedMotion ? 0 : dir > 0 ? 54 : -54,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        duration: prefersReducedMotion ? 0.14 : 0.34,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: (dir) => ({
      x: prefersReducedMotion ? 0 : dir > 0 ? -54 : 54,
      opacity: 0,
      transition: {
        duration: prefersReducedMotion ? 0.1 : 0.2,
        ease: [0.4, 0, 1, 1],
      },
    }),
  };

  const hasValidPortrait =
    Boolean(activeProfile.executive.portrait) &&
    !portraitFailedMap[activeProfile.id];

  return (
    <div
      className={`dbc-stage dbc-theme--${activeProfile.themeKey}`}
      data-active-profile={activeProfile.id}
    >
      {/* Smooth GPU-composited outer ambient stage backdrops */}
      <div
        className={`dbc-stage-bg dbc-stage-bg--journey ${!isSmartTech ? "is-active" : ""}`}
        aria-hidden="true"
      />
      <div
        className={`dbc-stage-bg dbc-stage-bg--tech ${isSmartTech ? "is-active" : ""}`}
        aria-hidden="true"
      />

      {/* Desktop flanking navigation control (Previous) */}
      <button
        type="button"
        className="dbc-side-nav dbc-side-nav--prev"
        onClick={handlePrev}
        aria-label={`Switch to ${otherProfile.brand.name}`}
        title={`Switch to ${otherProfile.brand.name}`}
      >
        <FaChevronLeft aria-hidden="true" />
      </button>

      <main
        className={`dbc-card ${isDragging ? "is-dragging" : ""}`}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        aria-label={`${activeProfile.brand.name} Digital Business Card`}
      >
        {/* Crossfading dual brand canvas gradients */}
        <div
          className={`dbc-card-bg dbc-card-bg--journey ${!isSmartTech ? "is-active" : ""}`}
          aria-hidden="true"
        />
        <div
          className={`dbc-card-bg dbc-card-bg--tech ${isSmartTech ? "is-active" : ""}`}
          aria-hidden="true"
        />

        {/* Brand-Exclusive Decorative Stripping & Architectural Artwork */}
        <SmartJourneyDecor isActive={!isSmartTech} />
        <SmartTechDecor isActive={isSmartTech} />

        {/* Minimalist Editorial Top Switcher Bar (Clean, unobtrusive, zero heavy chrome) */}
        <nav className="dbc-topbar" aria-label="Executive profile switcher">
          <div className="dbc-index-readout" aria-live="polite">
            <span className="dbc-index-current">{activeProfile.indexLabel}</span>
            <span className="dbc-index-slash" aria-hidden="true">
              /
            </span>
            <span className="dbc-index-total">
              {String(totalProfiles).padStart(2, "0")}
            </span>
          </div>

          <div className="dbc-topbar-controls">
            <button
              type="button"
              className="dbc-nav-icon-btn"
              onClick={handlePrev}
              aria-label="Previous executive profile"
            >
              <FaChevronLeft aria-hidden="true" />
            </button>

            <div
              className="dbc-dots"
              role="tablist"
              aria-label="Select executive profile"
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
                    onClick={() => goToProfile(idx)}
                  />
                );
              })}
            </div>

            <button
              type="button"
              className="dbc-nav-icon-btn"
              onClick={handleNext}
              aria-label="Next executive profile"
            >
              <FaChevronRight aria-hidden="true" />
            </button>
          </div>
        </nav>

        {/* Cinematic Horizontal Slide Viewport */}
        <div
          className="dbc-slide-track"
          style={
            dragOffset !== 0
              ? {
                  transform: `translate3d(${dragOffset}px, 0, 0)`,
                  transition: "none",
                }
              : undefined
          }
        >
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={activeProfile.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="dbc-slide-panel"
            >
              <ExecutiveProfileView
                profile={activeProfile}
                otherProfileName={otherProfile.brand.name}
                hasValidPortrait={hasValidPortrait}
                onPortraitError={() =>
                  setPortraitFailedMap((prev) => ({
                    ...prev,
                    [activeProfile.id]: true,
                  }))
                }
                onSaveContact={handleSaveContact}
                onOpenWeChat={handleOpenWeChat}
                onSwitchNext={handleNext}
                prefersReducedMotion={prefersReducedMotion}
              />
            </motion.div>
          </AnimatePresence>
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
      </main>

      {/* Desktop flanking navigation control (Next) */}
      <button
        type="button"
        className="dbc-side-nav dbc-side-nav--next"
        onClick={handleNext}
        aria-label={`Switch to ${otherProfile.brand.name}`}
        title={`Switch to ${otherProfile.brand.name}`}
      >
        <FaChevronRight aria-hidden="true" />
      </button>
    </div>
  );
};

export default BusinessCard;
