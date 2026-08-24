import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { FaDownload, FaCopy, FaCheck, FaTimes, FaShareAlt, FaQrcode } from "react-icons/fa";
import logo from "../assets/logo.png";
import qrImage from "../assets/qr-code.png";

const QRCodeModal = ({ isOpen, onClose, profile }) => {
  const [copied, setCopied] = useState(false);
  const cardUrl = profile?.cardUrl || "https://smartjourney.id/card";

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(cardUrl);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = cardUrl;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch (e) {
      console.error("Failed to copy", e);
    }
  };

  const handleDownloadQR = () => {
    // Download static prepared QR or canvas
    const link = document.createElement("a");
    link.href = qrImage || "/smart-journey-qr.png";
    link.download = "smart-journey-qr.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profile.name} — Kartu Nama Digital`,
          text: `Kartu Nama Digital ${profile.name} (${profile.title} - ${profile.brand || "Smart Journey"})`,
          url: cardUrl,
        });
      } catch (err) {
        // User cancelled or share not supported
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="sj-modal-overlay" onClick={onClose}>
      <div
        className="sj-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="qr-modal-title"
      >
        <button
          className="sj-modal-close"
          onClick={onClose}
          aria-label="Tutup"
          type="button"
        >
          <FaTimes />
        </button>

        <div className="sj-modal-header">
          <div className="sj-modal-badge">
            <FaQrcode className="sj-modal-badge-icon" />
            <span>KARTU NAMA DIGITAL</span>
          </div>
          <h2 id="qr-modal-title" className="sj-modal-title">
            QR Code Smart Journey
          </h2>
          <p className="sj-modal-subtitle">
            Pindai barcode untuk membuka & menyimpan kartu nama digital{" "}
            <strong>{profile.name}</strong>.
          </p>
        </div>

        {/* QR Code Container */}
        <div className="sj-qr-wrapper">
          <div className="sj-qr-inner">
            <QRCodeCanvas
              value={cardUrl}
              size={210}
              level="H"
              bgColor="#ffffff"
              fgColor="#0c2820"
              includeMargin={false}
              imageSettings={{
                src: logo,
                x: undefined,
                y: undefined,
                height: 38,
                width: 38,
                excavate: true,
              }}
            />
          </div>
          <div className="sj-qr-url">{cardUrl}</div>
        </div>

        {/* Action Buttons */}
        <div className="sj-modal-actions">
          <button
            type="button"
            className="sj-modal-btn sj-modal-btn--gold"
            onClick={handleDownloadQR}
          >
            <FaDownload />
            <span>Download QR Code</span>
          </button>

          <button
            type="button"
            className="sj-modal-btn sj-modal-btn--outline"
            onClick={handleCopy}
          >
            {copied ? <FaCheck className="text-emerald-400" /> : <FaCopy />}
            <span>{copied ? "Link Tersalin!" : "Salin Link"}</span>
          </button>

          {typeof navigator !== "undefined" && navigator.share && (
            <button
              type="button"
              className="sj-modal-btn sj-modal-btn--outline"
              onClick={handleShare}
            >
              <FaShareAlt />
              <span>Bagikan</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QRCodeModal;
