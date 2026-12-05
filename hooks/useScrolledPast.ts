"use client";

import { useEffect, useState } from "react";

export function useScrolledPast(threshold = 160): boolean {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const update = () => {
      setPast(window.innerWidth >= 640 || window.scrollY > threshold);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [threshold]);

  return past;
}
