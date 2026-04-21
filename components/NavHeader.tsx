"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Bot, Bell, Settings, ChevronDown } from "lucide-react";

const NAV_LINKS = [
  { label: "Chat", href: "#" },
  { label: "Connectors", href: "#" },
  { label: "Knowledge", href: "#" },
];

export default function NavHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bs-nav-header" role="banner">
      <div className="bs-nav-header-inner">
        {/* Left — logo + nav */}
        <div className="bs-nav-header-left">
          <Link href="/" className="bs-nav-brand" aria-label="EG Expert home">
            <span className="bs-nav-brand-icon" aria-hidden="true">
              <Bot size={20} />
            </span>
            <span className="bs-nav-brand-name">EG Expert</span>
          </Link>

          <nav className="bs-nav-links" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="bs-nav-link">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right — actions */}
        <div className="bs-nav-header-right">
          <button className="bs-nav-icon-btn" aria-label="Notifications">
            <Bell size={18} />
          </button>
          <button className="bs-nav-icon-btn" aria-label="Settings">
            <Settings size={18} />
          </button>

          <button className="bs-nav-avatar-btn" aria-label="Account menu" aria-haspopup="true">
            <span className="bs-nav-avatar">MS</span>
            <ChevronDown size={14} className="bs-nav-avatar-chevron" aria-hidden="true" />
          </button>

          {/* Mobile hamburger */}
          <button
            className="bs-nav-hamburger"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav id="mobile-nav" className="bs-mobile-nav" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="bs-mobile-nav-link"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}

      <style>{`
        .bs-nav-header {
          background: var(--bs-surface-base);
          border-bottom: 1px solid var(--bs-border-default);
          position: sticky;
          top: 0;
          z-index: 200;
          width: 100%;
        }
        .bs-nav-header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--bs-spacing-150) var(--bs-spacing-300);
          max-width: 1440px;
          margin: 0 auto;
          gap: var(--bs-spacing-300);
        }
        .bs-nav-header-left {
          display: flex;
          align-items: center;
          gap: var(--bs-spacing-400);
        }
        .bs-nav-header-right {
          display: flex;
          align-items: center;
          gap: var(--bs-spacing-100);
        }
        .bs-nav-brand {
          display: flex;
          align-items: center;
          gap: var(--bs-spacing-100);
          text-decoration: none;
          color: var(--bs-text-default);
          flex-shrink: 0;
        }
        .bs-nav-brand-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          background: var(--bs-color-primary-default);
          border-radius: var(--bs-border-radius-100);
          color: var(--bs-text-inverse);
        }
        .bs-nav-brand-name {
          font-size: var(--bs-font-size-md);
          font-weight: 700;
          color: var(--bs-text-default);
          white-space: nowrap;
        }
        .bs-nav-links {
          display: flex;
          align-items: center;
          gap: var(--bs-spacing-50);
        }
        .bs-nav-link {
          padding: var(--bs-spacing-75) var(--bs-spacing-150);
          border-radius: var(--bs-border-radius-100);
          font-size: var(--bs-font-size-sm);
          font-weight: 500;
          color: var(--bs-text-muted);
          text-decoration: none;
          transition: background 150ms, color 150ms;
          white-space: nowrap;
        }
        .bs-nav-link:hover {
          background: var(--bs-surface-hover);
          color: var(--bs-text-default);
        }
        .bs-nav-link:focus-visible {
          outline: 2px solid var(--bs-border-neutral-focus);
          outline-offset: 2px;
        }
        .bs-nav-icon-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: var(--bs-spacing-400);
          height: var(--bs-spacing-400);
          border-radius: var(--bs-border-radius-100);
          background: none;
          border: none;
          cursor: pointer;
          color: var(--bs-icon-muted);
          transition: background 150ms, color 150ms;
        }
        .bs-nav-icon-btn:hover {
          background: var(--bs-surface-hover);
          color: var(--bs-icon-default);
        }
        .bs-nav-icon-btn:focus-visible {
          outline: 2px solid var(--bs-border-neutral-focus);
          outline-offset: 2px;
        }
        .bs-nav-avatar-btn {
          display: flex;
          align-items: center;
          gap: var(--bs-spacing-75);
          padding: var(--bs-spacing-50) var(--bs-spacing-100);
          border-radius: var(--bs-border-radius-100);
          background: none;
          border: 1px solid var(--bs-border-neutral-container);
          cursor: pointer;
          transition: background 150ms;
        }
        .bs-nav-avatar-btn:hover {
          background: var(--bs-surface-hover);
        }
        .bs-nav-avatar-btn:focus-visible {
          outline: 2px solid var(--bs-border-neutral-focus);
          outline-offset: 2px;
        }
        .bs-nav-avatar {
          width: 24px;
          height: 24px;
          border-radius: var(--bs-border-radius-full);
          background: var(--bs-color-primary-default);
          color: var(--bs-text-inverse);
          font-size: var(--bs-font-size-2xs);
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .bs-nav-avatar-chevron {
          color: var(--bs-icon-muted);
        }
        .bs-nav-hamburger {
          display: none;
          align-items: center;
          justify-content: center;
          width: var(--bs-spacing-400);
          height: var(--bs-spacing-400);
          border-radius: var(--bs-border-radius-100);
          background: none;
          border: none;
          cursor: pointer;
          color: var(--bs-icon-default);
        }
        .bs-nav-hamburger:focus-visible {
          outline: 2px solid var(--bs-border-neutral-focus);
          outline-offset: 2px;
        }
        .bs-mobile-nav {
          display: flex;
          flex-direction: column;
          padding: var(--bs-spacing-100) var(--bs-spacing-200) var(--bs-spacing-200);
          border-top: 1px solid var(--bs-border-default);
          gap: var(--bs-spacing-25);
        }
        .bs-mobile-nav-link {
          padding: var(--bs-spacing-100) var(--bs-spacing-150);
          border-radius: var(--bs-border-radius-100);
          font-size: var(--bs-font-size-sm);
          font-weight: 500;
          color: var(--bs-text-muted);
          text-decoration: none;
          transition: background 150ms, color 150ms;
        }
        .bs-mobile-nav-link:hover {
          background: var(--bs-surface-hover);
          color: var(--bs-text-default);
        }
        @media (max-width: 768px) {
          .bs-nav-links {
            display: none;
          }
          .bs-nav-hamburger {
            display: flex;
          }
        }
      `}</style>
    </header>
  );
}
