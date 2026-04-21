"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const RECENT_CHATS = [
  "Hair salon compliance query",
  "Payroll tax obligations DK",
  "Building permits - trades",
  "Estate agent regulation",
  "HR onboarding checklist",
];

const NAV_ITEMS = [
  {
    label: "New chat",
    href: "/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
    ),
  },
  {
    label: "Connectors",
    href: "/connectors",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
      </svg>
    ),
  },
  {
    label: "Knowledge",
    href: "/knowledge",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const navItemStyle = (active: boolean): React.CSSProperties => ({
    display: "flex",
    alignItems: "center",
    gap: "var(--bs-spacing-150)",
    padding: "var(--bs-spacing-100) var(--bs-spacing-150)",
    borderRadius: "var(--bs-border-radius-100)",
    fontSize: "var(--bs-font-size-sm)",
    fontWeight: 500,
    color: active ? "var(--bs-color-primary-default)" : "var(--bs-text-default)",
    background: active ? "var(--bs-color-primary-container)" : "none",
    textDecoration: "none",
    border: "none",
    cursor: "pointer",
    fontFamily: "inherit",
    width: "100%",
    textAlign: "left",
  });

  return (
    <nav className="bs-nav-drawer" aria-label="Main navigation" style={{ width: 260, flexShrink: 0, background: "var(--bs-surface-base)", borderRight: "1px solid var(--bs-border-default)", display: "flex", flexDirection: "column", height: "100vh", position: "sticky", top: 0 }}>

      {/* Brand */}
      <div style={{ padding: "var(--bs-spacing-200)", borderBottom: "1px solid var(--bs-border-default)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--bs-spacing-100)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="EG" style={{ width: 32, height: 32, borderRadius: "var(--bs-border-radius-100)", flexShrink: 0 }} />
          <span style={{ fontSize: "var(--bs-font-size-md)", fontWeight: 700, color: "var(--bs-text-default)" }}>EG Expert</span>
        </div>
      </div>

      {/* Primary actions */}
      <div style={{ padding: "var(--bs-spacing-150) var(--bs-spacing-100)", display: "flex", flexDirection: "column", gap: 2 }}>
        {/* New chat — timestamp generated on click only, avoids SSR/client mismatch */}
        <button
          className="bs-nav-item"
          style={navItemStyle(false)}
          onClick={() => router.push(`/?t=${Date.now()}`)}
        >
          <span style={{ width: 18, height: 18, flexShrink: 0, display: "flex" }}>
            {NAV_ITEMS[0].icon}
          </span>
          New chat
        </button>

        {NAV_ITEMS.slice(1).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            className="bs-nav-item"
            style={navItemStyle(pathname === item.href)}
          >
            <span style={{ width: 18, height: 18, flexShrink: 0, display: "flex" }}>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </div>

      {/* Recents */}
      <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column", minHeight: 0 }}>
        <span className="bs-nav-section-label" style={{ padding: "var(--bs-spacing-75) var(--bs-spacing-200)", fontSize: "var(--bs-font-size-xs)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--bs-text-muted)", display: "block" }}>
          Recents
        </span>
        <div style={{ flex: 1, overflowY: "auto", padding: "0 var(--bs-spacing-100)" }}>
          {RECENT_CHATS.map((chat) => (
            <button
              key={chat}
              className="bs-nav-item"
              style={{ display: "flex", alignItems: "center", width: "100%", padding: "var(--bs-spacing-100) var(--bs-spacing-150)", borderRadius: "var(--bs-border-radius-100)", fontSize: "var(--bs-font-size-sm)", fontWeight: 400, color: "var(--bs-text-muted)", background: "none", border: "none", cursor: "pointer", textAlign: "left", fontFamily: "inherit", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
            >
              {chat}
            </button>
          ))}
        </div>
      </div>

      {/* Footer — avatar */}
      <div style={{ padding: "var(--bs-spacing-150) var(--bs-spacing-200)", borderTop: "1px solid var(--bs-border-default)", display: "flex", alignItems: "center", gap: "var(--bs-spacing-150)" }}>
        <div
          className="bs-avatar bs-avatar--sm"
          aria-label="Manjeeth Shenoy"
          role="img"
          style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", border: "1.5px solid var(--bs-color-primary-default)", background: "var(--bs-surface-container)", width: "var(--bs-spacing-400)", height: "var(--bs-spacing-400)", fontSize: "var(--bs-font-size-xs)", fontWeight: 500, color: "var(--bs-text-default)", flexShrink: 0 }}
        >
          MS
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: "var(--bs-font-size-sm)", fontWeight: 600, color: "var(--bs-text-default)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>Manjeeth Shenoy</div>
          <div style={{ fontSize: "var(--bs-font-size-xs)", color: "var(--bs-text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>mamsh@eg.dk</div>
        </div>
      </div>
    </nav>
  );
}
