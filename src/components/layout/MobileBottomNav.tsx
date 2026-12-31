"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import {
  TrackFlagIcon,
  MapPinLankaIcon,
  BullHeadIcon,
} from "@/components/icons/TraditionalIcons";

function HomeIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M3 10.5 12 3l9 7.5M5 9.5V20h5v-5h4v5h5V9.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const HOME_LABEL = {
  ta: "முகப்பு",
  si: "මුල් පිටුව",
  en: "Home",
};

const SOON_LABEL = {
  ta: "விரைவில்",
  si: "ළඟදීම",
  en: "Soon",
};

export function MobileBottomNav() {
  const { lang } = useLanguage();
  const pathname = usePathname();
  const t = TRANSLATIONS[lang];

  const items = [
    { href: "/", label: HOME_LABEL[lang], Icon: HomeIcon, soon: false },
    { href: "/races", label: t.nav.races, Icon: TrackFlagIcon, soon: false },
    { href: "/regions", label: t.nav.regions, Icon: MapPinLankaIcon, soon: false },
    { href: "/exchange", label: t.nav.exchange, Icon: BullHeadIcon, soon: true },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-cream/95 backdrop-blur-md border-t border-border-warm shadow-[0_-4px_16px_rgba(30,24,19,0.08)]"
    >
      <div className="grid grid-cols-4 h-16">
        {items.map(({ href, label, Icon, soon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`relative flex flex-col items-center justify-center gap-1 transition-colors ${
                active
                  ? "text-crimson font-bold"
                  : "text-ink-muted hover:text-crimson"
              }`}
            >
              {soon && (
                <span className="absolute top-1 right-2 bg-brass text-ink text-[9px] font-bold leading-none px-1.5 py-0.5 rounded-full">
                  {SOON_LABEL[lang]}
                </span>
              )}
              <Icon className="w-5 h-5" />
              <span className="text-[11px] font-semibold leading-none">
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
