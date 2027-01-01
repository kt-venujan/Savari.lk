"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useLanguage, Lang } from "@/context/LanguageContext";
import { useRaces } from "@/context/RacesContext";
import { TRANSLATIONS } from "@/data/translations";

const LANG_OPTIONS: Array<{ code: Lang; label: string }> = [
  { code: "ta", label: "தமிழ்" },
  { code: "si", label: "සිංහල" },
  { code: "en", label: "English" },
];

export function Navbar() {
  const { lang, setLang } = useLanguage();
  const { races } = useRaces();
  const pathname = usePathname();
  const router = useRouter();
  const t = TRANSLATIONS[lang];
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const syncAuth = () => {
      try {
        setIsLoggedIn(Boolean(localStorage.getItem("savari_organizer_auth_v1")));
      } catch {
        setIsLoggedIn(false);
      }
    };
    syncAuth();
    window.addEventListener("storage", syncAuth);
    window.addEventListener("savari-auth-change", syncAuth);
    return () => {
      window.removeEventListener("storage", syncAuth);
      window.removeEventListener("savari-auth-change", syncAuth);
    };
  }, [pathname]);

  const handleSignOut = () => {
    try {
      localStorage.removeItem("savari_organizer_auth_v1");
    } catch {
      // ignore storage errors
    }
    setIsLoggedIn(false);
    window.dispatchEvent(new Event("savari-auth-change"));
    router.push("/");
  };

  const liveItems = races
    .filter((r) => r.statusKey === "live")
    .map((r) => ({
      id: r.id,
      text: `${lang === "ta" ? r.titleTa : lang === "si" ? r.titleSi : r.titleEn} — ${r.district}`,
    }));

  const baseLiveItems =
    liveItems.length > 0
      ? liveItems
      : [{ id: "default", text: t.liveTicker }];

  // Repeat enough times so each half of the marquee is always wider than wide desktop screens
  const repeatCount = Math.max(2, Math.ceil(6 / baseLiveItems.length));
  const tickerItems = Array.from({ length: repeatCount }, (_, rIdx) =>
    baseLiveItems.map((item) => ({ ...item, uid: `${rIdx}-${item.id}` }))
  ).flat();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/races?q=${encodeURIComponent(q)}` : "/races");
  };

  const [today, setToday] = useState("");

  useEffect(() => {
    const updateDate = () => {
      const now = new Date();
      setToday(
        now.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      );
    };
    updateDate();
    const timer = setInterval(updateDate, 60 * 60 * 1000);
    return () => clearInterval(timer);
  }, []);

  const navLinks = [
    { href: "/races", label: t.nav.races },
    { href: "/regions", label: t.nav.regions },
    { href: "/exchange", label: t.nav.exchange },
    { href: "/heritage", label: t.nav.heritage },
    { href: "/exchange#waitlist", label: t.nav.waitlistCta },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-border-warm shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      {/* Row 1: Classic 3-column Sri Lankan portal masthead */}
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3.5 min-h-[68px] sm:min-h-[96px] flex items-center">
        <div className="grid grid-cols-3 items-center gap-2 sm:gap-4 w-full">
          {/* Left: Date + Language switcher */}
          <div className="flex flex-col items-start gap-1 min-w-0">
            <span className="hidden sm:block text-xs font-medium text-ink-muted">
              {today}
            </span>
            <div
              role="group"
              aria-label="Language selection"
              className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] sm:text-xs font-medium text-ink-muted"
            >
              {LANG_OPTIONS.map((opt, idx) => {
                const active = lang === opt.code;
                return (
                  <React.Fragment key={opt.code}>
                    {idx > 0 && (
                      <span className="text-border-warm select-none" aria-hidden="true">
                        |
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setLang(opt.code)}
                      className={`cursor-pointer transition-colors ${
                        active
                          ? "text-crimson font-bold"
                          : "hover:text-crimson text-ink-muted"
                      }`}
                    >
                      {opt.label}
                    </button>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Center: Brand Logo */}
          <div className="flex justify-center">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/images/logo.png"
                alt={`${t.brandName} Logo`}
                width={220}
                height={72}
                priority
                className="h-12 sm:h-16 md:h-[72px] w-auto object-contain"
              />
            </Link>
          </div>

          {/* Right: Social icons + Search & Sign In / Waitlist */}
          <div className="flex flex-col items-end gap-1.5">
            <div className="hidden sm:flex items-center gap-2.5 text-ink-muted">
              <a href="#races" aria-label="Facebook" className="hover:text-crimson transition-colors">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.89h-2.34v6.99C18.34 21.12 22 16.99 22 12z" />
                </svg>
              </a>
              <a href="#races" aria-label="YouTube" className="hover:text-crimson transition-colors">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49A2.75 2.75 0 0 0 2.42 7.2 28.9 28.9 0 0 0 2 12a28.9 28.9 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95A28.9 28.9 0 0 0 22 12a28.9 28.9 0 0 0-.42-4.81ZM10 15.02V8.98L15.2 12 10 15.02Z" />
                </svg>
              </a>
              <a href="#races" aria-label="Instagram" className="hover:text-crimson transition-colors">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.7.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32Zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" />
                </svg>
              </a>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <form
                onSubmit={handleSearch}
                className="hidden sm:inline-flex items-center bg-[#efefef] focus-within:ring-1 focus-within:ring-crimson rounded-sm px-2.5 py-1.5 gap-1.5"
              >
                <svg className="w-3.5 h-3.5 text-ink-muted shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" strokeLinecap="round" />
                </svg>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search races / location..."
                  className="bg-transparent text-xs text-ink placeholder:text-ink-muted focus:outline-none w-32 md:w-40"
                />
              </form>
              {isLoggedIn ? (
                <button
                  type="button"
                  onClick={handleSignOut}
                  aria-label="Sign Out"
                  title="Sign Out"
                  className="inline-flex items-center justify-center p-1 text-ink hover:text-[#b82210] transition-colors cursor-pointer"
                >
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              ) : (
                <Link
                  href="/admin"
                  aria-label="Organizer Admin Sign In"
                  title="Organizer Admin Sign In"
                  className="inline-flex items-center justify-center p-1 text-ink hover:text-crimson transition-colors"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" strokeLinecap="round" />
                  </svg>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Clean horizontal category navigation strip (desktop/tablet only) */}
      <nav className="hidden md:block border-t border-border-warm bg-white">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 flex items-center justify-between h-10 sm:h-11 overflow-x-auto no-scrollbar">
          <Link
            href="/"
            aria-label="Home"
            className={`shrink-0 transition-colors ${
              pathname === "/" ? "text-crimson" : "text-ink hover:text-crimson"
            }`}
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 3 2 11h3v9h6v-6h2v6h6v-9h3L12 3Z" />
            </svg>
          </Link>

          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors py-2 border-b-2 ${
                  active
                    ? "text-crimson border-crimson"
                    : "text-ink border-transparent hover:text-crimson"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Row 3: Full-width Seamless Running Live Race Ticker */}
      <div className="border-t border-border-warm bg-[#fafafa] overflow-hidden h-8 flex items-center w-full">
        <div className="w-full overflow-hidden">
          <div className="animate-ticker items-center text-xs font-semibold text-[#b82210]">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex items-center gap-12 shrink-0 pr-12"
                aria-hidden={dup === 1}
              >
                {tickerItems.map((item) => (
                  <Link
                    key={`${dup}-${item.uid}`}
                    href={item.id === "default" ? "/races" : `/races/${item.id}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap hover:underline"
                  >
                    <svg className="w-3.5 h-3.5 shrink-0 fill-[#b82210]" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
                    </svg>
                    <span>{item.text}</span>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
