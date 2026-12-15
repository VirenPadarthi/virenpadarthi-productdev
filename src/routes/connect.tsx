import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Copy, RefreshCw, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

const APP_NAME = "Viren's Product Studio";
const APP_SLUG = "viren-s-product-studio";

function useMcpUrl() {
  const [url, setUrl] = useState("");
  useEffect(() => {
    setUrl(new URL("/mcp", window.location.origin).toString());
  }, []);
  return url;
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: do nothing on unsupported environments
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-highlight hover:bg-accent"
      aria-label={copied ? "Copied" : `Copy ${label}`}
    >
      {copied ? (
        <Check className="h-4 w-4 text-success" />
      ) : (
        <Copy className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
      )}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function Step({ number, children }: { number: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
        {number}
      </span>
      <span className="text-muted-foreground">{children}</span>
    </li>
  );
}

function ClientCard({
  title,
  icon: Icon,
  children,
  refresh,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  refresh: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:border-highlight/60 hover:shadow-lg">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent">
          <Icon className="h-5 w-5 text-highlight" />
        </div>
        <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      </div>
      <ol className="mt-6 space-y-4">{children}</ol>
      <div className="mt-8 border-t border-border pt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-highlight">After the app changes</p>
        <ol className="mt-4 space-y-3 text-sm text-muted-foreground">{refresh}</ol>
      </div>
    </div>
  );
}

function ClaudeConnectLink({ mcpUrl }: { mcpUrl: string }) {
  const href = useMemo(() => {
    const encodedName = encodeURIComponent(APP_NAME);
    const encodedUrl = encodeURIComponent(mcpUrl);
    return `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=${encodedName}&connectorUrl=${encodedUrl}`;
  }, [mcpUrl]);

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="font-medium text-foreground underline decoration-highlight underline-offset-4 transition-colors hover:text-highlight"
    >
      open this prefilled form
    </a>
  );
}

export const Route = createFileRoute("/connect")({
  head: () => ({
    meta: [
      { title: "Connect an AI assistant — Viren Padarthi" },
      {
        name: "description",
        content:
          "Connect ChatGPT, Claude, or another MCP client to Viren Padarthi's portfolio MCP server.",
      },
      { property: "og:title", content: "Connect an AI assistant — Viren Padarthi" },
      {
        property: "og:description",
        content:
          "Connect ChatGPT, Claude, or another MCP client to Viren Padarthi's portfolio MCP server.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/connect" }],
  }),
  component: ConnectPage,
});

function ConnectPage() {
  const mcpUrl = useMcpUrl();
  const claudeCodeCommand = useMemo(
    () => `claude mcp add --scope user --transport http ${APP_SLUG} '${mcpUrl.replace(/'/g, "'\\''")}'`,
    [mcpUrl],
  );

  return (
    <div className="min-h-screen">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-card/85 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-20">
          <Link
            to="/"
            className="text-base font-semibold tracking-[-0.04em] text-foreground transition-colors hover:text-highlight"
          >
            VP
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-highlight hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back home
          </Link>
        </nav>
      </header>

      <main className="px-6 pb-24 pt-32 md:pt-40">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-highlight" />
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-highlight">Agent integrations</p>
            </div>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl md:text-6xl">
              Connect an AI assistant.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Paste the URL below into ChatGPT, Claude, or any MCP client so it can read this portfolio's tools and content directly.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-highlight">MCP server URL</p>
                <p className={cn("mt-2 break-all font-mono text-sm text-foreground", !mcpUrl && "text-muted-foreground")}>
                  {mcpUrl || "Loading…"}
                </p>
              </div>
              <CopyButton text={mcpUrl} label="MCP server URL" />
            </div>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <ClientCard title="ChatGPT" icon={RefreshCw} refresh={
              <>
                <li>Open ChatGPT's Plugins page and select this app.</li>
                <li>Scroll to "Information" and click "Refresh".</li>
                <li>If the URL changed, delete the app from Plugins and reconnect with the latest URL above.</li>
                <li>Start a new chat and ask ChatGPT to use the app.</li>
              </>
            }>
              <Step number={1}>
                Open{" "}
                <a
                  href="https://chatgpt.com/#settings/Connectors/Advanced"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-foreground underline decoration-highlight underline-offset-4 transition-colors hover:text-highlight"
                >
                  ChatGPT Connectors
                </a>{" "}
                and enable Developer mode.
              </Step>
              <Step number={2}>
                Use{" "}
                <a
                  href="https://chatgpt.com/plugins#settings/Connectors?create-connector=true&redirectAfter=%2Fplugins"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-foreground underline decoration-highlight underline-offset-4 transition-colors hover:text-highlight"
                >
                  the new-connector dialog
                </a>{" "}
                to create a connector.
              </Step>
              <Step number={3}>
                Paste <strong className="text-foreground">{APP_NAME}</strong> as the name and the MCP URL above as the URL.
              </Step>
              <Step number={4}>
                Review the details, check the safety box, and click "Create".
              </Step>
              <Step number={5}>
                Enable the app from the chat composer, then ask ChatGPT to use it.
              </Step>
            </ClientCard>

            <ClientCard title="Claude" icon={RefreshCw} refresh={
              <>
                <li>Open Claude's Connectors page and select this connector.</li>
                <li>Refresh or update the connector's tools.</li>
                <li>If the URL changed, remove the connector and reconnect with the latest URL above.</li>
                <li>Ask Claude to use the app.</li>
              </>
            }>
              <Step number={1}>
                <ClaudeConnectLink mcpUrl={mcpUrl} /> to open the custom connector dialog with the name and URL prefilled.
              </Step>
              <Step number={2}>
                Review the details and click "Add".
              </Step>
              <Step number={3}>
                Enable the connector from the chat composer, then ask Claude to use the app.
              </Step>
            </ClientCard>

            <ClientCard title="Claude Code" icon={Terminal} refresh={
              <>
                <li>Start a new Claude Code session — it loads the latest tools on connect.</li>
                <li>If the URL changed, run <code className="rounded bg-secondary px-1.5 py-0.5 text-foreground">claude mcp remove {APP_SLUG}</code>, then rerun the install command with the latest URL.</li>
                <li>Ask Claude Code to use the app.</li>
              </>
            }>
              <Step number={1}>
                Copy this one-line command and run it in your terminal:
                <div className="mt-3 flex items-start gap-3 rounded-2xl border border-border bg-secondary p-4">
                  {mcpUrl ? (
                    <>
                      <code className="min-w-0 flex-1 break-all text-xs text-foreground">{claudeCodeCommand}</code>
                      <CopyButton text={claudeCodeCommand} label="Claude Code install command" />
                    </>
                  ) : (
                    <span className="text-sm text-muted-foreground">Loading command…</span>
                  )}
                </div>
              </Step>
              <Step number={2}>
                Start Claude Code and run <code className="rounded bg-secondary px-1.5 py-0.5 text-foreground">/mcp</code> to confirm the connection.
              </Step>
              <Step number={3}>
                Ask Claude Code to use the app.
              </Step>
            </ClientCard>

            <ClientCard title="Other MCP clients" icon={RefreshCw} refresh={
              <>
                <li>Open the client's MCP server or connector settings.</li>
                <li>Select the connection created for this app.</li>
                <li>Refresh the tool list, reload the server, or reconnect it.</li>
                <li>If the URL changed, paste the latest URL from above.</li>
                <li>Start a new chat or session and ask the assistant to use the app.</li>
              </>
            }>
              <Step number={1}>
                Open the client's MCP server or custom connector settings.
              </Step>
              <Step number={2}>
                Create a remote MCP server connection.
              </Step>
              <Step number={3}>
                Name it <strong className="text-foreground">{APP_NAME}</strong> and paste the MCP URL above.
              </Step>
              <Step number={4}>
                Finish any sign-in or authorization prompts.
              </Step>
              <Step number={5}>
                Enable the connection, then ask the assistant to use the app.
              </Step>
            </ClientCard>
          </div>

          <div className="mt-16 rounded-3xl border border-border bg-card p-7 md:p-10">
            <h3 className="text-xl font-semibold text-foreground">What the assistant can do</h3>
            <p className="mt-3 text-muted-foreground">
              Once connected, the assistant can read Viren Padarthi's profile, list portfolio projects, pull full project case studies, and grab the resume PDF link — all directly from this site.
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t border-border bg-card px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <Link to="/" className="transition-colors hover:text-foreground">
            Designed and Built by Viren Padarthi.
          </Link>
          <p>© 2026</p>
        </div>
      </footer>
    </div>
  );
}
