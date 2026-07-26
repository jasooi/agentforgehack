"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, SparklesIcon, XIcon, GlobeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const NAV = [
    { to: "/dashboard", label: t("nav.dashboard") },
    { to: "/campaign/new", label: t("nav.campaigns") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-canvas/85 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-crimson text-white shadow-button">
            <SparklesIcon className="h-4 w-4" />
          </span>
          <span className="font-jp text-base font-bold text-ink">
            {t("nav.brand")}
            <span className="ml-2 hidden text-[11px] font-medium uppercase tracking-widest text-ink/40 sm:inline">
              {t("nav.subtitle")}
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {NAV.map((item) => {
            const active = pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                href={item.to}
                className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-crimson-soft text-crimson"
                    : "text-ink/70 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Language Toggle */}
          <div className="ml-2 flex items-center rounded-xl border border-black/10 bg-canvas p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`rounded-lg px-2.5 py-1 transition-all ${
                language === "en"
                  ? "bg-crimson text-white shadow-sm"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("ja")}
              className={`rounded-lg px-2.5 py-1 transition-all ${
                language === "ja"
                  ? "bg-crimson text-white shadow-sm"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              日本語
            </button>
          </div>

          <Link href="/campaign/new" className="ml-2">
            <Button>{t("nav.newCampaign")}</Button>
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {/* Mobile Language Toggle */}
          <div className="flex items-center rounded-xl border border-black/10 bg-canvas p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`rounded-lg px-2 py-1 ${
                language === "en" ? "bg-crimson text-white" : "text-ink/60"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("ja")}
              className={`rounded-lg px-2 py-1 ${
                language === "ja" ? "bg-crimson text-white" : "text-ink/60"
              }`}
            >
              JA
            </button>
          </div>

          <button
            className="rounded-lg p-2 text-ink/70 hover:bg-black/[0.04]"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-black/[0.06] bg-canvas px-4 py-3 md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.to}
              href={item.to}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink/80 hover:bg-black/[0.04]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/campaign/new"
            onClick={() => setOpen(false)}
            className="mt-2 block"
          >
            <Button className="w-full">{t("nav.newCampaign")}</Button>
          </Link>
        </div>
      )}
    </header>
  );
}
