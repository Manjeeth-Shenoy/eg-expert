"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const FEATURE_PHRASES = [
  "Check Danish payroll obligations in seconds",
  "Pull live Outlook schedules into chat",
  "Get cited compliance answers for any vertical",
  "Search your knowledge base with natural language",
  "Onboard new staff with instant HR guidance",
  "Understand building permit requirements",
  "Stay compliant with estate agent regulations",
  "Connect Jira, Slack and SharePoint to your workflow",
  "Grounded answers from EG knowledge bases",
  "Domain expertise across salons, trades, HR and more",
];

function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.5 + 0.3,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.8,
    }));

    let t = 0;
    function draw() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.016;
      for (const s of stars) {
        const alpha = 0.15 + 0.75 * Math.abs(Math.sin(s.phase + t * s.speed));
        ctx.beginPath();
        ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(2)})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
}

function RotatingPhrases() {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const phrase = FEATURE_PHRASES[index];
    setDisplayed("");
    setTyping(true);

    let i = 0;
    const typeInterval = setInterval(() => {
      i++;
      setDisplayed(phrase.slice(0, i));
      if (i >= phrase.length) {
        clearInterval(typeInterval);
        setTyping(false);
        // Hold for 2.4s then move to next phrase
        setTimeout(() => {
          setIndex((idx) => (idx + 1) % FEATURE_PHRASES.length);
        }, 2400);
      }
    }, 38);

    return () => clearInterval(typeInterval);
  }, [index]);

  return (
    <p style={{
      fontSize: "36px",
      fontWeight: 400,
      color: "#ffffff",
      textAlign: "center",
      maxWidth: 520,
      lineHeight: 1.3,
      margin: 0,
      minHeight: "2.7em",
    }}>
      {displayed}
      <span style={{
        display: "inline-block",
        width: 3,
        height: "0.9em",
        background: "var(--bs-brand-400)",
        marginLeft: 3,
        verticalAlign: "text-bottom",
        opacity: typing ? 1 : 0,
        animation: typing ? "caret-blink 0.7s step-end infinite" : "none",
      }} />
    </p>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ssoLoading, setSsoLoading] = useState(false);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/"), 1200);
  }

  function handleSSO() {
    setSsoLoading(true);
    setTimeout(() => router.push("/"), 1400);
  }

  return (
    <>
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes caret-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }

        .login-container {
          display: flex;
          height: 100vh;
          width: 100%;
          overflow: hidden;
        }
        .login-image {
          flex: 1;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: var(--bs-spacing-400);
          padding: var(--bs-spacing-400);
        }
        .login-image-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .login-image-overlay {
          position: absolute;
          inset: 0;
          background: rgba(5, 10, 25, 0.62);
        }
        .login-form-container {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--bs-spacing-400) 80px;
          background-color: var(--bs-surface-base);
          overflow-y: auto;
        }
        .login-form {
          width: 100%;
          min-width: 360px;
          max-width: 480px;
        }
        .logo {
          display: flex;
          justify-content: flex-start;
          margin-bottom: var(--bs-spacing-300);
        }
        .login-header {
          margin-bottom: var(--bs-spacing-300);
        }
        .login-title {
          font-size: var(--bs-fontsize-heading-h1);
          font-weight: var(--bs-font-weight-bold);
          color: var(--bs-text-default);
          margin: 0 0 var(--bs-spacing-100);
          line-height: 1.2;
        }
        .login-subtitle {
          font-size: var(--bs-font-size-md);
          font-weight: var(--bs-font-weight-regular);
          color: var(--bs-text-muted);
          margin: 0;
        }
        .form {
          display: flex;
          flex-direction: column;
          gap: var(--bs-spacing-200);
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: var(--bs-spacing-75);
        }
        .form-label {
          font-size: var(--bs-font-size-md);
          font-weight: var(--bs-font-weight-medium);
          color: var(--bs-text-default);
        }
        .required { color: var(--bs-text-error, #f87171); }
        .form-input {
          width: 100%;
          box-sizing: border-box;
          height: 56px;
          padding: 0 var(--bs-spacing-200);
          font-size: var(--bs-font-size-md);
          font-family: inherit;
          color: var(--bs-text-default);
          background-color: var(--bs-surface-base);
          border: 1px solid var(--bs-border-default);
          border-radius: var(--bs-border-radius-100);
          outline: none;
          transition: border-color 150ms, box-shadow 150ms;
        }
        .form-input::placeholder { color: var(--bs-text-muted); }
        .form-input:hover { border-color: var(--bs-neutral-400); }
        .form-input:focus {
          border-color: var(--bs-brand-400);
          border-width: 2px;
          box-shadow: 0 0 0 3px var(--bs-color-primary-container);
        }
        .password-input-wrapper { position: relative; width: 100%; }
        .password-input { padding-right: 56px; }
        .password-toggle {
          position: absolute;
          right: var(--bs-spacing-200);
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          padding: var(--bs-spacing-75);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--bs-icon-muted);
          transition: color 150ms;
          border-radius: var(--bs-border-radius-50);
        }
        .password-toggle:hover { color: var(--bs-icon-default); }
        .form-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .checkbox-wrapper {
          display: flex;
          align-items: center;
          gap: var(--bs-spacing-100);
        }
        .checkbox {
          width: 18px;
          height: 18px;
          border: 1px solid var(--bs-border-default);
          border-radius: 3px;
          cursor: pointer;
          accent-color: var(--bs-color-primary-default);
        }
        .checkbox-label {
          font-size: var(--bs-font-size-md);
          color: var(--bs-text-default);
          cursor: pointer;
        }
        .forgot-link {
          font-size: var(--bs-font-size-md);
          font-weight: var(--bs-font-weight-medium);
          color: var(--bs-text-action);
          text-decoration: none;
          transition: color 150ms;
        }
        .forgot-link:hover { color: var(--bs-text-action-hover); text-decoration: underline; }

        .btn {
          width: 100%;
          height: 56px;
          padding: 0 var(--bs-spacing-300);
          font-size: var(--bs-font-size-md);
          font-weight: var(--bs-font-weight-semibold);
          font-family: inherit;
          border-radius: var(--bs-border-radius-100);
          cursor: pointer;
          transition: background 150ms, border-color 150ms, opacity 150ms;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--bs-spacing-100);
        }
        .btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .btn-primary {
          background-color: var(--bs-color-primary-default);
          color: #ffffff;
          border: 1px solid var(--bs-color-primary-default);
        }
        .btn-primary:hover:not(:disabled) { background-color: var(--bs-color-primary-hover); border-color: var(--bs-color-primary-hover); }
        .btn-neutral {
          background-color: var(--bs-color-neutral-container);
          color: var(--bs-text-default);
          border: 1px solid var(--bs-border-default);
        }
        .btn-neutral:hover:not(:disabled) { background-color: var(--bs-surface-hover); border-color: var(--bs-neutral-400); }

        .signup-text {
          text-align: center;
          font-size: var(--bs-font-size-md);
          color: var(--bs-text-muted);
          margin: 0;
        }
        .signup-link {
          font-weight: var(--bs-font-weight-semibold);
          color: var(--bs-text-action);
          text-decoration: none;
        }
        .signup-link:hover { color: var(--bs-text-action-hover); text-decoration: underline; }

        @media (max-width: 968px) {
          .login-image { display: none; }
          .login-form-container { padding: var(--bs-spacing-400); }
        }
      `}</style>

      <div className="login-container">
        {/* Left — background image + overlay + stars + phrases */}
        <div className="login-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/login-bg.webp" alt="" aria-hidden="true" className="login-image-bg" />
          <div className="login-image-overlay" />
          <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--bs-spacing-300)" }}>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: "var(--bs-font-size-xs)", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--bs-brand-400)", margin: "0 0 var(--bs-spacing-100)" }}>What you can do</p>
              <RotatingPhrases />
            </div>
          </div>
        </div>

        {/* Right — form */}
        <div className="login-form-container">
          <div className="login-form">

            {/* Logo */}
            <div className="logo" style={{ display: "flex", alignItems: "center", gap: "var(--bs-spacing-150)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="EG" style={{ width: 64, height: 64, borderRadius: "var(--bs-border-radius-100)" }} />
              <span style={{ fontSize: "var(--bs-font-size-xl)", fontWeight: "var(--bs-font-weight-bold)", color: "var(--bs-text-default)" }}>EG Expert AI</span>
            </div>

            {/* Header */}
            <div className="login-header">
              <h1 className="login-title">Welcome Back</h1>
              <p className="login-subtitle">We&apos;re happy to have you back.</p>
            </div>

            {/* Form */}
            <form className="form" onSubmit={handleLogin}>
              {/* Email */}
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email<span className="required" aria-label="required">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  className="form-input"
                  placeholder="mamsh@eg.dk"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>

              {/* Password */}
              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  Password<span className="required" aria-label="required">*</span>
                </label>
                <div className="password-input-wrapper">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    className="form-input password-input"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((v) => !v)}
                  >
                    {showPassword ? (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 7C14.76 7 17 9.24 17 12c0 .65-.13 1.26-.36 1.83l2.92 2.92C21.07 15.49 22.26 13.86 23 12c-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.96.7L10.17 7.33C10.74 7.13 11.35 7 12 7ZM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27ZM7.53 9.8l1.55 1.55C9.03 11.56 9 11.78 9 12c0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55C13.53 16.8 12.79 17 12 17c-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2ZM11.84 9.02l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01Z"/>
                      </svg>
                    ) : (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5ZM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5Zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3Z"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Remember + forgot */}
              <div className="form-options">
                <div className="checkbox-wrapper">
                  <input
                    type="checkbox"
                    id="remember"
                    className="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  <label htmlFor="remember" className="checkbox-label">Remember Password</label>
                </div>
                <a href="#" className="forgot-link">Forgot Password</a>
              </div>

              {/* Sign in */}
              <button type="submit" className="btn btn-primary" disabled={loading || ssoLoading}>
                {loading ? (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 16, height: 16, animation: "spin 1s linear infinite" }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
                    </svg>
                    Signing in...
                  </>
                ) : "Sign In"}
              </button>

              {/* SSO */}
              <button type="button" className="btn btn-neutral" onClick={handleSSO} disabled={loading || ssoLoading}>
                {ssoLoading ? (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 16, height: 16, animation: "spin 1s linear infinite" }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
                    </svg>
                    Connecting...
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} style={{ width: 18, height: 18 }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 0 1 21.75 8.25Z" />
                    </svg>
                    Sign In with SSO
                  </>
                )}
              </button>

              {/* Sign up */}
              <p className="signup-text">
                Don&apos;t have an account?{" "}
                <a href="#" className="signup-link">Contact your administrator</a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
