import React, { useState, useEffect } from "react";
import { FaWeixin, FaCopy, FaCheck, FaTimes, FaDownload } from "react-icons/fa";
import defaultWechatQrImg from "../assets/wechat-qr.js";

const WeChatModal = ({
  isOpen,
  onClose,
  wechatId = "SJTRANS",
  wechatQr = null,
  themeKey = "smart-journey",
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const qrSource = wechatQr || defaultWechatQrImg;

  const handleCopy = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(wechatId);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = wechatId;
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

  const handleDownloadBarcode = () => {
    const link = document.createElement("a");
    link.href = qrSource || "/wechat-qr.jpeg";
    link.download = `WeChat-${wechatId}-Barcode.jpeg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="sj-modal-overlay" onClick={onClose}>
      <div
        className={`sj-modal-card sj-modal-card--${themeKey}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="wechat-modal-title"
      >
        <button
          className="sj-modal-close"
          onClick={onClose}
          aria-label="Tutup"
          type="button"
        >
          <FaTimes aria-hidden="true" />
        </button>

        <div className="sj-modal-header">
          <div className="sj-wechat-badge">
            <FaWeixin className="sj-wechat-badge-icon" aria-hidden="true" />
            <span>WECHAT CONTACT</span>
          </div>
          <h2 id="wechat-modal-title" className="sj-modal-title">
            WeChat Barcode
          </h2>
          <p className="sj-modal-subtitle">
            Pindai barcode ini di aplikasi WeChat atau salin ID untuk menambahkan
            kontak.
          </p>
        </div>

        <div className="sj-wechat-qr-wrapper">
          <div className="sj-wechat-qr-inner">
            <img
              src={qrSource}
              alt={`WeChat Barcode for ${wechatId}`}
              className="sj-wechat-qr-img"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="sj-wechat-id-box">
            <span className="sj-wechat-id-label">WeChat ID:</span>
            <span className="sj-wechat-id-val">{wechatId}</span>
          </div>
        </div>

        <div className="sj-modal-actions">
          <button
            type="button"
            className="sj-modal-btn sj-modal-btn--wechat"
            onClick={handleCopy}
          >
            {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
            <span>{copied ? "ID Tersalin!" : "Salin ID WeChat"}</span>
          </button>
          <button
            type="button"
            className="sj-modal-btn sj-modal-btn--outline"
            onClick={handleDownloadBarcode}
          >
            <FaDownload aria-hidden="true" />
            <span>Simpan Barcode</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default WeChatModal;
