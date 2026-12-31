"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";

export function Footer() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-ink text-parchment border-t-4 border-brass">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-3 mb-3.5">
              <Image
                src="/images/logo.png"
                alt={`${t.brandName} Logo`}
                width={170}
                height={54}
                className="h-12 w-auto object-contain bg-white/95 rounded-sm px-2 py-1 shrink-0"
              />
              <div>
                <span className="block font-serif text-xl font-bold text-cream">
                  {t.brandName}
                </span>
                <span className="block text-xs text-parchment/70">
                  சவாரி · සවාරි · Savari
                </span>
              </div>
            </Link>
            <p className="text-sm text-parchment/75 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-brass-light mb-3.5">
              {t.footer.platformHeading}
            </h4>
            <ul className="space-y-2.5 text-sm text-parchment/80">
              <li>
                <Link href="/races" className="hover:text-cream transition-colors">
                  {t.nav.races}
                </Link>
              </li>
              <li>
                <Link href="/regions" className="hover:text-cream transition-colors">
                  {t.nav.regions}
                </Link>
              </li>
              <li>
                <Link href="/exchange" className="hover:text-cream transition-colors">
                  {t.nav.exchange}
                </Link>
              </li>
              <li>
                <Link href="/heritage" className="hover:text-cream transition-colors">
                  {t.nav.heritage}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-brass-light mb-3.5">
              {t.footer.submitHeading}
            </h4>
            <p className="text-sm text-parchment/75 leading-relaxed mb-3">
              {t.footer.submitBody}
            </p>
            <p className="text-xs text-brass-light font-medium">
              {t.footer.registryDesk}
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-parchment/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-parchment/60 text-center sm:text-left">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <p>{t.footer.bottomNote}</p>
        </div>
      </div>
    </footer>
  );
}
