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
  CartWheelIcon,
} from "@/components/icons/TraditionalIcons";

export function MobileBottomNav() {
  const { lang } = useLanguage();
  const pathname = usePathname();
  const t = TRANSLATIONS[lang];

  const items = [
    { href: "/races", label: t.nav.races, Icon: TrackFlagIcon },
    { href: "/regions", label: t.nav.regions, Icon: MapPinLankaIcon },
    { href: "/exchange", label: t.nav.exchange, Icon: BullHeadIcon },
    { href: "/heritage", label: t.nav.heritage, Icon: CartWheelIcon },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-cream/95 backdrop-blur-md border-t border-border-warm shadow-[0_-4px_16px_rgba(30,24,19,0.08)]"
    >
      <div className="grid grid-cols-4 h-16">
        {items.map(({ href, label, Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                active
                  ? "text-crimson font-bold"
                  : "text-ink-muted hover:text-crimson"
              }`}
            >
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
