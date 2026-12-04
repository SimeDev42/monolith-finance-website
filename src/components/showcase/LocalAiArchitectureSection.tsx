"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRightIcon,
  CpuIcon,
  DatabaseIcon,
  HardDriveIcon,
  KeyRoundIcon,
  ShieldIcon,
} from "lucide-react";
import { SECURITY_ADVISORIES_URL, SECURITY_MD_URL } from "@/lib/monolith-data";
import { cn } from "@/lib/utils";

type PreviewMode = "advisor" | "export";

export function LocalAiArchitectureSection() {
  const [mode, setMode] = useState<PreviewMode>("advisor");

  return (
    <section
      id="security"
      aria-labelledby="architecture-heading"
      className="scroll-mt-20 border-t border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2
              id="architecture-heading"
              className="text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl"
            >
              Security and local-only AI boundaries
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Your database is encrypted at rest with AES-256-GCM, unlocked
              in memory via scrypt, and isolated from third-party LLM APIs.
              Read the full specification in{" "}
              <a
                href={SECURITY_MD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
              >
                <span>SECURITY.md on GitHub</span>
                <ArrowUpRightIcon className="size-3.5 shrink-0" aria-hidden="true" />
              </a>
              .
            </p>
          </div>

          <div
            role="group"
            aria-label="Local AI and safe export preview"
            className="inline-flex w-fit items-center rounded-lg border border-border bg-muted/70 p-1"
          >
            {(
              [
                { id: "advisor", label: "Local AI advisor" },
                { id: "export", label: "PII-free /export" },
              ] as const
            ).map((option) => {
              const selected = mode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setMode(option.id)}
                  aria-pressed={selected}
                  className={cn(
                    "relative min-h-[36px] rounded-md px-3.5 text-sm font-medium transition-colors duration-150",
                    selected
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId="ai-preview-pill"
                      transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                      className="absolute inset-0 rounded-md border border-border bg-card shadow-xs"
                    />
                  ) : null}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left: Hardware vs Outbound Boundary */}
          <div className="flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between border-b border-border pb-3.5">
                <span className="text-sm font-semibold text-foreground">
                  Your hardware (Local / LAN)
                </span>
                <span className="rounded-full border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-emerald-text)]">
                  Default boundary
                </span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-muted/35 p-3.5">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <DatabaseIcon
                      className="size-4 text-[var(--accent-emerald-text)]"
                      aria-hidden="true"
                    />
                    AES-256-GCM SQLite
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    Encrypts account IBANs, transaction notes, bank sessions,
                    and document payloads at rest.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-muted/35 p-3.5">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <KeyRoundIcon
                      className="size-4 text-[var(--accent-emerald-text)]"
                      aria-hidden="true"
                    />
                    In-memory scrypt DEK
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    Password unwraps your 256-bit DEK purely in memory (N=32768,
                    r=8, p=1) with HttpOnly JWT cookies.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-muted/35 p-3.5">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <CpuIcon
                      className="size-4 text-[var(--accent-emerald-text)]"
                      aria-hidden="true"
                    />
                    Local / LAN Ollama
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    Streams financial Q&amp;A and merchant cleanup on your own
                    CPU or GPU using redacted summaries.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-muted/35 p-3.5">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <HardDriveIcon
                      className="size-4 text-[var(--accent-emerald-text)]"
                      aria-hidden="true"
                    />
                    Owner-only temp OCR
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    Uploaded PDFs and images use owner-only read/write
                    permissions (chmod 600) and are deleted immediately after
                    extraction.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-foreground">
                  Optional outbound integrations &amp; security docs
                </p>
                <div className="flex items-center gap-3 text-xs">
                  <a
                    href={SECURITY_MD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[var(--accent-emerald-text)] underline-offset-4 hover:underline"
                  >
                    <span>SECURITY.md</span>
                    <ArrowUpRightIcon className="size-3 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href={SECURITY_ADVISORIES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    <span>Advisories</span>
                    <ArrowUpRightIcon className="size-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                <div className="rounded-lg border border-border px-3 py-2.5">
                  <p className="text-xs font-medium text-foreground">
                    Enable Banking PSD2
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Opt-in European bank sync over HTTPS OAuth.
                  </p>
                </div>
                <div className="rounded-lg border border-border px-3 py-2.5">
                  <p className="text-xs font-medium text-foreground">
                    Frankfurter FX API
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Public ECB reference rates for 8 display currencies.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Advisor / Export Preview */}
          <div className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card lg:col-span-6">
            <div>
              <div className="flex items-center justify-between border-b border-border bg-muted/45 px-5 py-3">
                <span className="font-mono text-xs text-foreground">
                  {mode === "advisor"
                    ? "POST /api/assistant (Ollama stream)"
                    : "GET /export (Sanitized JSON bundle)"}
                </span>
                <span className="font-mono text-xs text-[var(--accent-emerald-text)]">
                  PII redacted
                </span>
              </div>

              {mode === "advisor" ? (
                <div className="flex flex-col gap-4 p-5 sm:p-6">
                  <div className="rounded-xl border border-border bg-muted/45 p-4">
                    <p className="text-xs font-medium text-muted-foreground">
                      Prompt sent to local Ollama
                    </p>
                    <p className="mt-1.5 text-sm text-foreground">
                      How did my Cushion Fund and Utilities spending shift in Q4
                      compared to my 52/20/28 flow rule?
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-soft)] p-4">
                    <p className="text-xs font-medium text-[var(--accent-emerald-text)]">
                      Grounded response (anonymized ledger summary)
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                      Your Cushion Fund absorbed 24% of net inflow (+4% above
                      your 20% target) after two internal FX transfers were
                      excluded from spending. Utilities averaged €114/month,
                      keeping Operating outflows 3% under plan.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-5 sm:p-6">
                  <pre className="overflow-x-auto font-mono text-[13px] leading-6 text-foreground">
                    <code>{`{
  "bundleVersion": "monolith-safe-export-v1",
  "displayCurrency": "EUR",
  "netWorthMinorUnits": 6777000,
  "allocationSummary": {
    "operatingPct": 49,
    "cushionFundPct": 24,
    "investmentsPct": 24
  },
  "safeVaultDocuments": [
    {
      "id": "doc_2025_interest",
      "sha256": "8f4e2a9c1b70d4e5...",
      "piiStripped": true
    }
  ],
  "excludedFromExport": ["IBANs", "raw_ocr", "keys", "tokens"]
}`}</code>
                  </pre>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 border-t border-border bg-muted/30 px-5 py-3.5 text-xs text-muted-foreground">
              <ShieldIcon
                className="size-3.5 shrink-0 text-[var(--accent-emerald-text)]"
                aria-hidden="true"
              />
              <span>
                Strict CSP, X-Frame-Options: DENY, SameSite=Lax cookies, and
                brute-force login rate limiting enabled by default.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
