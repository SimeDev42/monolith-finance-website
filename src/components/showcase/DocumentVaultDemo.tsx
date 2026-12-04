"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { FileTextIcon, ShieldCheckIcon } from "lucide-react";
import { VAULT_STAGES, VaultStage } from "@/lib/monolith-data";
import { cn } from "@/lib/utils";

function StagePayloadView({ stageId }: { stageId: VaultStage["id"] }) {
  if (stageId === "extract") {
    return (
      <pre className="overflow-x-auto font-mono text-[13px] leading-6 text-foreground">
        <code>
          {`STATEMENT: Annual Interest Summary (2025)\n`}
          <span className="rounded bg-[var(--accent-amber-soft)] px-1 text-[var(--accent-amber-text)]">
            {`Holder: Soren Lindholm`}
          </span>
          {`\n`}
          <span className="rounded bg-[var(--accent-amber-soft)] px-1 text-[var(--accent-amber-text)]">
            {`Address: Bredgade 42, 1260 Copenhagen`}
          </span>
          {`\n`}
          <span className="rounded bg-[var(--accent-amber-soft)] px-1 text-[var(--accent-amber-text)]">
            {`IBAN: DK50 0040 0440 1162 43`}
          </span>
          {`\n`}
          <span className="rounded bg-[var(--accent-amber-soft)] px-1 text-[var(--accent-amber-text)]">
            {`CPR / Tax ID: 140988-2319`}
          </span>
          {`\nTotal Net Interest Credited: 1,842.50 EUR\nWithholding Tax Paid: 0.00 EUR\n\n# Temporary file with owner-only permissions (chmod 600)\n# Deleted immediately after text extraction`}
        </code>
      </pre>
    );
  }

  if (stageId === "censor") {
    return (
      <pre className="overflow-x-auto font-mono text-[13px] leading-6 text-foreground">
        <code>
          {`STATEMENT: Annual Interest Summary (2025)\n`}
          {`Holder: `}
          <span className="rounded bg-[var(--accent-emerald-soft)] px-1 text-[var(--accent-emerald-text)]">
            {`[REDACTED_NAME]`}
          </span>
          {`\nAddress: `}
          <span className="rounded bg-[var(--accent-emerald-soft)] px-1 text-[var(--accent-emerald-text)]">
            {`[REDACTED_ADDRESS]`}
          </span>
          {`\nIBAN: `}
          <span className="rounded bg-[var(--accent-emerald-soft)] px-1 text-[var(--accent-emerald-text)]">
            {`[REDACTED_IBAN]`}
          </span>
          {`\nCPR / Tax ID: `}
          <span className="rounded bg-[var(--accent-emerald-soft)] px-1 text-[var(--accent-emerald-text)]">
            {`[REDACTED_TAX_ID]`}
          </span>
          {`\nTotal Net Interest Credited: 1,842.50 EUR\nWithholding Tax Paid: 0.00 EUR\n\n# Deterministic regex + pattern censor complete\n# Zero raw PII forwarded to Ollama`}
        </code>
      </pre>
    );
  }

  if (stageId === "structure") {
    return (
      <pre className="overflow-x-auto font-mono text-[13px] leading-6 text-foreground">
        <code>{`{
  "model": "ollama/smallthinker:3b",
  "endpoint": "http://127.0.0.1:11434",
  "documentType": "annual_interest_statement",
  "taxYear": 2025,
  "currency": "EUR",
  "interestCreditedMinorUnits": 184250,
  "withholdingTaxMinorUnits": 0,
  "piiDetected": false,
  "redactedTokens": ["NAME", "ADDRESS", "IBAN", "TAX_ID"]
}`}</code>
      </pre>
    );
  }

  return (
    <pre className="overflow-x-auto font-mono text-[13px] leading-6 text-foreground">
      <code>{`{
  "vaultStatus": "LOCKED_SAFE_VAULT",
  "encryption": "AES-256-GCM (in-memory DEK)",
  "sha256": "8f4e2a9c1b70d4e552c8910e6f14b3d7a9c1e5b2...",
  "tempFileState": "deleted_after_extraction",
  "safeForExport": true,
  "exportRoute": "/export (PII-free JSON & Markdown)"
}`}</code>
    </pre>
  );
}

export function DocumentVaultDemo() {
  const [activeId, setActiveId] = useState<VaultStage["id"]>("censor");
  const activeStage =
    VAULT_STAGES.find((stage) => stage.id === activeId) ?? VAULT_STAGES[0];

  return (
    <section
      id="vault"
      aria-labelledby="vault-heading"
      className="scroll-mt-20 border-t border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            id="vault-heading"
            className="text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl"
          >
            Four-stage privacy-first document vault
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Sensitive PDFs and scanned receipts are extracted in owner-only
            temporary files, deterministically stripped of personal identifiers
            before local AI touches them, and sealed with a SHA-256 hash.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left: 4-Stage Stepper */}
          <div
            role="tablist"
            aria-label="Document vault pipeline stages"
            className="flex flex-col gap-2.5 lg:col-span-5"
          >
            {VAULT_STAGES.map((stage) => {
              const selected = stage.id === activeId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(stage.id)}
                  className={cn(
                    "relative flex w-full items-start gap-4 overflow-hidden rounded-xl border p-4 text-left transition-[border-color,background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.99]",
                    selected
                      ? "border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-soft)]"
                      : "border-border bg-card hover:bg-muted/50"
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId="vault-stage-indicator"
                      transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                      aria-hidden="true"
                      className="absolute top-3 bottom-3 left-0 w-1 rounded-r-full bg-[var(--accent-emerald)]"
                    />
                  ) : null}

                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold",
                      selected
                        ? "border-[var(--accent-emerald-border)] bg-card text-[var(--accent-emerald-text)]"
                        : "border-border bg-muted text-muted-foreground"
                    )}
                  >
                    {stage.step}
                  </span>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">
                      {stage.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {stage.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Live Pipeline Output */}
          <div
            role="tabpanel"
            className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/45 px-5 py-3">
                <div className="flex items-center gap-2">
                  <FileTextIcon
                    className="size-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-foreground">
                    {activeStage.codeTitle}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent-emerald-text)]">
                  <ShieldCheckIcon className="size-3" aria-hidden="true" />
                  Stage {activeStage.step}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <StagePayloadView stageId={activeStage.id} />
              </div>
            </div>

            <div className="border-t border-border bg-muted/30 px-5 py-4 text-sm leading-relaxed text-muted-foreground">
              {activeStage.detail}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
