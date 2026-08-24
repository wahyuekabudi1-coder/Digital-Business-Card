import React, { useState } from "react";
import {
  FaGlobe,
  FaWhatsapp,
  FaWeixin,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaTiktok,
  FaChevronRight,
  FaUserPlus,
  FaCheckCircle,
} from "react-icons/fa";
import { profile, contactLinks, socialLinks, paymentMethods, footer } from "../mock.js";
import PaymentLogo from "./PaymentLogos.jsx";
import WeChatModal from "./WeChatModal.jsx";
import { downloadVCard } from "../utils/vcard.js";
import logo from "../assets/logo.png";
import portrait from "../assets/portrait.png";
import worldmap from "../assets/worldmap.png";
import "./BusinessCard.css";

const contactIcon = {
  globe: <FaGlobe />,
  whatsapp: <FaWhatsapp />,
  wechat: <FaWeixin />,
  email: <FaEnvelope />,
  location: <FaMapMarkerAlt />,
};

const socialIcon = {
  instagram: <FaInstagram />,
  tiktok: <FaTiktok />,
  xiaohongshu: <span className="xhs-text">小红书</span>,
};

const BusinessCard = () => {
  const [isWeChatModalOpen, setIsWeChatModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage("");
    }, 3000);
  };

  const handleSaveContact = () => {
    try {
      downloadVCard(profile);
      showToast("Kontak berhasil diunduh! Siap disimpan ke kontak HP.");
    } catch (e) {
      console.error("Save contact failed", e);
    }
  };

  const handleLinkClick = (contact) => {
    if (contact.key === "wechat") {
      setIsWeChatModalOpen(true);
      return;
    }
    if (!contact.href) return;
    window.open(contact.href, "_blank", "noopener,noreferrer");
  };

  const open = (href) => {
    if (!href) return;
    window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="sj-stage">
      <div className="sj-card">
        {/* Decorative layers */}
        <img src={worldmap} alt="" className="sj-worldmap" aria-hidden="true" />
        <svg
          className="sj-swoosh"
          viewBox="0 0 200 400"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f6e27a" />
              <stop offset="45%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#8a6a1f" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M195 -10 C 150 90, 210 200, 120 410"
            fill="none"
            stroke="url(#goldLine)"
            strokeWidth="1.6"
          />
        </svg>

        {/* Header / Logo */}
        <header className="sj-header">
          <div className="sj-header-main">
            <img src={logo} alt="Smart Journey" className="sj-logo" />
            <div className="sj-logo-text">
              <div className="sj-brand">Smart Journey</div>
              <div className="sj-tagline">Go Beyond.</div>
            </div>
          </div>
        </header>

        {/* Digital Business Card Badge */}
        <div className="sj-badge-digital">
          <span className="sj-badge-dot" />
          <span>DIGITAL BUSINESS CARD</span>
        </div>

        {/* Portrait */}
        <div className="sj-portrait-wrap">
          <div className="sj-portrait-ring">
            <img src={portrait} alt={profile.name} className="sj-portrait" />
          </div>
        </div>

        {/* Identity */}
        <h1 className="sj-name">{profile.name}</h1>
        <div className="sj-title">{profile.title}</div>
        <p className="sj-desc">{profile.description}</p>

        {/* Action Button: Save Contact */}
        <div className="sj-action-bar">
          <button
            type="button"
            className="sj-btn-action sj-btn-action--primary"
            onClick={handleSaveContact}
          >
            <FaUserPlus className="sj-btn-icon" />
            <span>Save Contact</span>
          </button>
        </div>

        {/* Contact cards */}
        <div className="sj-links">
          {contactLinks.map((c) => (
            <button
              key={c.key}
              className={`sj-link sj-link--${c.variant}`}
              onClick={() => handleLinkClick(c)}
              type="button"
            >
              <span className={`sj-icon sj-icon--${c.variant}`}>
                {contactIcon[c.icon]}
              </span>
              <span className="sj-link-body">
                <span className="sj-link-title">{c.title}</span>
                <span className="sj-link-sub">{c.subtitle}</span>
              </span>
              <FaChevronRight className="sj-chevron" />
            </button>
          ))}
        </div>

        {/* Follow us */}
        <div className="sj-follow">
          <span className="sj-follow-line" />
          <span className="sj-follow-text">Follow us :</span>
          <span className="sj-follow-line" />
        </div>

        <div className="sj-socials">
          {socialLinks.map((s) => (
            <button
              key={s.key}
              type="button"
              aria-label={s.label}
              className={`sj-social sj-social--${s.variant}`}
              onClick={() => open(s.href)}
            >
              {socialIcon[s.variant]}
            </button>
          ))}
        </div>

        {/* Payment methods */}
        <div className="sj-follow sj-pay-head">
          <span className="sj-follow-line" />
          <span className="sj-follow-text">We Accept :</span>
          <span className="sj-follow-line" />
        </div>
        <div className="sj-payments">
          {paymentMethods.map((p) => (
            <div key={p.key} className="sj-pay" title={p.name}>
              <PaymentLogo id={p.key} />
            </div>
          ))}
        </div>

        {/* Footer (No bottom logo in copyright section) */}
        <div className="sj-footer">
          <div className="sj-footer-divider">
            <span className="sj-footer-line" />
          </div>
          <div className="sj-copy">
            © {footer.year} <strong>{footer.company}</strong> {footer.rights}
          </div>
        </div>

        {/* WeChat Barcode Modal */}
        <WeChatModal
          isOpen={isWeChatModalOpen}
          onClose={() => setIsWeChatModalOpen(false)}
          wechatId="SJTRANS"
        />

        {/* Toast Notification */}
        {toastMessage && (
          <div className="sj-toast">
            <FaCheckCircle className="sj-toast-icon" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default BusinessCard;

