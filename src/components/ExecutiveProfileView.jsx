import React from "react";
import { motion } from "framer-motion";
import {
  FaGlobe,
  FaWhatsapp,
  FaWeixin,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaTiktok,
  FaLinkedinIn,
  FaChevronRight,
  FaChevronLeft,
  FaUserPlus,
  FaBriefcase,
} from "react-icons/fa";
import PaymentLogo from "./PaymentLogos.jsx";
import { PortraitHaloAccent } from "./BrandDecorations.jsx";

const CONTACT_ICONS = {
  globe: <FaGlobe aria-hidden="true" />,
  whatsapp: <FaWhatsapp aria-hidden="true" />,
  wechat: <FaWeixin aria-hidden="true" />,
  email: <FaEnvelope aria-hidden="true" />,
  location: <FaMapMarkerAlt aria-hidden="true" />,
  briefcase: <FaBriefcase aria-hidden="true" />,
};

const SOCIAL_ICONS = {
  instagram: <FaInstagram aria-hidden="true" />,
  tiktok: <FaTiktok aria-hidden="true" />,
  linkedin: <FaLinkedinIn aria-hidden="true" />,
  xiaohongshu: <span className="dbc-xhs-text">小红书</span>,
};

const ExecutiveProfileView = ({
  profile,
  otherProfileName,
  hasValidPortrait,
  onPortraitError,
  onSaveContact,
  onOpenWeChat,
  onSwitchNext,
  prefersReducedMotion,
}) => {
  const portraitVariants = {
    initial: prefersReducedMotion
      ? { opacity: 1, scale: 1 }
      : { opacity: 0, scale: 0.94 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: prefersReducedMotion ? 0.12 : 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <div className="dbc-profile-body">
      {/* 1. Company Logo Lockup (Unmodified official logo on contrast-optimized tile) */}
      <header className="dbc-brand-header">
        <div
          className={`dbc-logo-tile dbc-logo-tile--${profile.brand.logoSurface || "navy"}`}
        >
          <img
            src={profile.brand.logo}
            alt={profile.brand.logoAlt}
            className="dbc-logo-img"
            draggable="false"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="dbc-brand-meta">
          <div className="dbc-brand-name">{profile.brand.name}</div>
          <div className="dbc-brand-tagline">{profile.brand.tagline}</div>
        </div>
      </header>

      {/* 2. Clean Editorial Kicker (Digital Business Card — zero clunky pill clutter) */}
      <div className="dbc-kicker">
        <span className="dbc-kicker-rule" aria-hidden="true" />
        <span className="dbc-kicker-text">{profile.badge}</span>
        <span className="dbc-kicker-rule" aria-hidden="true" />
      </div>

      {/* 3. Executive Portrait Hero Anchor */}
      <motion.div
        className="dbc-portrait-stage"
        variants={portraitVariants}
        initial="initial"
        animate="animate"
      >
        <PortraitHaloAccent themeKey={profile.themeKey} />
        <div className="dbc-portrait-ring">
          {hasValidPortrait ? (
            <img
              src={profile.executive.portrait}
              alt={profile.executive.portraitAlt}
              className="dbc-portrait-img"
              draggable="false"
              referrerPolicy="no-referrer"
              onError={onPortraitError}
            />
          ) : (
            <div
              className="dbc-portrait-crest"
              role="img"
              aria-label={profile.executive.portraitAlt}
            >
              <img
                src={profile.brand.logo}
                alt=""
                className="dbc-portrait-crest-logo"
                aria-hidden="true"
                draggable="false"
                referrerPolicy="no-referrer"
              />
            </div>
          )}
        </div>
      </motion.div>

      {/* 4, 5, 6. Executive Identity */}
      <div className="dbc-identity">
        <h1 className="dbc-name">{profile.executive.name}</h1>
        <p className="dbc-position">{profile.executive.title}</p>
        <p className="dbc-description">{profile.executive.description}</p>
      </div>

      {/* 7. Primary Focal CTA — Save Contact */}
      <div className="dbc-cta-wrap">
        <button
          type="button"
          className="dbc-cta-btn"
          onClick={onSaveContact}
        >
          <FaUserPlus className="dbc-cta-icon" aria-hidden="true" />
          <span>{profile.saveContactLabel}</span>
        </button>
      </div>

      {/* 8–12. Unified Architectural Contact Directory (Clean inset dividers, no stacked box clutter) */}
      <section className="dbc-directory" aria-label="Contact channels">
        {profile.contactLinks.map((contact) => {
          const iconEl = CONTACT_ICONS[contact.icon] || CONTACT_ICONS.globe;

          if (contact.modalType === "wechat") {
            return (
              <button
                key={contact.key}
                type="button"
                className="dbc-contact-row"
                onClick={() => onOpenWeChat(contact)}
              >
                <span className="dbc-contact-icon">{iconEl}</span>
                <span className="dbc-contact-copy">
                  <span className="dbc-contact-title">{contact.title}</span>
                  <span className="dbc-contact-sub">{contact.subtitle}</span>
                </span>
                <FaChevronRight className="dbc-contact-arrow" aria-hidden="true" />
              </button>
            );
          }

          const isMailto = contact.href?.startsWith("mailto:");
          return (
            <a
              key={contact.key}
              href={contact.href}
              target={isMailto ? undefined : "_blank"}
              rel={isMailto ? undefined : "noopener noreferrer"}
              className="dbc-contact-row"
            >
              <span className="dbc-contact-icon">{iconEl}</span>
              <span className="dbc-contact-copy">
                <span className="dbc-contact-title">{contact.title}</span>
                <span className="dbc-contact-sub">{contact.subtitle}</span>
              </span>
              <FaChevronRight className="dbc-contact-arrow" aria-hidden="true" />
            </a>
          );
        })}
      </section>

      {/* 13. Social Media */}
      {profile.socialLinks.length > 0 && (
        <section className="dbc-section" aria-label="Social media">
          <div className="dbc-section-label">
            <span className="dbc-section-rule" aria-hidden="true" />
            <span>Follow us</span>
            <span className="dbc-section-rule" aria-hidden="true" />
          </div>
          <div className="dbc-socials">
            {profile.socialLinks.map((social) => (
              <a
                key={social.key}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="dbc-social-btn"
              >
                {SOCIAL_ICONS[social.variant]}
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 14. Accepted Payment Methods */}
      {profile.paymentMethods.length > 0 && (
        <section className="dbc-section dbc-section--payments" aria-label="Accepted payment methods">
          <div className="dbc-section-label">
            <span className="dbc-section-rule" aria-hidden="true" />
            <span>We Accept</span>
            <span className="dbc-section-rule" aria-hidden="true" />
          </div>
          <div className="dbc-payments">
            {profile.paymentMethods.map((payment) => (
              <div key={payment.key} className="dbc-pay-chip" title={payment.name}>
                <PaymentLogo id={payment.key} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Subtle Interactive Swipe Cue */}
      <div className="dbc-swipe-cue-wrap">
        <button
          type="button"
          className="dbc-swipe-cue"
          onClick={onSwitchNext}
          aria-label={`Swipe or tap to explore ${otherProfileName}`}
        >
          <FaChevronLeft className="dbc-swipe-cue-arrow" aria-hidden="true" />
          <span>Swipe to explore another executive profile</span>
          <FaChevronRight className="dbc-swipe-cue-arrow" aria-hidden="true" />
        </button>
      </div>

      {/* 15. Copyright Footer */}
      <footer className="dbc-footer">
        <div className="dbc-footer-rule" aria-hidden="true" />
        <p className="dbc-copyright">
          © {profile.footer.year} <strong>{profile.footer.company}</strong>{" "}
          {profile.footer.rights}
        </p>
      </footer>
    </div>
  );
};

export default ExecutiveProfileView;
