"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { EyeIcon, EyeOffIcon, LockIcon } from "lucide-react";
import {
  CURRENCIES,
  CurrencyCode,
  HERO_METRICS,
  SHOWCASE_ACCOUNTS,
  formatMoneyFromEurCents,
} from "@/lib/monolith-data";
import { cn } from "@/lib/utils";

const CURRENCY_KEYS: CurrencyCode[] = ["EUR", "USD", "GBP", "DKK"];

const ALLOCATION_SEGMENTS = [
  { id: "Operating", pct: 52, colorClass: "bg-[var(--accent-emerald)]" },
  { id: "Cushion Fund", pct: 20, colorClass: "bg-[var(--accent-sky)]" },
  { id: "Investments", pct: 28, colorClass: "bg-foreground/70" },
] as const;

export function HeroOverviewDemo() {
  const [currency, setCurrency] = useState<CurrencyCode>("EUR");
  const [privacyBlur, setPrivacyBlur] = useState(false);
  const [activeRole, setActiveRole] = useState<string | null>(null);

  const blurClass = privacyBlur ? "privacy-blur" : "";

  return (
    <div
      aria-label="Interactive Monolith workspace preview"
      className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
    >
      {/* Workspace Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <LockIcon className="size-3.5 text-[var(--accent-emerald-text)]" aria-hidden="true" />
          <span className="text-sm font-medium text-foreground">Overview</span>
          <span className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
            AES-256-GCM
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Display currency"
            className="inline-flex items-center rounded-lg border border-border bg-background/70 p-0.5"
          >
            {CURRENCY_KEYS.map((code) => {
              const selected = currency === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  aria-pressed={selected}
                  className={cn(
                    "relative min-h-[30px] rounded-md px-2.5 font-mono text-xs font-medium transition-colors duration-150",
                    selected
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId="hero-currency-pill"
                      transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                      className="absolute inset-0 rounded-md border border-border bg-card shadow-xs"
                    />
                  ) : null}
                  <span className="relative z-10">{code}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setPrivacyBlur((prev) => !prev)}
            aria-pressed={privacyBlur}
            aria-label={privacyBlur ? "Show balances" : "Blur balances"}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97]",
              privacyBlur
                ? "border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald-text)]"
                : "border-border bg-background/70 text-muted-foreground hover:text-foreground"
            )}
          >
            {privacyBlur ? (
              <EyeOffIcon className="size-3.5" />
            ) : (
              <EyeIcon className="size-3.5" />
            )}
            <span className="hidden sm:inline">
              {privacyBlur ? "Blurred" : "Privacy"}
            </span>
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-3 divide-x divide-border border-b border-border">
        <div className="px-4 py-4 sm:px-5">
          <p className="text-xs text-muted-foreground">Net worth</p>
          <p
            className={cn(
              "mt-1 font-mono text-lg font-semibold tracking-tight text-foreground tabular-nums sm:text-2xl",
              blurClass
            )}
          >
            {formatMoneyFromEurCents(HERO_METRICS.netWorthEurCents, currency)}
          </p>
        </div>

        <div className="px-4 py-4 sm:px-5">
          <p className="text-xs text-muted-foreground">Monthly inflow</p>
          <p
            className={cn(
              "mt-1 font-mono text-lg font-semibold tracking-tight text-foreground tabular-nums sm:text-2xl",
              blurClass
            )}
          >
            {formatMoneyFromEurCents(
              HERO_METRICS.monthlyInflowEurCents,
              currency
            )}
          </p>
        </div>

        <div className="px-4 py-4 sm:px-5">
          <p className="text-xs text-muted-foreground">Savings rate</p>
          <p
            className={cn(
              "mt-1 font-mono text-lg font-semibold tracking-tight text-[var(--accent-emerald-text)] tabular-nums sm:text-2xl",
              blurClass
            )}
          >
            {HERO_METRICS.savingsRatePct}%
          </p>
        </div>
      </div>

      {/* Income Allocation Bar */}
      <div className="border-b border-border px-4 py-4 sm:px-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-foreground">Income allocation</span>
          <span className="font-mono text-muted-foreground tabular-nums">
            ECB FX {CURRENCIES[currency].rateFromEur.toFixed(3)} / EUR
          </span>
        </div>

        <div
          className="mt-2.5 flex h-2.5 w-full overflow-hidden rounded-full bg-muted"
          role="group"
          aria-label="Income allocation breakdown"
        >
          {ALLOCATION_SEGMENTS.map((seg) => (
            <button
              key={seg.id}
              type="button"
              onMouseEnter={() => setActiveRole(seg.id)}
              onMouseLeave={() => setActiveRole(null)}
              onFocus={() => setActiveRole(seg.id)}
              onBlur={() => setActiveRole(null)}
              aria-label={`${seg.id}: ${seg.pct}%`}
              style={{ width: `${seg.pct}%` }}
              className={cn(
                "h-full transition-opacity duration-150 first:rounded-l-full last:rounded-r-full",
                seg.colorClass,
                activeRole && activeRole !== seg.id ? "opacity-35" : "opacity-100"
              )}
            />
          ))}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
          {ALLOCATION_SEGMENTS.map((seg) => (
            <div
              key={seg.id}
              className={cn(
                "flex items-center gap-1.5 transition-colors",
                activeRole === seg.id ? "text-foreground font-medium" : ""
              )}
            >
              <span className={cn("size-2 rounded-xs", seg.colorClass)} aria-hidden="true" />
              <span>{seg.id}</span>
              <span className="font-mono tabular-nums">{seg.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Accounts Table */}
      <div className="divide-y divide-border">
        {SHOWCASE_ACCOUNTS.map((account) => {
          const highlighted = activeRole === account.role;
          return (
            <div
              key={account.id}
              className={cn(
                "flex items-center justify-between gap-3 px-4 py-3 transition-colors duration-150 sm:px-5",
                highlighted ? "bg-muted/60" : "bg-transparent"
              )}
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {account.name}
                </p>
                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{account.role}</span>
                  <span className="text-border" aria-hidden="true">/</span>
                  <span>{account.lastSync}</span>
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p
                  className={cn(
                    "font-mono text-sm font-medium text-foreground tabular-nums",
                    blurClass
                  )}
                >
                  {formatMoneyFromEurCents(account.balanceEurCents, currency)}
                </p>
                <p className="font-mono text-[11px] text-muted-foreground tabular-nums">
                  {account.allocationShare}% share
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
