const CONNECTORS = [
  {
    name: "Outlook",
    description: "Read emails, send messages, and manage your inbox.",
    scope: "User",
    status: "connected",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} style={{ width: 24, height: 24 }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    name: "Gmail",
    description: "Access your Google inbox and send emails on your behalf.",
    scope: "User",
    status: "connected",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} style={{ width: 24, height: 24 }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    name: "Google Calendar",
    description: "View and create calendar events, find availability.",
    scope: "User",
    status: "disconnected",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} style={{ width: 24, height: 24 }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
      </svg>
    ),
  },
  {
    name: "Jira",
    description: "Create and manage issues, search projects, update tickets.",
    scope: "Tenant",
    status: "connected",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} style={{ width: 24, height: 24 }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25Z" />
      </svg>
    ),
  },
  {
    name: "Slack",
    description: "Post messages, search channels, and notify team members.",
    scope: "Tenant",
    status: "disconnected",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} style={{ width: 24, height: 24 }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
      </svg>
    ),
  },
  {
    name: "SharePoint",
    description: "Browse documents, search files, and access shared libraries.",
    scope: "Tenant",
    status: "disconnected",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} style={{ width: 24, height: 24 }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
      </svg>
    ),
  },
];

const s = {
  page: { padding: "var(--bs-spacing-400)", maxWidth: 960, margin: "0 auto", width: "100%" } as React.CSSProperties,
  header: { marginBottom: "var(--bs-spacing-400)" } as React.CSSProperties,
  title: { fontSize: "var(--bs-font-size-3xl)", fontWeight: 700, color: "var(--bs-text-default)", margin: 0, marginBottom: "var(--bs-spacing-100)" } as React.CSSProperties,
  subtitle: { fontSize: "var(--bs-font-size-md)", color: "var(--bs-text-muted)", margin: 0 } as React.CSSProperties,
  sectionLabel: { fontSize: "var(--bs-font-size-xs)", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: "0.05em", color: "var(--bs-text-muted)", marginBottom: "var(--bs-spacing-150)", display: "block" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "var(--bs-spacing-200)" } as React.CSSProperties,
  card: { background: "var(--bs-surface-base)", border: "1px solid var(--bs-border-default)", borderRadius: "var(--bs-border-radius-150)", padding: "var(--bs-spacing-300)", display: "flex", flexDirection: "column" as const, gap: "var(--bs-spacing-150)" },
  cardTop: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "var(--bs-spacing-150)" } as React.CSSProperties,
  cardIcon: { width: 48, height: 48, borderRadius: "var(--bs-border-radius-100)", background: "var(--bs-color-primary-container)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--bs-color-primary-default)", flexShrink: 0 } as React.CSSProperties,
  cardName: { fontSize: "var(--bs-font-size-md)", fontWeight: 700, color: "var(--bs-text-default)", margin: 0 } as React.CSSProperties,
  cardDesc: { fontSize: "var(--bs-font-size-sm)", color: "var(--bs-text-muted)", margin: 0, lineHeight: "var(--bs-line-height-normal)" } as React.CSSProperties,
  cardFooter: { display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto", paddingTop: "var(--bs-spacing-100)" } as React.CSSProperties,
  scopeChip: { display: "inline-flex", alignItems: "center", gap: "var(--bs-spacing-50)", padding: "var(--bs-spacing-50) var(--bs-spacing-150)", borderRadius: "var(--bs-border-radius-full)", fontSize: "var(--bs-font-size-xs)", fontWeight: 600, background: "var(--bs-color-neutral-container)", color: "var(--bs-text-muted)", border: "1px solid var(--bs-border-default)" } as React.CSSProperties,
  btnConnect: { padding: "var(--bs-spacing-75) var(--bs-spacing-150)", borderRadius: "var(--bs-border-radius-100)", fontSize: "var(--bs-font-size-sm)", fontWeight: 600, border: "none", cursor: "pointer", fontFamily: "inherit", background: "var(--bs-color-primary-default)", color: "var(--bs-text-inverse)" } as React.CSSProperties,
  btnDisconnect: { padding: "var(--bs-spacing-75) var(--bs-spacing-150)", borderRadius: "var(--bs-border-radius-100)", fontSize: "var(--bs-font-size-sm)", fontWeight: 600, cursor: "pointer", fontFamily: "inherit", background: "var(--bs-color-neutral-container)", color: "var(--bs-text-muted)", border: "1px solid var(--bs-border-default)" } as React.CSSProperties,
};

export default function ConnectorsPage() {
  const userConnectors = CONNECTORS.filter((c) => c.scope === "User");
  const tenantConnectors = CONNECTORS.filter((c) => c.scope === "Tenant");

  return (
    <div style={s.page}>
      <div style={s.header}>
        <h1 style={s.title}>Connectors</h1>
        <p style={s.subtitle}>Connect your tools and services so EG Expert can take action on your behalf.</p>
      </div>

      <section style={{ marginBottom: "var(--bs-spacing-400)" }}>
        <span style={s.sectionLabel}>Your connections</span>
        <div style={s.grid}>
          {userConnectors.map((c) => (
            <ConnectorCard key={c.name} connector={c} />
          ))}
        </div>
      </section>

      <section>
        <span style={s.sectionLabel}>Workspace connections</span>
        <div style={s.grid}>
          {tenantConnectors.map((c) => (
            <ConnectorCard key={c.name} connector={c} />
          ))}
        </div>
      </section>
    </div>
  );
}

function ConnectorCard({ connector }: { connector: typeof CONNECTORS[0] }) {
  const connected = connector.status === "connected";
  return (
    <div style={s.card}>
      <div style={s.cardTop}>
        <div style={s.cardIcon}>{connector.icon}</div>
        <span
          className={connected ? "bs-chip bs-chip-success" : "bs-chip bs-chip-neutral"}
          style={{ display: "inline-flex", alignItems: "center", padding: "2px 10px", borderRadius: "var(--bs-border-radius-full)", fontSize: "var(--bs-font-size-xs)", fontWeight: 600, background: connected ? "var(--bs-surface-success)" : "var(--bs-surface-container)", color: connected ? "var(--bs-text-success)" : "var(--bs-text-muted)", border: `1px solid ${connected ? "var(--bs-border-success)" : "var(--bs-border-default)"}` }}
        >
          {connected ? "Connected" : "Not connected"}
        </span>
      </div>
      <div>
        <h3 style={s.cardName}>{connector.name}</h3>
      </div>
      <p style={s.cardDesc}>{connector.description}</p>
      <div style={s.cardFooter}>
        <span style={s.scopeChip}>{connector.scope} scope</span>
        <button style={connected ? s.btnDisconnect : s.btnConnect}>
          {connected ? "Disconnect" : "Connect"}
        </button>
      </div>
    </div>
  );
}
