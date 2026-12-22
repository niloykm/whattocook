"use client";

import React, { useEffect, useState } from "react";
import supabase from "@/lib/supabaseClient";
import Link from "next/link";
import { SignIn, Heart, ShoppingCart, User } from "@phosphor-icons/react";

type AuthButtonProps = {
  inline?: boolean;
};

export default function AuthButton({ inline }: AuthButtonProps) {
  const [user, setUser] = useState<any>(null);
  const [open, setOpen] = useState(false);
  const [supabaseAvailable, setSupabaseAvailable] = useState<boolean | null>(null);
  const [fallbackVisible, setFallbackVisible] = useState(false);
  const isDev = process.env.NODE_ENV !== "production";

  useEffect(() => {
    if (!supabase) {
      if (isDev) {
        const raw = localStorage.getItem("wtc_dev_user");
        if (raw) {
          try {
            setUser(JSON.parse(raw));
          } catch {}
        }
      }
      return;
    }

    let mounted = true;
    (async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (!mounted) return;
        setUser((data as any)?.session?.user ?? null);
      } catch {}
    })();

    (async () => {
      try {
        const res = await fetch("/api/auth/status");
        const j = await res.json();
        const available = !!j.available;
        if (!mounted) return;
        setSupabaseAvailable(available);
        if (!available) {
          try {
            supabase.auth.stopAutoRefresh();
          } catch {}
        }
      } catch {
        if (mounted) setSupabaseAvailable(false);
      }
    })();

    const { data: sub } = supabase.auth.onAuthStateChange(
      (_event: string, session: any) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      mounted = false;
      try {
        sub.subscription.unsubscribe();
      } catch {}
    };
  }, [isDev]);

  const signIn = async () => {
    if (!supabase) {
      if (isDev) {
        const fake = { email: "dev@local" };
        setUser(fake);
        try {
          localStorage.setItem("wtc_dev_user", JSON.stringify(fake));
        } catch {}
        return;
      }
      setFallbackVisible(true);
      return;
    }
    if (supabaseAvailable === false) {
      setFallbackVisible(true);
      return;
    }

    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.href },
    });
  };

  const signOut = async () => {
    if (!supabase) {
      if (isDev) {
        try {
          localStorage.removeItem("wtc_dev_user");
        } catch {}
        setUser(null);
        setOpen(false);
      }
      return;
    }
    await supabase.auth.signOut();
    setUser(null);
    setOpen(false);
  };

  if (inline) {
    return (
      <div className="relative">
        {!user ? (
          <button
            type="button"
            onClick={signIn}
            title="Sign in"
            aria-label="Sign in"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-ink-soft)] hover:text-[var(--color-terracotta-text)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-subtle)] active:scale-[0.97] transition-[transform,background-color,border-color,color] duration-150"
          >
            <SignIn size={18} weight="duotone" />
          </button>
        ) : (
          <Link
            href="/user"
            title="Profile"
            aria-label="Profile"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-ink)] hover:border-[var(--color-terracotta)] hover:bg-[var(--color-surface-subtle)] active:scale-[0.97] transition-[transform,background-color,border-color] duration-150"
          >
            <User size={18} weight="duotone" />
          </Link>
        )}
        {fallbackVisible && (
          <div className="absolute right-0 mt-2 w-60 p-3 bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl text-xs text-[var(--color-ink-soft)] shadow-lg z-50">
            <p className="font-semibold text-[var(--color-ink)]">
              Sign-in is temporarily unavailable.
            </p>
            <div className="mt-2 flex gap-2">
              {isDev && (
                <button
                  type="button"
                  onClick={() => {
                    const fake = { email: "dev@local" };
                    setUser(fake);
                    try {
                      localStorage.setItem("wtc_dev_user", JSON.stringify(fake));
                    } catch {}
                    setFallbackVisible(false);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-[var(--color-ink)] font-medium"
                >
                  Use local sign-in
                </button>
              )}
              <button
                type="button"
                onClick={() => setFallbackVisible(false)}
                className="px-2.5 py-1.5 rounded-lg bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-[var(--color-ink)] font-medium"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="fixed right-4 top-3 md:top-5 z-[130]">
      {!user ? (
        <div className="relative">
          <button
            type="button"
            onClick={signIn}
            title="Sign in"
            aria-label="Sign in"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-ink-soft)] shadow-md hover:text-[var(--color-terracotta-text)] hover:border-[var(--color-border-strong)] active:scale-[0.97] transition-[transform,background-color,border-color,color] duration-150"
          >
            <SignIn size={18} weight="duotone" />
          </button>
          {fallbackVisible && (
            <div className="absolute right-0 mt-2 w-60 p-3 bg-[var(--color-card)] rounded-xl shadow-xl border border-[var(--color-border)] text-xs text-[var(--color-ink-soft)]">
              <p className="font-semibold text-[var(--color-ink)]">
                Sign-in is temporarily unavailable.
              </p>
              <button
                type="button"
                onClick={() => setFallbackVisible(false)}
                className="mt-2 px-2.5 py-1 bg-[var(--color-surface-subtle)] rounded-md text-[var(--color-ink)]"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((s) => !s)}
            className="min-h-[44px] px-4 rounded-full flex items-center gap-2 bg-[var(--color-card)] shadow-md border border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-border-strong)] active:scale-[0.97] transition-[transform,border-color] duration-150"
          >
            <span className="text-sm font-semibold">{user.email?.split("@")[0]}</span>
          </button>
          {open && (
            <div className="absolute right-0 mt-2 w-56 bg-[var(--color-card)] rounded-2xl shadow-xl border border-[var(--color-border)] overflow-hidden">
              <div className="px-4 py-3 border-b border-[var(--color-border)]">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-ink-muted)] mb-1">
                  Account
                </p>
                <p className="text-sm font-semibold text-[var(--color-ink)] truncate">
                  {user.email}
                </p>
              </div>
              <Link
                href="/user"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[var(--color-ink-soft)] hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)] transition-colors"
              >
                <User size={16} weight="duotone" />
                Profile
              </Link>
              <Link
                href="/user/favorites"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[var(--color-ink-soft)] hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)] transition-colors"
              >
                <Heart size={16} weight="duotone" className="text-[var(--color-terracotta-text)]" />
                My Favorites
              </Link>
              <Link
                href="/user/wishlist"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[var(--color-ink-soft)] hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)] transition-colors"
              >
                <ShoppingCart size={16} weight="duotone" />
                My Wishlist
              </Link>
              <div className="h-px bg-[var(--color-border)] my-1" />
              <button
                type="button"
                onClick={signOut}
                className="w-full text-left px-4 py-3 text-sm font-medium text-[var(--color-ink-muted)] hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)] transition-colors"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
