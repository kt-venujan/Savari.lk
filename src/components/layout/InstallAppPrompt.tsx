"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const VISITS_KEY = "savari_pwa_visits";
const SESSION_KEY = "savari_pwa_session_counted";
const DISMISSED_KEY = "savari_pwa_dismissed_at";
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

const COPY = {
  ta: {
    title: "சவாரி செயலியை நிறுவவும்",
    desc: "முகப்புத் திரையில் சேர்க்கவும்.",
    iosHint: "Share → Add to Home Screen",
    install: "நிறுவு",
    later: "பின்னர்",
  },
  si: {
    title: "සවාරි යෙදුම ස්ථාපනය",
    desc: "මුල් තිරයට එක් කරන්න.",
    iosHint: "Share → Add to Home Screen",
    install: "ස්ථාපනය",
    later: "පසුව",
  },
  en: {
    title: "Install Savari App",
    desc: "Add to your home screen.",
    iosHint: "Share → Add to Home Screen",
    install: "Install",
    later: "Later",
  },
};

export function InstallAppPrompt() {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isIos, setIsIos] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Desktop users: normal website access (no prompt)
    if (window.innerWidth >= 768) return;

    // 2. Already installed in standalone mode: don't show
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (isStandalone) return;

    // 3. If dismissed within the last 7 days: don't show
    try {
      const dismissedAt = Number(localStorage.getItem(DISMISSED_KEY) || "0");
      if (dismissedAt && Date.now() - dismissedAt < SEVEN_DAYS_MS) return;
    } catch {
      return;
    }

    // Detect iOS Safari
    const ua = window.navigator.userAgent.toLowerCase();
    const iosDevice = /iphone|ipad|ipod/.test(ua);
    setIsIos(iosDevice);

    // 4. Count visits once per session
    let visits = 1;
    try {
      visits = Number(localStorage.getItem(VISITS_KEY) || "0");
      if (!sessionStorage.getItem(SESSION_KEY)) {
        visits += 1;
        localStorage.setItem(VISITS_KEY, String(visits));
        sessionStorage.setItem(SESSION_KEY, "1");
      }
    } catch {
      // ignore storage errors
    }

    // Listen for Android Chrome's native install event
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstall);

    // 5. Timing rules:
    // - After 3+ visits: gentle reminder after 5 seconds
    // - First / early visits: allow normal browsing, suggest after 30 seconds
    const delayMs = visits >= 3 ? 5000 : 30000;
    const timer = setTimeout(() => {
      setVisible(true);
    }, delayMs);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
    };
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(DISMISSED_KEY, String(Date.now()));
    } catch {
      // ignore storage errors
    }
  };

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      setVisible(false);
    } else {
      handleDismiss();
    }
  };

  if (!visible) return null;

  const t = COPY[lang];

  return (
    <div
      role="dialog"
      aria-label={t.title}
      className="md:hidden fixed bottom-20 inset-x-3 z-50 bg-cream border border-brass/70 rounded-md shadow-xl p-4"
    >
      <div className="flex items-start gap-3">
        <Image
          src="/images/Favicon.png"
          alt="Savari"
          width={44}
          height={44}
          className="w-11 h-11 rounded-md object-contain bg-parchment p-1 border border-border-warm shrink-0"
        />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-ink leading-snug">{t.title}</p>
          <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">
            {isIos && !deferredPrompt ? t.iosHint : t.desc}
          </p>

          <div className="flex items-center gap-2 mt-3">
            {!isIos || deferredPrompt ? (
              <button
                type="button"
                onClick={handleInstall}
                className="bg-crimson hover:bg-crimson-dark text-white text-xs font-bold px-4 py-2 rounded-sm cursor-pointer transition-colors"
              >
                {t.install}
              </button>
            ) : null}
            <button
              type="button"
              onClick={handleDismiss}
              className="bg-linen hover:bg-border-warm text-ink-muted text-xs font-semibold px-3 py-2 rounded-sm border border-border-warm cursor-pointer transition-colors"
            >
              {t.later}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
