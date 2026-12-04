"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  label?: string;
  className?: string;
}

export function CodeBlock({ code, label, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    let success = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(code);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = code;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div
      className={cn(
        "min-w-0 max-w-full overflow-hidden rounded-xl border border-border bg-card",
        className
      )}
    >
      {label ? (
        <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/50 px-4 py-2.5">
          <span className="truncate font-mono text-xs text-muted-foreground">
            {label}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-foreground transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-muted active:scale-[0.97]"
            aria-label={copied ? "Copied commands" : "Copy commands"}
          >
            {copied ? (
              <>
                <CheckIcon className="size-3.5 text-[var(--accent-emerald-text)]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <CopyIcon className="size-3.5 text-muted-foreground" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      ) : null}
      <div className="relative min-w-0 overflow-x-auto px-4 py-3.5">
        {!label ? (
          <button
            type="button"
            onClick={handleCopy}
            className="absolute top-2.5 right-2.5 inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-foreground transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-muted active:scale-[0.97]"
            aria-label={copied ? "Copied commands" : "Copy commands"}
          >
            {copied ? (
              <>
                <CheckIcon className="size-3.5 text-[var(--accent-emerald-text)]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <CopyIcon className="size-3.5 text-muted-foreground" />
                <span>Copy</span>
              </>
            )}
          </button>
        ) : null}
        <pre className="w-max min-w-full font-mono text-[13px] leading-6 text-foreground">
          <code>{code}</code>
        </pre>
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </div>
  );
}
