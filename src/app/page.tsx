import {
  ArrowUpRightIcon,
  ContainerIcon,
  CpuIcon,
  DatabaseIcon,
  GlobeIcon,
  LandmarkIcon,
  LayersIcon,
  LockIcon,
} from "lucide-react";
import { MonolithMark } from "@/components/MonolithMark";
import { DocumentVaultDemo } from "@/components/showcase/DocumentVaultDemo";
import { HeroAtmosphere } from "@/components/showcase/HeroAtmosphere";
import { HeroOverviewDemo } from "@/components/showcase/HeroOverviewDemo";
import { LedgerOpenBankingSection } from "@/components/showcase/LedgerOpenBankingSection";
import { LocalAiArchitectureSection } from "@/components/showcase/LocalAiArchitectureSection";
import { MoneyFlowDemo } from "@/components/showcase/MoneyFlowDemo";
import { QuickStartSection } from "@/components/showcase/QuickStartSection";
import { GITHUB_URL } from "@/lib/monolith-data";

const HERO_STACK_ITEMS = [
  { label: "AES-256-GCM", Icon: LockIcon },
  { label: "SQLite Vault", Icon: DatabaseIcon },
  { label: "Enable Banking PSD2", Icon: LandmarkIcon },
  { label: "Ollama Local AI", Icon: CpuIcon },
  { label: "ECB Frankfurter FX", Icon: GlobeIcon },
  { label: "Docker", Icon: ContainerIcon },
  { label: "Next.js 16", Icon: LayersIcon },
] as const;

export default function HomePage() {
  return (
    <>
      {/* Screen 1: Centered Cinematic Hero */}
      <section
        id="top"
        className="relative flex min-h-[calc(100svh-4rem)] max-h-[820px] flex-col justify-between overflow-hidden"
      >
        <HeroAtmosphere />

        <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col items-center justify-center px-5 pt-8 pb-6 text-center sm:px-8 sm:pt-10">
          <div className="flex items-center gap-2.5">
            <MonolithMark className="size-8" />
            <span className="text-lg font-semibold tracking-tight text-foreground">
              Monolith
            </span>
          </div>

          <h1 className="hero-headline-gradient mt-4 max-w-5xl text-5xl font-semibold tracking-[-0.04em] leading-[1.01] sm:text-7xl lg:text-[84px]">
            Radically private
            <br />
            personal finance
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Track your net worth, cash flow, and documents privately on your own
            hardware.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#setup"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-[var(--accent-emerald)] px-6 text-sm font-semibold text-[var(--accent-emerald-fg)] shadow-[0_0_28px_var(--accent-emerald-soft)] transition-[background-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-[var(--accent-emerald-hover)] active:scale-[0.98]"
            >
              Self-host Monolith
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-border bg-card/75 px-6 text-sm font-medium text-foreground backdrop-blur-sm transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-muted active:scale-[0.98]"
            >
              <span>View on GitHub</span>
              <ArrowUpRightIcon className="size-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-3.5 text-xs text-muted-foreground sm:text-[13px]">
            MIT open source. Runs on Docker or Node.js.
          </p>
        </div>

        {/* Monochrome core stack strip at bottom of hero */}
        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 pb-7 sm:px-8 sm:pb-9">
          <div className="mask-fade-x flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-2 text-muted-foreground/80">
            {HERO_STACK_ITEMS.map(({ label, Icon }) => (
              <div
                key={label}
                className="flex items-center gap-2 text-xs font-medium tracking-tight sm:text-[13px]"
              >
                <Icon className="size-3.5 shrink-0 opacity-75" aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screen 2: Full-width Interactive Workspace Showcase */}
      <section
        id="workspace"
        aria-labelledby="workspace-heading"
        className="scroll-mt-20 border-t border-border py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="workspace-heading"
              className="text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl"
            >
              One encrypted workspace for every currency
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Switch live ECB exchange rates across eight currencies, or toggle
              Privacy Blur over sensitive balances.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-[1040px]">
            <HeroOverviewDemo />
          </div>
        </div>
      </section>

      <MoneyFlowDemo />
      <LedgerOpenBankingSection />
      <DocumentVaultDemo />
      <LocalAiArchitectureSection />
      <QuickStartSection />
    </>
  );
}
