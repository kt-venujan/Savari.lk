"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function TopProgressBar() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(true);
    setProgress(25);

    const t1 = setTimeout(() => setProgress(70), 90);
    const t2 = setTimeout(() => setProgress(100), 220);
    const t3 = setTimeout(() => {
      setActive(false);
      setProgress(0);
    }, 450);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [pathname]);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-[90] h-[3px] bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-[#e5a900] shadow-[0_0_8px_rgba(229,169,0,0.7)] transition-all duration-200 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
