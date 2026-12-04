export const GITHUB_URL = "https://github.com/SimeDev42/monolith-finance";
export const SECURITY_ADVISORIES_URL =
  "https://github.com/SimeDev42/monolith-finance/security/advisories";
export const README_URL =
  "https://github.com/SimeDev42/monolith-finance/blob/main/README.md";
export const SECURITY_MD_URL =
  "https://github.com/SimeDev42/monolith-finance/blob/main/SECURITY.md";
export const ENV_EXAMPLE_URL =
  "https://github.com/SimeDev42/monolith-finance/blob/main/.env.example";
export const LICENSE_URL =
  "https://github.com/SimeDev42/monolith-finance/blob/main/LICENSE";

export type CurrencyCode = "EUR" | "USD" | "GBP" | "DKK";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rateFromEur: number;
  label: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  EUR: { code: "EUR", symbol: "€", rateFromEur: 1.0, label: "Euro" },
  USD: { code: "USD", symbol: "$", rateFromEur: 1.084, label: "US Dollar" },
  GBP: { code: "GBP", symbol: "£", rateFromEur: 0.854, label: "British Pound" },
  DKK: { code: "DKK", symbol: "kr ", rateFromEur: 7.458, label: "Danish Krone" },
};

export const ALL_SUPPORTED_CURRENCIES = [
  "EUR",
  "USD",
  "GBP",
  "DKK",
  "SEK",
  "NOK",
  "CHF",
  "PLN",
] as const;

export function formatMoneyFromEurCents(
  eurCents: number,
  currency: CurrencyCode,
  options?: { signed?: boolean; decimals?: number }
): string {
  const cfg = CURRENCIES[currency];
  const converted = (eurCents / 100) * cfg.rateFromEur;
  const abs = Math.abs(converted);
  const decimals = options?.decimals ?? 0;
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(abs);

  const sign =
    eurCents < 0 ? "-" : options?.signed && eurCents > 0 ? "+" : "";
  return `${sign}${cfg.symbol}${formatted}`;
}

export interface ShowcaseAccount {
  id: string;
  name: string;
  institution: string;
  role: "Operating" | "Cushion Fund" | "Investments";
  balanceEurCents: number;
  allocationShare: number;
  lastSync: string;
}

export const SHOWCASE_ACCOUNTS: ShowcaseAccount[] = [
  {
    id: "acc-operating",
    name: "Nordea Daily Checking",
    institution: "Enable Banking PSD2",
    role: "Operating",
    balanceEurCents: 642_000,
    allocationShare: 52,
    lastSync: "Synced 14m ago",
  },
  {
    id: "acc-cushion",
    name: "Danske Reserve Savings",
    institution: "Enable Banking PSD2",
    role: "Cushion Fund",
    balanceEurCents: 1_840_000,
    allocationShare: 20,
    lastSync: "Synced 14m ago",
  },
  {
    id: "acc-invest",
    name: "Global Index Portfolio",
    institution: "CSV & Holdings Ledger",
    role: "Investments",
    balanceEurCents: 4_295_000,
    allocationShare: 28,
    lastSync: "Updated today",
  },
];

export const HERO_METRICS = {
  netWorthEurCents: 6_777_000,
  monthlyInflowEurCents: 540_000,
  savingsRatePct: 38.4,
};

export interface SankeyNodeData {
  id: "operating" | "cushion" | "investments" | "excluded";
  label: string;
  description: string;
  plannedEurCents: number;
  actualEurCents: number;
  plannedPct: number;
  actualPct: number;
}

export const SANKEY_FLOW_NODES: SankeyNodeData[] = [
  {
    id: "operating",
    label: "Operating",
    description: "Checking, recurring bills, and daily card spending.",
    plannedEurCents: 280_800,
    actualEurCents: 264_600,
    plannedPct: 52,
    actualPct: 49,
  },
  {
    id: "cushion",
    label: "Cushion Fund",
    description: "Liquid emergency reserve and short-term sinking funds.",
    plannedEurCents: 108_000,
    actualEurCents: 129_600,
    plannedPct: 20,
    actualPct: 24,
  },
  {
    id: "investments",
    label: "Investments",
    description: "Long-term index ETFs and brokerage contributions.",
    plannedEurCents: 135_000,
    actualEurCents: 129_600,
    plannedPct: 25,
    actualPct: 24,
  },
  {
    id: "excluded",
    label: "Excluded",
    description: "Pass-through reimbursements and neutral internal moves.",
    plannedEurCents: 16_200,
    actualEurCents: 16_200,
    plannedPct: 3,
    actualPct: 3,
  },
];

export interface LedgerTransaction {
  id: string;
  date: string;
  merchant: string;
  category: string;
  account: string;
  type: "income" | "spending" | "transfer";
  amountEurCents: number;
  pairedWith?: string;
}

export const LEDGER_TRANSACTIONS: LedgerTransaction[] = [
  {
    id: "tx-1",
    date: "Dec 01",
    merchant: "Northwind Engineering Payroll",
    category: "Salary",
    account: "Nordea Daily Checking",
    type: "income",
    amountEurCents: 540_000,
  },
  {
    id: "tx-2",
    date: "Dec 02",
    merchant: "Nordea → Revolut FX Rebalance",
    category: "Internal Transfer",
    account: "Nordea Daily Checking",
    type: "transfer",
    amountEurCents: -85_000,
    pairedWith: "5-day FX pair #412",
  },
  {
    id: "tx-3",
    date: "Dec 02",
    merchant: "Transfer from Nordea (EUR → DKK)",
    category: "Internal Transfer",
    account: "Revolut Multi-FX",
    type: "transfer",
    amountEurCents: 85_000,
    pairedWith: "5-day FX pair #412",
  },
  {
    id: "tx-4",
    date: "Dec 03",
    merchant: "København Boligforening",
    category: "Housing",
    account: "Nordea Daily Checking",
    type: "spending",
    amountEurCents: -142_000,
  },
  {
    id: "tx-5",
    date: "Dec 03",
    merchant: "Revolut Spare-Change Vault",
    category: "Roundup Transfer",
    account: "Revolut Multi-FX",
    type: "transfer",
    amountEurCents: -1_840,
    pairedWith: "Auto roundup",
  },
  {
    id: "tx-6",
    date: "Dec 04",
    merchant: "Ørsted Energy",
    category: "Utilities",
    account: "Nordea Daily Checking",
    type: "spending",
    amountEurCents: -11_400,
  },
];

export interface VaultStage {
  id: "extract" | "censor" | "structure" | "vault";
  step: string;
  title: string;
  subtitle: string;
  detail: string;
  codeTitle: string;
}

export const VAULT_STAGES: VaultStage[] = [
  {
    id: "extract",
    step: "01",
    title: "Extract",
    subtitle: "Owner-only temp file + pdftotext or OCR",
    detail:
      "Uploaded PDFs and scanned images are processed in temporary files with owner-only read/write permissions (chmod 600), parsed locally via pdftotext or Python OCR, and deleted immediately after extraction.",
    codeTitle: "temp/ingest-extract.txt",
  },
  {
    id: "censor",
    step: "02",
    title: "Deterministic censor",
    subtitle: "Rule-based PII stripping before AI",
    detail:
      "Before any model sees a single token, Monolith deterministically strips IBANs, full names, residential addresses, account numbers, and national tax IDs while keeping monetary amounts intact.",
    codeTitle: "pipeline/redacted-text.txt",
  },
  {
    id: "structure",
    step: "03",
    title: "Local AI structure",
    subtitle: "Ollama translation & schema mapping",
    detail:
      "Your local or LAN Ollama instance receives only the scrubbed text to translate foreign statements and emit structured JSON categories. Nothing ever leaves your network.",
    codeTitle: "ollama/structured-output.json",
  },
  {
    id: "vault",
    step: "04",
    title: "SHA-256 safe vault",
    subtitle: "AES-256-GCM at rest + digest lock",
    detail:
      "The structured analysis and redacted record are sealed with a SHA-256 integrity digest, encrypted in SQLite while unlocked, and marked safe for PII-free /export.",
    codeTitle: "sqlite/safe_vault_record.json",
  },
];

export interface EnvVarSpec {
  name: string;
  defaultValue: string;
  category: "Security" | "Storage" | "Open Banking" | "AI & OCR";
  description: string;
}

export const ENV_VARS: EnvVarSpec[] = [
  {
    name: "DASHBOARD_PASSWORD",
    defaultValue: "(empty)",
    category: "Security",
    description:
      "Optional static password override; leave empty to create and rotate your password in the UI, wrapping the AES-256-GCM DEK.",
  },
  {
    name: "AUTH_SECRET",
    defaultValue: "(auto)",
    category: "Security",
    description:
      "Optional HMAC secret for signing HttpOnly JWT session cookies (auto-generated and persisted in SQLite if omitted).",
  },
  {
    name: "TRUST_PROXY",
    defaultValue: "0",
    category: "Security",
    description:
      "Set to 1 behind a trusted TLS reverse proxy (Caddy or Nginx) for accurate client-IP brute-force rate limiting.",
  },
  {
    name: "DATABASE_PATH",
    defaultValue: "./data/finance.db",
    category: "Storage",
    description: "Path to the AES-256-GCM encrypted SQLite database file.",
  },
  {
    name: "ENABLE_BANKING_APP_ID",
    defaultValue: "(empty)",
    category: "Open Banking",
    description: "Enable Banking application UUID for PSD2 bank connections.",
  },
  {
    name: "ENABLE_BANKING_PRIVATE_KEY",
    defaultValue: "(empty)",
    category: "Open Banking",
    description:
      "Inline RSA PEM private key with \\n escapes (alternative to key file path).",
  },
  {
    name: "ENABLE_BANKING_PRIVATE_KEY_PATH",
    defaultValue: "./enable-banking-private.pem",
    category: "Open Banking",
    description: "Filesystem path to your Enable Banking RSA private key.",
  },
  {
    name: "ENABLE_BANKING_BASE_URL",
    defaultValue: "https://api.enablebanking.com",
    category: "Open Banking",
    description: "Enable Banking API base URL.",
  },
  {
    name: "ENABLE_BANKING_REDIRECT_URL",
    defaultValue: "(auto)",
    category: "Open Banking",
    description:
      "HTTPS OAuth callback URL override; must match your Enable Banking application settings.",
  },
  {
    name: "OLLAMA_URL",
    defaultValue: "http://127.0.0.1:11434",
    category: "AI & OCR",
    description:
      "Local or LAN Ollama server URL (docker-compose defaults to http://host.docker.internal:11434).",
  },
  {
    name: "OLLAMA_MODEL",
    defaultValue: "smallthinker:3b",
    category: "AI & OCR",
    description: "Default Ollama model tag, also switchable in Settings.",
  },
  {
    name: "PDF_PYTHON_BIN",
    defaultValue: "(auto)",
    category: "AI & OCR",
    description:
      "Custom Python executable for scanned PDF/image OCR; falls back to ./.venv-pdf then poppler pdftotext.",
  },
];

export const ENCRYPTED_TABLES = [
  {
    table: "accounts",
    columns: "name, institution, iban",
    purpose: "Protects bank names, custom labels, and full IBAN numbers at rest.",
  },
  {
    table: "transactions",
    columns: "merchant, description, notes, tags",
    purpose: "Keeps every spending narrative, counterparty, and note encrypted.",
  },
  {
    table: "bank_connections",
    columns: "session_id",
    purpose: "Secures Enable Banking PSD2 OAuth session identifiers.",
  },
  {
    table: "documents",
    columns: "All sensitive document fields",
    purpose: "Protects extracted text and source metadata inside SQLite.",
  },
  {
    table: "document_analyses",
    columns: "All analysis payload fields",
    purpose: "Encrypts structured outputs and translated summaries.",
  },
  {
    table: "financial_actions",
    columns: "All action & advisor fields",
    purpose: "Guards AI-suggested cleanups and recorded financial actions.",
  },
] as const;

export const DOCKER_COMMANDS = `git clone https://github.com/SimeDev42/monolith-finance.git
cd monolith-finance
cp .env.example .env
docker compose up -d --build`;

export const NODE_COMMANDS = `git clone https://github.com/SimeDev42/monolith-finance.git
cd monolith-finance
cp .env.example .env
npm install
npx drizzle-kit push
npm run dev`;

export const HTTPS_COMMANDS = `npm run build
npm run start:https        # localhost only
# or expose on your local network:
npm run start:lan:https`;

export const MKCERT_COMMANDS = `brew install mkcert && mkcert -install && rm -rf data/.certs`;

export const OCR_COMMANDS = `python3 -m venv .venv-pdf
.venv-pdf/bin/pip install -r requirements-ocr.txt`;
