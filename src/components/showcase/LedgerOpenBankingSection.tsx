"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRightIcon, GlobeIcon, RefreshCwIcon } from "lucide-react";
import {
  LEDGER_TRANSACTIONS,
  formatMoneyFromEurCents,
} from "@/lib/monolith-data";
import { cn } from "@/lib/utils";

type FilterType = "all" | "income" | "spending" | "transfer";

const FILTER_TABS: { id: FilterType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "income", label: "Income" },
  { id: "spending", label: "Spending" },
  { id: "transfer", label: "Transfers" },
];

export function LedgerOpenBankingSection() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [excludeTransfers, setExcludeTransfers] = useState(true);

  const visibleRows = useMemo(() => {
    return LEDGER_TRANSACTIONS.filter((tx) => {
      if (excludeTransfers && filter !== "transfer" && tx.type === "transfer") {
        return false;
      }
      if (filter === "all") return true;
      return tx.type === filter;
    });
  }, [filter, excludeTransfers]);

  const totals = useMemo(() => {
    let inflow = 0;
    let outflow = 0;
    for (const tx of visibleRows) {
      if (tx.amountEurCents > 0) inflow += tx.amountEurCents;
      if (tx.amountEurCents < 0) outflow += Math.abs(tx.amountEurCents);
    }
    return { inflow, outflow };
  }, [visibleRows]);

  return (
    <section
      aria-labelledby="ledger-heading"
      className="border-t border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Enable Banking & Sync Architecture */}
          <div className="min-w-0 flex flex-col gap-6 lg:col-span-5">
            <div>
              <h2
                id="ledger-heading"
                className="text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl"
              >
                Smart ledger with 31-country bank sync
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Reorganizing money between your own checking, Revolut, or
                savings accounts never inflates spending. Five-day cross-account
                pairing and spare-change roundup detection stay unified across
                bank sync, rules, and CSV imports.
              </p>
            </div>

            <div className="divide-y divide-border border-y border-border">
              <div className="flex items-start gap-3.5 py-4">
                <GlobeIcon
                  className="mt-0.5 size-4 shrink-0 text-[var(--accent-emerald-text)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    31 EEA countries and the UK via Enable Banking
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Authorize European PSD2 banks over local HTTPS, or import
                    CSV statements and manage offline accounts manually.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <RefreshCwIcon
                  className="mt-0.5 size-4 shrink-0 text-[var(--accent-emerald-text)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Unattended background sync while unlocked
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Schedule automatic bank sync from 15 minutes up to 24 hours
                    in Settings. Background jobs run only while your vault is
                    unlocked in memory.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <ArrowLeftRightIcon
                  className="mt-0.5 size-4 shrink-0 text-[var(--accent-emerald-text)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Exact integer minor units across 8 currencies
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Every balance, budget, and holding is stored as exact cents,
                    øre, or pence—never floating-point approximations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Ledger Widget */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
              <div
                role="group"
                aria-label="Filter transactions by type"
                className="flex flex-wrap items-center gap-1"
              >
                {FILTER_TABS.map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFilter(tab.id)}
                      aria-pressed={active}
                      className={cn(
                        "min-h-[32px] rounded-md px-2.5 text-xs font-medium transition-colors duration-150",
                        active
                          ? "bg-card text-foreground shadow-xs border border-border"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setExcludeTransfers((prev) => !prev)}
                aria-pressed={excludeTransfers}
                className={cn(
                  "inline-flex min-h-[32px] items-center gap-2 rounded-md border px-2.5 text-xs font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98]",
                  excludeTransfers
                    ? "border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald-text)]"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                )}
              >
                <span>
                  {excludeTransfers
                    ? "Internal transfers excluded"
                    : "Internal transfers included"}
                </span>
              </button>
            </div>

            {/* Live Totals Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-4 py-3 text-xs sm:px-5">
              <span className="text-muted-foreground">
                Showing {visibleRows.length} transactions
              </span>
              <div className="flex items-center gap-4 font-mono tabular-nums">
                <span>
                  In{" "}
                  <strong className="font-semibold text-[var(--accent-emerald-text)]">
                    {formatMoneyFromEurCents(totals.inflow, "EUR")}
                  </strong>
                </span>
                <span>
                  Out{" "}
                  <strong className="font-semibold text-foreground">
                    {formatMoneyFromEurCents(totals.outflow, "EUR")}
                  </strong>
                </span>
              </div>
            </div>

            {/* Ledger Rows */}
            <div className="divide-y divide-border">
              {visibleRows.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-5"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-sm font-medium text-foreground">
                        {tx.merchant}
                      </p>
                      {tx.pairedWith ? (
                        <span className="rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                          {tx.pairedWith}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                      <span>{tx.date}</span>
                      <span className="text-border" aria-hidden="true">/</span>
                      <span>{tx.category}</span>
                      <span className="text-border" aria-hidden="true">/</span>
                      <span>{tx.account}</span>
                    </p>
                  </div>

                  <span
                    className={cn(
                      "shrink-0 font-mono text-sm font-medium tabular-nums",
                      tx.amountEurCents > 0
                        ? "text-[var(--accent-emerald-text)]"
                        : "text-foreground"
                    )}
                  >
                    {formatMoneyFromEurCents(tx.amountEurCents, "EUR", {
                      signed: true,
                    })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
