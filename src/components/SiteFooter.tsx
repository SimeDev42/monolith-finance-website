import { ArrowUpRightIcon } from "lucide-react";
import { MonolithMark } from "@/components/MonolithMark";
import {
  ENV_EXAMPLE_URL,
  GITHUB_URL,
  LICENSE_URL,
  README_URL,
  SECURITY_ADVISORIES_URL,
  SECURITY_MD_URL,
} from "@/lib/monolith-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-sm flex-col gap-3">
          <a href="#top" className="flex w-fit items-center gap-2.5">
            <MonolithMark className="size-6" />
            <span className="text-[15px] font-semibold tracking-tight text-foreground">
              Monolith
            </span>
          </a>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Track your net worth, cash flow, and documents privately on your own
            hardware.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:gap-16">
          <div className="flex flex-col gap-2.5">
            <p className="text-sm font-medium text-foreground">Sections</p>
            <nav aria-label="Footer section links" className="flex flex-col gap-2">
              <a
                href="#workspace"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Workspace
              </a>
              <a
                href="#flow"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Money Flow
              </a>
              <a
                href="#vault"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Document Vault
              </a>
              <a
                href="#security"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Security
              </a>
              <a
                href="#setup"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Setup
              </a>
            </nav>
          </div>

          <div className="flex flex-col gap-2.5">
            <p className="text-sm font-medium text-foreground">GitHub &amp; Docs</p>
            <nav aria-label="Footer GitHub links" className="flex flex-col gap-2">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <span>Repository</span>
                <ArrowUpRightIcon className="size-3.5 shrink-0 opacity-65" aria-hidden="true" />
              </a>
              <a
                href={README_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <span>Setup guide (README.md)</span>
                <ArrowUpRightIcon className="size-3.5 shrink-0 opacity-65" aria-hidden="true" />
              </a>
              <a
                href={SECURITY_MD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <span>Security policy (SECURITY.md)</span>
                <ArrowUpRightIcon className="size-3.5 shrink-0 opacity-65" aria-hidden="true" />
              </a>
              <a
                href={ENV_EXAMPLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <span>Env template (.env.example)</span>
                <ArrowUpRightIcon className="size-3.5 shrink-0 opacity-65" aria-hidden="true" />
              </a>
              <a
                href={LICENSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <span>MIT License</span>
                <ArrowUpRightIcon className="size-3.5 shrink-0 opacity-65" aria-hidden="true" />
              </a>
              <a
                href={SECURITY_ADVISORIES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <span>Security advisories</span>
                <ArrowUpRightIcon className="size-3.5 shrink-0 opacity-65" aria-hidden="true" />
              </a>
            </nav>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>Zero cloud dependency. Synthetic sample figures shown in interactive demos.</p>
          <p className="font-mono">MIT License. Self-hosted personal finance.</p>
        </div>
      </div>
    </footer>
  );
}
