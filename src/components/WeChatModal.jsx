import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { FaWeixin, FaCopy, FaCheck, FaTimes, FaDownload } from "react-icons/fa";

const WeChatModal = ({ isOpen, onClose, wechatId = "SJTRANS" }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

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
    link.href = "/wechat-qr.png";
    link.download = `WeChat-${wechatId}-Barcode.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="sj-modal-overlay" onClick={onClose}>
      <div
        className="sj-modal-card"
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
          <FaTimes />
        </button>

        <div className="sj-modal-header">
          <div className="sj-wechat-badge">
            <FaWeixin className="sj-wechat-badge-icon" />
            <span>WECHAT CONTACT</span>
          </div>
          <h2 id="wechat-modal-title" className="sj-modal-title">
            WeChat Barcode
          </h2>
          <p className="sj-modal-subtitle">
            Pindai barcode ini di aplikasi WeChat atau salin ID untuk menambahkan kontak.
          </p>
        </div>

        {/* WeChat Barcode Box */}
        <div className="sj-wechat-qr-wrapper">
          <div className="sj-wechat-qr-inner">
            <QRCodeCanvas
              value={`weixin://dl/chat?${wechatId}`}
              size={210}
              level="H"
              bgColor="#ffffff"
              fgColor="#0c2820"
              includeMargin={false}
            />
          </div>
          <div className="sj-wechat-id-box">
            <span className="sj-wechat-id-label">WeChat ID:</span>
            <span className="sj-wechat-id-val">{wechatId}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="sj-modal-actions">
          <button
            type="button"
            className="sj-modal-btn sj-modal-btn--wechat"
            onClick={handleCopy}
          >
            {copied ? <FaCheck /> : <FaCopy />}
            <span>{copied ? "ID Tersalin!" : "Salin ID WeChat"}</span>
          </button>
          <button
            type="button"
            className="sj-modal-btn sj-modal-btn--outline"
            onClick={handleDownloadBarcode}
          >
            <FaDownload />
            <span>Simpan Barcode</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default WeChatModal;
