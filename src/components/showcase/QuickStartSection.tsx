"use client";

import { ArrowUpRightIcon } from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DOCKER_COMMANDS,
  GITHUB_URL,
  NODE_COMMANDS,
  README_URL,
} from "@/lib/monolith-data";

const SETUP_STEPS = [
  {
    step: "01",
    title: "Clone the repository & create .env",
    body: "Copy .env.example to configure optional settings, or leave DASHBOARD_PASSWORD blank to create your vault password on first launch.",
  },
  {
    step: "02",
    title: "Start with Docker Compose or Node.js 20+",
    body: "Docker bundles Node 22, compiled SQLite, and poppler-utils with persistent ./data storage and host Ollama networking.",
  },
  {
    step: "03",
    title: "Connect banks or load sample data",
    body: "Explore with one-click synthetic data on Overview, import CSV statements, or run npm run start:https for European PSD2 bank sync.",
  },
] as const;

export function QuickStartSection() {
  return (
    <section
      id="setup"
      aria-labelledby="quickstart-heading"
      className="scroll-mt-20 border-t border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            id="quickstart-heading"
            className="text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl"
          >
            Self-host in minutes
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Run Monolith on your laptop, home server, or VPS. Full instructions
            for HTTPS bank callbacks, Python OCR, and all environment variables
            live in the repository documentation.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Structured 3-Step Hierarchy */}
          <div className="min-w-0 flex flex-col gap-6 lg:col-span-5">
            <ol className="flex flex-col divide-y divide-border rounded-2xl border border-border bg-card">
              {SETUP_STEPS.map((item) => (
                <li key={item.step} className="flex items-start gap-4 p-5">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-soft)] font-mono text-xs font-semibold text-[var(--accent-emerald-text)]">
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={README_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-muted active:scale-[0.98]"
              >
                <span>Setup guide (README.md)</span>
                <ArrowUpRightIcon className="size-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-1.5 px-2 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                <span>GitHub repo</span>
                <ArrowUpRightIcon className="size-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Copyable Setup Commands */}
          <div className="min-w-0 lg:col-span-7">
            <Tabs defaultValue="docker">
              <TabsList aria-label="Self-hosting deployment options">
                <TabsTrigger value="docker">Docker Compose</TabsTrigger>
                <TabsTrigger value="node">Local Node.js</TabsTrigger>
              </TabsList>

              <TabsContent value="docker">
                <CodeBlock
                  label="Docker Compose (recommended)"
                  code={DOCKER_COMMANDS}
                />
                <div className="mt-4 grid gap-3 rounded-xl border border-border bg-card/60 p-4 text-xs leading-relaxed text-muted-foreground sm:grid-cols-2">
                  <div>
                    <p className="font-medium text-foreground">
                      Local dashboard URL
                    </p>
                    <p className="mt-1">
                      Open{" "}
                      <code className="font-mono text-foreground">
                        http://localhost:3000
                      </code>{" "}
                      after startup to unlock your vault.
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Host Ollama connection
                    </p>
                    <p className="mt-1">
                      Configured automatically via{" "}
                      <code className="font-mono text-foreground">
                        http://host.docker.internal:11434
                      </code>
                      .
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="node">
                <CodeBlock
                  label="Local Node.js (>= 20)"
                  code={NODE_COMMANDS}
                />
                <div className="mt-4 grid gap-3 rounded-xl border border-border bg-card/60 p-4 text-xs leading-relaxed text-muted-foreground sm:grid-cols-2">
                  <div>
                    <p className="font-medium text-foreground">
                      HTTPS for PSD2 banks
                    </p>
                    <p className="mt-1">
                      Run{" "}
                      <code className="font-mono text-foreground">
                        npm run start:https
                      </code>{" "}
                      for local Enable Banking OAuth callbacks.
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Optional scanned PDF OCR
                    </p>
                    <p className="mt-1">
                      Install{" "}
                      <code className="font-mono text-foreground">poppler</code>{" "}
                      or a local{" "}
                      <code className="font-mono text-foreground">
                        .venv-pdf
                      </code>{" "}
                      environment.
                    </p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
}
