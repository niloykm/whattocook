"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Flag,
  ExternalLink,
  Github,
  Linkedin,
  Twitter,
  X,
  Plus,
} from "lucide-react";
import {
  BACKDROP_VARIANTS,
  INSTANT,
  MICRO,
  getVariants,
  useSafeReducedMotion,
} from "@/lib/motion";
import { useModalEffects } from "@/lib/scrollLock";

export default function MovableLinkButton({
  href = "https://niloykm.vercel.app",
  label = "Portfolio",
}: {
  href?: string;
  label?: string;
}) {
  const key = "wtc_movable_github_v2";
  const ref = useRef<HTMLButtonElement | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [size, setSize] = useState<number>(52);
  const sizeRef = useRef<number>(52);
  const [zIndexState, setZIndexState] = useState<number>(35);
  const dragRef = useRef<{
    dragging: boolean;
    moved: boolean;
    offsetX: number;
    offsetY: number;
  }>({ dragging: false, moved: false, offsetX: 0, offsetY: 0 });
  const posRef = useRef<{ x: number; y: number } | null>(null);
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [anchorSide, setAnchorSide] = useState<"left" | "right">("left");
  const rafRef = useRef<number | null>(null);
  const router = useRouter();
  const revealed = true;
  const reduced = useSafeReducedMotion();

  useModalEffects({
    isOpen: showMenu,
    onClose: () => setShowMenu(false),
    containerRef: menuRef,
    lockScroll: true,
    trapFocus: true,
  });

  useEffect(() => {
    // run only on client
    const winW = window.innerWidth || 800;
    const winH = window.innerHeight || 600;
    const isMobile = winW < 640;
    const btnSize = isMobile ? 44 : 52;
    sizeRef.current = btnSize;
    setSize(btnSize);

    const clampPos = (p: { x: number; y: number }, s: number, w: number, h: number) => ({
      x: Math.min(Math.max(12, p.x), Math.max(12, w - s - 12)),
      y: Math.min(Math.max(12, p.y), Math.max(12, h - s - 12)),
    });

    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = clampPos(JSON.parse(raw), btnSize, winW, winH);
        setPos(parsed);
        posRef.current = parsed;
        setAnchorSide(parsed.x + btnSize / 2 < winW / 2 ? "left" : "right");
      } else if (isMobile) {
        // Anchor on bottom-left so bottom-right remains clear for ChatBot & CookingTracker
        const initial = {
          x: 12,
          y: Math.max(12, winH - 12 - btnSize),
        };
        setPos(initial);
        posRef.current = initial;
        setAnchorSide("left");
      } else {
        const margin = 16;
        const initial = {
          x: margin,
          y: Math.max(margin, winH - btnSize - 20),
        };
        setPos(initial);
        posRef.current = initial;
        setAnchorSide("left");
      }
    } catch (e) {
      const fallback = { x: 16, y: 20 };
      setPos(fallback);
      posRef.current = fallback;
      setAnchorSide("left");
    }

    const onResize = () => {
      const w = window.innerWidth || 800;
      const h = window.innerHeight || 600;
      const s = w < 640 ? 44 : 52;
      sizeRef.current = s;
      setSize(s);
      if (posRef.current) {
        const clamped = clampPos(posRef.current, s, w, h);
        posRef.current = clamped;
        setPos(clamped);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // apply transform when pos state changes (non-dragging)
  useEffect(() => {
    if (!pos || !ref.current) return;
    // use transform for smoothness
    ref.current.style.left = "0px";
    ref.current.style.top = "0px";
    ref.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
  }, [pos]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!dragRef.current.dragging) return;
      const rawX = e.clientX - dragRef.current.offsetX;
      const rawY = e.clientY - dragRef.current.offsetY;
      // clamp to viewport so the button stays visible while dragging
      const winW = window.innerWidth || 800;
      const winH = window.innerHeight || 600;
      const btnW = sizeRef.current;
      const margin = 8;
      const x = Math.min(Math.max(margin, rawX), winW - btnW - margin);
      const y = Math.min(Math.max(margin, rawY), winH - btnW - margin);
      const next = { x, y };
      // mark as moved when user drags more than a few pixels
      if (!dragRef.current.moved) {
        const dx = Math.abs((posRef.current?.x || 0) - x);
        const dy = Math.abs((posRef.current?.y || 0) - y);
        if (dx > 4 || dy > 4) dragRef.current.moved = true;
      }
      posRef.current = next;

      // apply transform directly for smooth updates (no rerender)
      if (ref.current) {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => {
          ref.current!.style.transform = `translate3d(${next.x}px, ${next.y}px, 0)`;
        });
      }
    };
    const onUp = () => {
      if (dragRef.current.dragging) {
        dragRef.current.dragging = false;
        try {
          if (posRef.current) {
            // snap to left or right edge when released
            const btnW = sizeRef.current; // match actual button size
            const margin = 12;
            const winW = window.innerWidth || 800;
            const cur = { ...posRef.current };
            const centerX = cur.x + btnW / 2;
            if (centerX < winW / 2) {
              cur.x = margin;
              setAnchorSide("left");
            } else {
              cur.x = Math.max(margin, winW - btnW - margin);
              setAnchorSide("right");
            }
            // clamp vertical position
            const winH = window.innerHeight || 600;
            cur.y = Math.min(Math.max(12, cur.y), winH - btnW - 12);
            posRef.current = cur;
            // update state once on release for reactivity
            setPos(cur);
            // ensure final transform applied
            if (ref.current)
              ref.current.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0)`;
            localStorage.setItem(key, JSON.stringify(cur));
          }
        } catch (e) {}
      }
      // restore z-index after interaction
      setZIndexState(35);
    };
    if (typeof window !== "undefined") {
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    e.stopPropagation();
    setZIndexState(99999);
    const rect = el.getBoundingClientRect();
    dragRef.current.dragging = true;
    dragRef.current.moved = false;
    dragRef.current.offsetX = e.clientX - rect.left;
    dragRef.current.offsetY = e.clientY - rect.top;
    try {
      // capture pointer on the actual button element
      el.setPointerCapture?.(e.pointerId);
    } catch (_) {}
  };

  const onClick = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    try {
      // ignore click if the user dragged the button
      if (dragRef.current.moved) {
        dragRef.current.moved = false;
        return;
      }

      // toggle menu instead of redirecting
      setShowMenu((s) => !s);
    } catch (_) {}
  };

  if (!pos) return null;

  return (
    <>
      <button
        ref={ref}
        onPointerDown={onPointerDown}
        onClick={onClick}
        title={label}
        aria-label={label}
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          zIndex: zIndexState,
          width: size,
          height: size,
          pointerEvents: "auto",
          touchAction: "none",
          willChange: "transform",
          opacity: revealed ? 1 : 0,
          visibility: revealed ? "visible" : "hidden",
          transition: "opacity 200ms",
        }}
        className="bg-white/80 backdrop-blur-xl text-slate-800 rounded-full shadow-xl hover:shadow-2xl hover:bg-white active:scale-95 transition-transform duration-150 hidden md:flex items-center justify-center p-0 overflow-hidden group border border-white/50"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <img
          src="/favicon.png"
          alt="menu"
          draggable={false}
          className="w-7 h-7 object-contain relative z-10 transition-transform group-hover:scale-110"
        />
      </button>

      <AnimatePresence mode="wait">
        {showMenu && (
          <div className="fixed inset-0 z-[99998]">
            <motion.div
              key="movable-menu-backdrop"
              variants={getVariants(BACKDROP_VARIANTS, reduced)}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute inset-0 bg-stone-950/30 backdrop-blur-sm"
              onMouseDown={() => setShowMenu(false)}
            />

            {/* Anchored menu positioned near the button */}
            <motion.div
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label="Quick navigation menu"
              ref={menuRef}
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
              transition={reduced ? INSTANT : MICRO}
              onMouseDown={(e) => e.stopPropagation()}
              style={(function () {
                const size = 320;
                const btnW = 52;
                const gap = 20;
                if (!pos)
                  return {
                    position: "fixed",
                    left: 16,
                    top: 16,
                  } as React.CSSProperties;
                const winW =
                  typeof window !== "undefined" ? window.innerWidth : 800;
                const winH =
                  typeof window !== "undefined" ? window.innerHeight : 600;

                // Position logic to stay within viewport
                let top = pos.y - size / 2 + btnW / 2;
                let left =
                  anchorSide === "left"
                    ? pos.x + btnW + gap
                    : pos.x - size - gap;

                top = Math.max(16, Math.min(top, winH - size - 16));
                left = Math.max(16, Math.min(left, winW - size - 16));

                return {
                  position: "fixed",
                  left,
                  top,
                  width: size,
                  height: size,
                } as React.CSSProperties;
              })()}
              className="relative z-[99999] bg-white/40 backdrop-blur-[32px] backdrop-saturate-[180%] rounded-full shadow-[0_40px_100px_rgba(0,0,0,0.12)] border border-white/40 flex items-center justify-center p-0 overflow-visible"
            >
              <div className="relative w-full h-full flex items-center justify-center">
                {/* 1. HOME - Top */}
                <button
                  type="button"
                  aria-label="Go to Home"
                  onClick={() => {
                    setShowMenu(false);
                    router.push("/");
                  }}
                  className="absolute transition-transform duration-200 hover:scale-110 active:scale-95 shadow-md rounded-full group"
                  style={{ transform: "translate(0px, -100px)" }}
                >
                  <div className="w-14 h-14 rounded-full bg-stone-100 text-stone-900 flex items-center justify-center border border-stone-200">
                    <Home size={24} strokeWidth={2.2} />
                  </div>
                </button>

                {/* 2. REQUEST RECIPE - Top Right */}
                <button
                  type="button"
                  aria-label="Submit a Recipe Request"
                  onClick={() => {
                    setShowMenu(false);
                    router.push("/request-recipe/submit");
                  }}
                  className="absolute transition-transform duration-200 hover:scale-110 active:scale-95 shadow-md rounded-full"
                  style={{ transform: "translate(86.6px, -50px)" }}
                >
                  <div className="w-14 h-14 rounded-full bg-orange-50 text-orange-700 flex items-center justify-center border border-orange-200">
                    <Flag size={24} strokeWidth={2.2} />
                  </div>
                </button>

                {/* 3. GITHUB - Bottom Right */}
                <a
                  href="https://github.com/niloykm"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="absolute transition-transform duration-200 hover:scale-110 active:scale-95 shadow-md rounded-full"
                  style={{ transform: "translate(86.6px, 50px)" }}
                >
                  <div className="w-14 h-14 rounded-full bg-stone-900 text-white flex items-center justify-center border border-stone-700">
                    <Github size={24} strokeWidth={2} />
                  </div>
                </a>

                {/* 4. PORTFOLIO - Bottom */}
                <a
                  href="https://niloykm.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Creator portfolio"
                  className="absolute transition-transform duration-200 hover:scale-110 active:scale-95 shadow-md rounded-full"
                  style={{ transform: "translate(0px, 100px)" }}
                >
                  <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center border border-stone-200 overflow-hidden p-3">
                    <img
                      src="/favicon.png"
                      alt="portfolio"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </a>

                {/* 5. LINKEDIN - Bottom Left */}
                <a
                  href="https://www.linkedin.com/in/niloykumarmohonta000/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="absolute transition-transform duration-200 hover:scale-110 active:scale-95 shadow-md rounded-full"
                  style={{ transform: "translate(-86.6px, 50px)" }}
                >
                  <div className="w-14 h-14 rounded-full bg-[#0A66C2] text-white flex items-center justify-center border border-white/20">
                    <Linkedin size={22} fill="currentColor" strokeWidth={0} />
                  </div>
                </a>

                {/* 6. X - Top Left */}
                <a
                  href="https://x.com/niloykmohonta"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X profile"
                  className="absolute transition-transform duration-200 hover:scale-110 active:scale-95 shadow-md rounded-full"
                  style={{ transform: "translate(-86.6px, -50px)" }}
                >
                  <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center border border-white/10">
                    <Twitter size={22} fill="currentColor" strokeWidth={0} />
                  </div>
                </a>

                {/* CENTRAL CLOSE BUTTON */}
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setShowMenu(false)}
                  className="absolute transition-transform duration-200 hover:scale-110 active:scale-95 group z-50 shadow-sm rounded-full"
                >
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-stone-600 group-hover:text-orange-700 border border-stone-200 transition-colors">
                    <X size={22} strokeWidth={2.5} />
                  </div>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
