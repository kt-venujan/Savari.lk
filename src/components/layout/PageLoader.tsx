"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

export function PageLoader() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    try {
      const seen = sessionStorage.getItem("savari_splash_seen");
      if (seen) return;
      sessionStorage.setItem("savari_splash_seen", "1");
      setVisible(true);

      const fadeTimer = setTimeout(() => setFading(true), 850);
      const hideTimer = setTimeout(() => setVisible(false), 1200);
      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(hideTimer);
      };
    } catch {
      // ignore storage errors
    }
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#f8f7f3] flex flex-col items-center justify-center transition-opacity duration-350 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-5 px-6">
        <Image
          src="/images/logo.png"
          alt="சவாரி"
          width={220}
          height={72}
          priority
          className="h-16 sm:h-20 w-auto object-contain"
        />
        <div className="w-44 h-1.5 bg-[#e5dcc7] rounded-full overflow-hidden">
          <div className="h-full bg-[#e5a900] rounded-full animate-[splash-bar_0.85s_ease-in-out_forwards]" />
        </div>
      </div>
    </div>
  );
}
