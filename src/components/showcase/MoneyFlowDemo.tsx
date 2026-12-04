"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  SANKEY_FLOW_NODES,
  SankeyNodeData,
  formatMoneyFromEurCents,
} from "@/lib/monolith-data";
import { cn } from "@/lib/utils";

type FlowMode = "planned" | "actual";

const NODE_POSITIONS: Record<
  SankeyNodeData["id"],
  { y: number; height: number; strokeClass: string }
> = {
  operating: { y: 24, height: 112, strokeClass: "stroke-[var(--accent-emerald)]" },
  cushion: { y: 152, height: 64, strokeClass: "stroke-[var(--accent-sky)]" },
  investments: { y: 232, height: 64, strokeClass: "stroke-foreground/65" },
  excluded: { y: 312, height: 28, strokeClass: "stroke-muted-foreground/50" },
};

export function MoneyFlowDemo() {
  const [mode, setMode] = useState<FlowMode>("actual");
  const [selectedId, setSelectedId] = useState<SankeyNodeData["id"]>("cushion");

  const activeNode =
    SANKEY_FLOW_NODES.find((node) => node.id === selectedId) ??
    SANKEY_FLOW_NODES[0];

  const activeAmount =
    mode === "planned"
      ? activeNode.plannedEurCents
      : activeNode.actualEurCents;
  const variance = activeNode.actualEurCents - activeNode.plannedEurCents;

  return (
    <section
      id="flow"
      aria-labelledby="money-flow-heading"
      className="scroll-mt-20 border-t border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2
              id="money-flow-heading"
              className="text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl"
            >
              Planned split vs. actual money flow
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Assign every account a flow role—Operating, Cushion Fund,
              Investments, or Excluded—and compare target allocation rules
              against real monthly movement.
            </p>
          </div>

          <div
            role="group"
            aria-label="Money flow mode"
            className="inline-flex w-fit items-center rounded-lg border border-border bg-muted/70 p-1"
          >
            {(
              [
                { id: "planned", label: "Planned split" },
                { id: "actual", label: "Actual flow" },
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
                      layoutId="sankey-mode-pill"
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
          {/* Interactive SVG Sankey Canvas */}
          <div className="min-w-0 rounded-2xl border border-border bg-card p-5 sm:p-6 lg:col-span-8">
            <div className="flex items-center justify-between border-b border-border pb-3.5 text-xs text-muted-foreground">
              <span>Monthly income (€5,400)</span>
              <span className="font-mono">
                {mode === "planned" ? "Target rules" : "Settled ledger"}
              </span>
            </div>

            <div className="mt-5 grid items-center gap-4 sm:grid-cols-[120px_1fr_210px] sm:gap-0">
              {/* Source Node */}
              <div className="flex flex-col justify-center rounded-xl border border-border bg-muted/50 px-3.5 py-4">
                <span className="text-xs text-muted-foreground">Inflow</span>
                <span className="mt-1 font-mono text-base font-semibold text-foreground tabular-nums">
                  €5,400
                </span>
                <span className="mt-0.5 text-xs text-muted-foreground">
                  100% allocated
                </span>
              </div>

              {/* SVG Ribbons */}
              <svg
                viewBox="0 0 320 360"
                preserveAspectRatio="none"
                className="hidden h-[290px] w-full sm:block"
                role="img"
                aria-label="Money flow connections from monthly income to account roles"
              >
                {SANKEY_FLOW_NODES.map((node, index) => {
                  const pos = NODE_POSITIONS[node.id];
                  const pct =
                    mode === "planned" ? node.plannedPct : node.actualPct;
                  const sourceY = 128 + index * 34;
                  const targetY = pos.y + pos.height / 2;
                  const isSelected = selectedId === node.id;
                  const strokeWidth = Math.max(5, pct * 0.72);
                  const pathD = `M 0 ${sourceY} C 150 ${sourceY}, 170 ${targetY}, 320 ${targetY}`;

                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedId(node.id)}
                      onMouseEnter={() => setSelectedId(node.id)}
                      className="cursor-pointer"
                    >
                      <path
                        d={pathD}
                        fill="none"
                        strokeWidth={strokeWidth}
                        strokeLinecap="butt"
                        className={cn(
                          pos.strokeClass,
                          "transition-opacity duration-200 ease-[var(--ease-out)]",
                          isSelected ? "opacity-90" : "opacity-25 hover:opacity-55"
                        )}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Target Role Nodes */}
              <div className="flex flex-col gap-2.5">
                {SANKEY_FLOW_NODES.map((node) => {
                  const isSelected = selectedId === node.id;
                  const amount =
                    mode === "planned"
                      ? node.plannedEurCents
                      : node.actualEurCents;
                  const pct =
                    mode === "planned" ? node.plannedPct : node.actualPct;

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      aria-pressed={isSelected}
                      className={cn(
                        "flex min-h-[58px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-[border-color,background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.99]",
                        isSelected
                          ? "border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-soft)]"
                          : "border-border bg-muted/35 hover:bg-muted/70"
                      )}
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {node.label}
                        </p>
                        <p className="font-mono text-xs text-muted-foreground tabular-nums">
                          {pct}% share
                        </p>
                      </div>
                      <span className="font-mono text-sm font-semibold text-foreground tabular-nums">
                        {formatMoneyFromEurCents(amount, "EUR")}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Drilldown Inspector */}
          <div className="min-w-0 flex flex-col justify-between rounded-2xl border border-border bg-card p-6 lg:col-span-4">
            <div>
              <p className="text-xs font-medium text-[var(--accent-emerald-text)]">
                Selected role
              </p>
              <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-foreground">
                {activeNode.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {activeNode.description}
              </p>

              <div className="mt-6 divide-y divide-border border-y border-border">
                <div className="flex items-center justify-between py-3 text-sm">
                  <span className="text-muted-foreground">
                    {mode === "planned" ? "Planned target" : "Actual settled"}
                  </span>
                  <span className="font-mono font-semibold text-foreground tabular-nums">
                    {formatMoneyFromEurCents(activeAmount, "EUR")}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 text-sm">
                  <span className="text-muted-foreground">Planned split</span>
                  <span className="font-mono text-foreground tabular-nums">
                    {formatMoneyFromEurCents(activeNode.plannedEurCents, "EUR")} (
                    {activeNode.plannedPct}%)
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 text-sm">
                  <span className="text-muted-foreground">Variance</span>
                  <span
                    className={cn(
                      "font-mono font-medium tabular-nums",
                      variance >= 0
                        ? "text-[var(--accent-emerald-text)]"
                        : "text-muted-foreground"
                    )}
                  >
                    {variance === 0
                      ? "On target"
                      : formatMoneyFromEurCents(variance, "EUR", {
                          signed: true,
                        })}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
              Click any node inside Monolith&apos;s{" "}
              <code className="font-mono text-foreground">/flow</code> view to
              drill directly into the underlying transactions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
