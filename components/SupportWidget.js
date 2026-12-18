"use client";

import { useEffect, useRef, useState } from "react";

const COPY = {
  en: {
    title: "24/7 Support",
    subtitle: "We're here to help anytime.",
    items: [
      "Guest Support",
      "Booking Inquiries",
      "General Questions",
    ],
    cta: "Chat with us",
    triggerLabel: "24/7 Support",
    closeLabel: "Close support widget",
    ariaWhatsapp: "Chat with ZAP 24/7 Support on WhatsApp (+855 76 271 9508)",
    whatsappUrl: "https://wa.me/855762719508",
  },
  ja: {
    title: "24時間サポート",
    subtitle: "いつでもお気軽にご相談ください。",
    items: [
      "ゲストサポート",
      "ご予約のお問い合わせ",
      "一般的なご質問",
    ],
    cta: "チャットで相談",
    triggerLabel: "24時間サポート",
    closeLabel: "サポートウィンドウを閉じる",
    // WhatsApp CTA hidden on Japanese pages: the WhatsApp account uses the Cambodia
    // number, which must not be exposed on JA pages. Restore with a Japan number.
    ariaWhatsapp: null,
    whatsappUrl: null,
  },
  zh: {
    title: "24/7 客服支持",
    subtitle: "随时为您提供帮助。",
    items: [
      "宾客支持",
      "预订咨询",
      "常见问题",
    ],
    cta: "在线咨询",
    triggerLabel: "24/7 客服支持",
    closeLabel: "关闭客服窗口",
    ariaWhatsapp: "通过 WhatsApp 联系 ZAP 24/7 客服 (+855 76 271 9508)",
    whatsappUrl: "https://wa.me/855762719508",
  },
};

function HeadsetIcon({ className }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <rect x="2" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none" />
      <rect x="18" y="13" width="4" height="6" rx="2" fill="currentColor" stroke="none" />
      <path d="M20 19v.5a2.5 2.5 0 0 1-2.5 2.5H13" />
      <circle cx="12" cy="22" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ChatBubbleIcon({ className }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      <circle cx="9.2" cy="11.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="12.5" cy="11.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="15.8" cy="11.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function SupportWidget({ locale = "en" }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const t = COPY[locale] || COPY.en;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  return (
    <div className="zap-support-widget" ref={rootRef}>
      {open && (
        <div className="zap-support-card" role="dialog" aria-label={t.title}>
          <div className="zap-support-header">
            <div className="zap-support-header__icon">
              <HeadsetIcon className="zap-support-headset-lg" />
            </div>
            <div className="zap-support-header__copy">
              <div className="zap-support-header__title">{t.title}</div>
              <div className="zap-support-header__sub">{t.subtitle}</div>
            </div>
            <button
              type="button"
              className="zap-support-close"
              aria-label={t.closeLabel}
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="zap-support-body">
            <div className="zap-support-photo-wrap">
              <img
                src="/img/support-agent.jpg"
                alt={t.title}
                className="zap-support-photo"
              />
            </div>
            <ul className="zap-support-list">
              {t.items.map((item) => (
                <li key={item} className="zap-support-list__item">
                  <svg aria-hidden="true" className="zap-support-check" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 10.5l4 4 8-8.5" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {t.whatsappUrl ? (
            <div className="zap-support-footer">
              <a
                href={t.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.ariaWhatsapp}
                className="zap-support-cta"
              >
                <ChatBubbleIcon className="zap-support-chat-icon" />
                <span>{t.cta}</span>
              </a>
            </div>
          ) : null}
        </div>
      )}

      <button
        type="button"
        className={`zap-support-trigger${open ? " is-open" : ""}`}
        aria-expanded={open}
        aria-label={t.triggerLabel}
        onClick={() => setOpen((prev) => !prev)}
      >
        <HeadsetIcon className="zap-support-headset-sm" />
        <span className="zap-support-trigger__label">{t.triggerLabel}</span>
        <svg aria-hidden="true" className="zap-support-chevron" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12.5l5-5 5 5" />
        </svg>
      </button>
    </div>
  );
}
