"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, SparklesIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV = [
  { to: "/dashboard", jp: "ダッシュボード", en: "Dashboard" },
  { to: "/campaign/new", jp: "キャンペーン作成", en: "Campaigns" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-canvas/85 backdrop-blur-md">
      <nav
        aria-label="メインナビゲーション"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-crimson text-white shadow-button">
            <SparklesIcon className="h-4 w-4" />
          </span>
          <span className="font-jp text-base font-bold text-ink">
            市場別キャンペーン
            <span className="ml-2 hidden text-[11px] font-medium uppercase tracking-widest text-ink/40 sm:inline">
              Campaign Agent
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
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
                {item.jp}
              </Link>
            );
          })}
          <Link href="/campaign/new" className="ml-2">
            <Button>新規キャンペーン</Button>
          </Link>
        </div>

        <button
          className="rounded-lg p-2 text-ink/70 hover:bg-black/[0.04] md:hidden"
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <XIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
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
              {item.jp}{" "}
              <span className="text-xs text-ink/40">{item.en}</span>
            </Link>
          ))}
          <Link
            href="/campaign/new"
            onClick={() => setOpen(false)}
            className="mt-2 block"
          >
            <Button className="w-full">新規キャンペーン</Button>
          </Link>
        </div>
      )}
    </header>
  );
}
