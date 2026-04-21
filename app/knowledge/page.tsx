const VERTICALS = [
  { label: "All", count: 24 },
  { label: "Hair Salon", count: 6 },
  { label: "Trades", count: 5 },
  { label: "Real Estate", count: 4 },
  { label: "Accounting", count: 5 },
  { label: "HR & Payroll", count: 4 },
];

const KB_ITEMS = [
  { title: "Hair Salon Licensing Requirements DK", vertical: "Hair Salon", type: "Regulation", updated: "Apr 18, 2026", chunks: 42 },
  { title: "Employee Handbook Template - Salon", vertical: "Hair Salon", type: "Playbook", updated: "Apr 10, 2026", chunks: 18 },
  { title: "Health & Safety Obligations - Trades", vertical: "Trades", type: "Regulation", updated: "Apr 15, 2026", chunks: 37 },
  { title: "Building Permit Process Denmark", vertical: "Trades", type: "Regulation", updated: "Apr 12, 2026", chunks: 29 },
  { title: "Estate Agent Code of Conduct", vertical: "Real Estate", type: "Playbook", updated: "Apr 8, 2026", chunks: 22 },
  { title: "GDPR Obligations for Property Agents", vertical: "Real Estate", type: "Regulation", updated: "Apr 5, 2026", chunks: 15 },
  { title: "VAT Rules for Small Businesses DK", vertical: "Accounting", type: "Regulation", updated: "Apr 16, 2026", chunks: 51 },
  { title: "Payroll Tax Tables 2026", vertical: "HR & Payroll", type: "Reference", updated: "Apr 14, 2026", chunks: 8 },
  { title: "Onboarding Checklist - HR Template", vertical: "HR & Payroll", type: "Playbook", updated: "Apr 11, 2026", chunks: 14 },
];

const TYPE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  Regulation: { bg: "var(--bs-surface-info)", text: "var(--bs-text-info)", border: "var(--bs-border-info)" },
  Playbook: { bg: "var(--bs-surface-success)", text: "var(--bs-text-success)", border: "var(--bs-border-success)" },
  Reference: { bg: "var(--bs-surface-warning)", text: "var(--bs-text-warning)", border: "var(--bs-border-warning)" },
};

const s = {
  page: { padding: "var(--bs-spacing-400)", maxWidth: 960, margin: "0 auto", width: "100%" } as React.CSSProperties,
  title: { fontSize: "var(--bs-font-size-3xl)", fontWeight: 700, color: "var(--bs-text-default)", margin: 0, marginBottom: "var(--bs-spacing-100)" } as React.CSSProperties,
  subtitle: { fontSize: "var(--bs-font-size-md)", color: "var(--bs-text-muted)", margin: "0 0 var(--bs-spacing-300)" } as React.CSSProperties,
  filterRow: { display: "flex", gap: "var(--bs-spacing-100)", flexWrap: "wrap" as const, marginBottom: "var(--bs-spacing-300)" },
  filterChip: (active: boolean): React.CSSProperties => ({
    display: "inline-flex", alignItems: "center", gap: "var(--bs-spacing-50)",
    padding: "var(--bs-spacing-75) var(--bs-spacing-150)",
    borderRadius: "var(--bs-border-radius-full)",
    fontSize: "var(--bs-font-size-xs)", fontWeight: 600,
    border: "1px solid transparent", cursor: "pointer", fontFamily: "inherit",
    background: active ? "var(--bs-color-primary-default)" : "var(--bs-color-neutral-container)",
    color: active ? "var(--bs-text-inverse)" : "var(--bs-text-muted)",
    borderColor: active ? "var(--bs-color-primary-default)" : "var(--bs-border-default)",
  }),
  badge: { display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 18, height: 18, borderRadius: "var(--bs-border-radius-full)", fontSize: "var(--bs-font-size-2xs)", fontWeight: 700, padding: "0 4px", background: "rgba(255,255,255,0.2)", color: "inherit" } as React.CSSProperties,
  table: { width: "100%", borderCollapse: "collapse" as const },
  th: { textAlign: "left" as const, padding: "var(--bs-spacing-100) var(--bs-spacing-150)", fontSize: "var(--bs-font-size-xs)", fontWeight: 700, color: "var(--bs-text-muted)", textTransform: "uppercase" as const, letterSpacing: "0.05em", borderBottom: "1px solid var(--bs-border-default)" },
  tr: { borderBottom: "1px solid var(--bs-border-default)" },
  td: { padding: "var(--bs-spacing-150)", fontSize: "var(--bs-font-size-sm)", color: "var(--bs-text-default)", verticalAlign: "middle" as const },
  tdMuted: { padding: "var(--bs-spacing-150)", fontSize: "var(--bs-font-size-sm)", color: "var(--bs-text-muted)", verticalAlign: "middle" as const },
  chip: (type: string): React.CSSProperties => ({
    display: "inline-flex", alignItems: "center",
    padding: "2px 10px", borderRadius: "var(--bs-border-radius-full)",
    fontSize: "var(--bs-font-size-xs)", fontWeight: 600,
    background: TYPE_COLORS[type]?.bg ?? "var(--bs-surface-container)",
    color: TYPE_COLORS[type]?.text ?? "var(--bs-text-muted)",
    border: `1px solid ${TYPE_COLORS[type]?.border ?? "var(--bs-border-default)"}`,
    whiteSpace: "nowrap",
  }),
  btnAdd: { display: "flex", alignItems: "center", gap: "var(--bs-spacing-75)", padding: "var(--bs-spacing-100) var(--bs-spacing-200)", borderRadius: "var(--bs-border-radius-100)", fontSize: "var(--bs-font-size-sm)", fontWeight: 600, border: "none", cursor: "pointer", fontFamily: "inherit", background: "var(--bs-color-primary-default)", color: "var(--bs-text-inverse)" } as React.CSSProperties,
};

export default function KnowledgePage() {
  return (
    <div style={s.page}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "var(--bs-spacing-300)", gap: "var(--bs-spacing-200)", flexWrap: "wrap" }}>
        <div>
          <h1 style={s.title}>Knowledge</h1>
          <p style={s.subtitle}>Domain knowledge bases that ground EG Expert&apos;s answers.</p>
        </div>
        <button style={s.btnAdd}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 16, height: 16 }}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add source
        </button>
      </div>

      {/* Filter chips */}
      <div style={s.filterRow}>
        {VERTICALS.map((v, i) => (
          <button key={v.label} style={s.filterChip(i === 0)}>
            {v.label}
            <span style={s.badge}>{v.count}</span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: "var(--bs-surface-base)", border: "1px solid var(--bs-border-default)", borderRadius: "var(--bs-border-radius-150)", overflow: "hidden" }}>
        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.th}>Document</th>
              <th style={s.th}>Vertical</th>
              <th style={s.th}>Type</th>
              <th style={s.th}>Chunks</th>
              <th style={s.th}>Updated</th>
              <th style={{ ...s.th, textAlign: "right" }}></th>
            </tr>
          </thead>
          <tbody>
            {KB_ITEMS.map((item) => (
              <tr key={item.title} style={s.tr}>
                <td style={s.td}>
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--bs-spacing-150)" }}>
                    <div style={{ width: 32, height: 32, borderRadius: "var(--bs-border-radius-100)", background: "var(--bs-color-primary-container)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--bs-color-primary-default)", flexShrink: 0 }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} style={{ width: 16, height: 16 }}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                      </svg>
                    </div>
                    <span style={{ fontWeight: 500 }}>{item.title}</span>
                  </div>
                </td>
                <td style={s.tdMuted}>{item.vertical}</td>
                <td style={s.td}><span style={s.chip(item.type)}>{item.type}</span></td>
                <td style={s.tdMuted}>{item.chunks}</td>
                <td style={s.tdMuted}>{item.updated}</td>
                <td style={{ ...s.tdMuted, textAlign: "right" }}>
                  <button style={{ background: "none", border: "none", cursor: "pointer", color: "var(--bs-icon-muted)", padding: "var(--bs-spacing-75)", borderRadius: "var(--bs-border-radius-75)" }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} style={{ width: 16, height: 16 }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
