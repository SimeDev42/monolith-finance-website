"use client";

import { useEffect, useState } from "react";
import { ArrowUpRightIcon, MenuIcon, MoonIcon, SunIcon, XIcon } from "lucide-react";
import { MonolithMark } from "@/components/MonolithMark";
import { useTheme } from "@/components/ThemeProvider";
import { GITHUB_URL } from "@/lib/monolith-data";
import { cn } from "@/lib/utils";

const SECTION_LINKS = [
  { id: "workspace", href: "#workspace", label: "Workspace" },
  { id: "flow", href: "#flow", label: "Money Flow" },
  { id: "vault", href: "#vault", label: "Vault" },
  { id: "security", href: "#security", label: "Security" },
  { id: "setup", href: "#setup", label: "Setup" },
] as const;

export function SiteHeader() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      if (scrollY < 160) {
        setActiveSection("");
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection("setup");
        return;
      }

      let current = "";
      for (const item of SECTION_LINKS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 160) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <header className="glass-bar sticky top-0 z-40 border-b border-border">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        {/* Left: Brand */}
        <div className="flex items-center justify-start">
          <a
            href="#top"
            onClick={() => {
              setMobileOpen(false);
              setActiveSection("");
            }}
            className="flex shrink-0 items-center gap-2.5 rounded-lg py-1 pr-2 whitespace-nowrap transition-opacity hover:opacity-85"
          >
            <MonolithMark className="size-6" />
            <span className="text-[15px] font-semibold tracking-tight text-foreground">
              Monolith
            </span>
          </a>
        </div>

        {/* Center: Single-page anchor pill */}
        <nav
          aria-label="Primary section navigation"
          className="hidden items-center justify-center lg:flex"
        >
          <div className="flex items-center gap-0.5 rounded-full border border-border bg-card/65 p-1">
            {SECTION_LINKS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "inline-flex h-7 items-center rounded-full px-3.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 ease-[var(--ease-out)]",
                    active
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>

        {/* Right: Theme Toggle & Primary GitHub CTA */}
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            className="inline-flex size-11 items-center justify-center rounded-lg border border-border bg-card/65 text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-out)] hover:bg-muted hover:text-foreground active:scale-[0.97] lg:size-9"
          >
            {theme === "dark" ? (
              <SunIcon className="size-4" />
            ) : (
              <MoonIcon className="size-4" />
            )}
          </button>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-emerald)] px-4 text-[13px] font-semibold whitespace-nowrap text-[var(--accent-emerald-fg)] transition-[background-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-[var(--accent-emerald-hover)] active:scale-[0.98] sm:inline-flex"
          >
            <span>GitHub</span>
            <ArrowUpRightIcon className="size-3.5 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-border bg-card/65 text-foreground transition-colors hover:bg-muted lg:hidden"
          >
            {mobileOpen ? (
              <XIcon className="size-4" />
            ) : (
              <MenuIcon className="size-4" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-border bg-background px-5 py-4 lg:hidden">
          <nav aria-label="Mobile section navigation" className="flex flex-col gap-1">
            {SECTION_LINKS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={active ? "location" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-emerald)] px-4 text-sm font-semibold text-[var(--accent-emerald-fg)]"
            >
              <span>View on GitHub</span>
              <ArrowUpRightIcon className="size-4 shrink-0" aria-hidden="true" />
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
