"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

const PROMPTS = [
  "Hair salon compliance",
  "Payroll obligations",
  "Building permits",
  "Estate agent rules",
  "HR onboarding",
];

// --- Typed content blocks ---
type TextBlock = { type: "text"; text: string };
type ImageBlock = { type: "image"; src: string; caption: string };
type LinkBlock = { type: "links"; items: { label: string; url: string; description: string }[] };
type ScheduleBlock = {
  type: "schedule";
  events: { time: string; title: string; location: string; attendees: string[] }[];
  date: string;
};

type ContentBlock = TextBlock | ImageBlock | LinkBlock | ScheduleBlock;
type Message = { role: "user" | "assistant"; blocks: ContentBlock[]; followUps?: string[] };

type MockReply = { blocks: ContentBlock[]; followUps: string[] };

// --- Mock reply data ---
const MOCK_REPLIES: Record<string, MockReply> = {
  "Hair salon compliance": {
    blocks: [
      { type: "text", text: "Hair salons in Denmark must comply with the Danish Health Authority guidelines on hygiene, chemical handling (e.g. dyes, bleaches), and ventilation. Staff must hold relevant certifications and the premises must be registered with the local municipality." },
      { type: "text", text: "A quick tip: the most common compliance gap I see is missing ventilation logs. Make sure your air exchange rates are documented monthly. Inspectors check this first." },
    ],
    followUps: ["What certifications do staff need?", "How do I register with the municipality?", "What do inspectors look for?"],
  },

  "Building permits": {
    blocks: [
      { type: "text", text: "Most structural work on buildings in Denmark requires a byggetilladelse (building permit) from the local municipality. Minor internal changes under 50 m² may be exempt." },
      { type: "image", src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=680&q=80", caption: "Typical permit application process at a Danish Plan & Byg office" },
      { type: "image", src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=680&q=80", caption: "Construction site with active building permit signage (Denmark, 2024)" },
    ],
    followUps: ["What's the typical approval timeline?", "Which changes are exempt from permits?", "Can I appeal a rejected permit?"],
  },

  "Estate agent rules": {
    blocks: [
      { type: "text", text: "Estate agents in Denmark must be licensed under the Lov om formidling af fast ejendom. They must disclose conflicts of interest, provide a valuation report, and hold mandatory professional indemnity insurance." },
      {
        type: "links",
        items: [
          { label: "Lov om formidling af fast ejendom - retsinformation.dk", url: "https://www.retsinformation.dk", description: "The full consolidated act on real-estate brokerage in Denmark." },
          { label: "Ejendomsmæglergruppen - licensing requirements", url: "https://www.danskeadvokater.dk", description: "Official guidance on professional licensing for estate agents." },
          { label: "Consumer ombudsman - agent obligations", url: "https://www.forbrugerombudsmanden.dk", description: "Rules on mandatory disclosure and valuation reports." },
        ],
      },
    ],
    followUps: ["How do I get a real estate license?", "What must be in the valuation report?", "What are the insurance minimums?"],
  },

  "HR onboarding": {
    blocks: [
      { type: "text", text: "Danish employment law requires a written contract (ansættelsesbevis) within 7 days for employees working more than 8 hours per week. I've pulled your Outlook for today's onboarding sessions:" },
      {
        type: "schedule",
        date: "Monday, 21 April 2026",
        events: [
          { time: "09:00 - 09:45", title: "Welcome & IT setup", location: "Room 2B, Copenhagen HQ", attendees: ["Manjeeth Shenoy", "Sara Lindqvist (IT)"] },
          { time: "10:00 - 11:00", title: "HR contract signing with Lena Koch", location: "HR Office, Floor 3", attendees: ["Manjeeth Shenoy", "Lena Koch", "HR Team"] },
          { time: "13:00 - 14:00", title: "Team intro - Salon Cloud BU", location: "Teams call", attendees: ["Manjeeth Shenoy", "Anders Holm", "+4 others"] },
        ],
      },
    ],
    followUps: ["What must the contract include?", "What's the minimum notice period?", "Show me a contract template"],
  },

  "Payroll obligations": {
    blocks: [
      { type: "text", text: "Danish employers must calculate and withhold A-skat (income tax) and AM-bidrag (labour market contribution, 8%) from employee salaries. Payslips must be issued on every pay date and records kept for 5 years." },
      { type: "text", text: "The most common mistake? Forgetting to update tax cards when an employee's situation changes mid-year. Always pull the latest skattefrikort from SKAT before the next payroll run." },
    ],
    followUps: ["How do I pull a skattefrikort from SKAT?", "What goes on the payslip?", "What are the record-keeping rules?"],
  },
};

// --- Block renderers ---
function TextBlockView({ block, fresh, delay = 0 }: { block: TextBlock; fresh?: boolean; delay?: number }) {
  const [displayed, setDisplayed] = useState(fresh ? "" : block.text);
  const [done, setDone] = useState(!fresh);

  useEffect(() => {
    if (!fresh) return;
    setDisplayed("");
    setDone(false);
    const startDelay = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        i++;
        setDisplayed(block.text.slice(0, i));
        if (i >= block.text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, 18);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(startDelay);
  }, [block.text, fresh, delay]);

  return (
    <p style={{ margin: 0, fontSize: "var(--bs-font-size-sm)", lineHeight: 1.65, color: "var(--bs-text-default)" }}>
      {displayed}
      {!done && <span style={{ display: "inline-block", width: 2, height: "1em", background: "var(--bs-text-muted)", marginLeft: 1, verticalAlign: "text-bottom", animation: "caret-blink 0.7s step-end infinite" }} />}
    </p>
  );
}

function ImageBlockView({ block, fresh, delay = 0 }: { block: ImageBlock; fresh?: boolean; delay?: number }) {
  const [showSkeleton, setShowSkeleton] = useState(!!fresh);

  useEffect(() => {
    if (!fresh) return;
    const t = setTimeout(() => setShowSkeleton(false), delay + 2000);
    return () => clearTimeout(t);
  }, [fresh, delay]);

  return (
    <div style={{ borderRadius: "var(--bs-border-radius-150)", overflow: "hidden", border: "1px solid var(--bs-border-default)" }}>
      {showSkeleton ? (
        <div style={{ width: "100%", height: 200, background: "var(--bs-surface-raised)", position: "relative", overflow: "hidden" }}>
          <div className="eg-shimmer" />
        </div>
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={block.src} alt={block.caption} style={{ width: "100%", display: "block", maxHeight: 260, objectFit: "cover", animation: "fade-in-up 300ms ease both" }} />
      )}
      <div style={{ padding: "var(--bs-spacing-100) var(--bs-spacing-150)", background: "var(--bs-surface-raised)", fontSize: "var(--bs-font-size-xs)", color: "var(--bs-text-muted)" }}>
        {showSkeleton ? <span style={{ display: "inline-block", width: 160, height: 12, borderRadius: 4, background: "var(--bs-surface-hover)" }} /> : block.caption}
      </div>
    </div>
  );
}

function SkeletonLine({ width = "100%", height = 12 }: { width?: number | string; height?: number }) {
  return (
    <div style={{ width, height, borderRadius: 4, background: "var(--bs-surface-raised)", position: "relative", overflow: "hidden", flexShrink: 0 }}>
      <div className="eg-shimmer" />
    </div>
  );
}

function LinkBlockView({ block, fresh, delay = 0 }: { block: LinkBlock; fresh?: boolean; delay?: number }) {
  const [show, setShow] = useState(!fresh);
  useEffect(() => {
    if (!fresh) return;
    const t = setTimeout(() => setShow(true), delay + 1200);
    return () => clearTimeout(t);
  }, [fresh, delay]);

  if (!show) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--bs-spacing-75)" }}>
        {block.items.map((_, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", gap: 8, padding: "var(--bs-spacing-150)", borderRadius: "var(--bs-border-radius-100)", background: "var(--bs-surface-raised)", border: "1px solid var(--bs-border-default)" }}>
            <SkeletonLine width="60%" height={13} />
            <SkeletonLine width="85%" height={11} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--bs-spacing-75)", animation: "fade-in-up 250ms ease both" }}>
      {block.items.map((item) => (
        <a
          key={item.url}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "flex", flexDirection: "column", gap: 2, padding: "var(--bs-spacing-150)", borderRadius: "var(--bs-border-radius-100)", background: "var(--bs-surface-raised)", border: "1px solid var(--bs-border-default)", textDecoration: "none", transition: "border-color 150ms" }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--bs-border-neutral-focus)")}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--bs-border-default)")}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "var(--bs-spacing-75)" }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--bs-icon-action)" strokeWidth={1.5} style={{ width: 14, height: 14, flexShrink: 0 }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
            <span style={{ fontSize: "var(--bs-font-size-sm)", fontWeight: 600, color: "var(--bs-text-action)" }}>{item.label}</span>
          </div>
          <span style={{ fontSize: "var(--bs-font-size-xs)", color: "var(--bs-text-muted)", paddingLeft: 22 }}>{item.description}</span>
        </a>
      ))}
    </div>
  );
}

function ScheduleBlockView({ block, fresh, delay = 0 }: { block: ScheduleBlock; fresh?: boolean; delay?: number }) {
  const [show, setShow] = useState(!fresh);
  useEffect(() => {
    if (!fresh) return;
    const t = setTimeout(() => setShow(true), delay + 1400);
    return () => clearTimeout(t);
  }, [fresh, delay]);

  if (!show) {
    return (
      <div style={{ borderRadius: "var(--bs-border-radius-150)", border: "1px solid var(--bs-border-default)", overflow: "hidden" }}>
        {/* Header skeleton */}
        <div style={{ padding: "var(--bs-spacing-100) var(--bs-spacing-200)", background: "var(--bs-color-primary-container)", display: "flex", alignItems: "center", gap: "var(--bs-spacing-100)" }}>
          <SkeletonLine width={16} height={16} />
          <SkeletonLine width={180} height={11} />
        </div>
        {/* Row skeletons */}
        {block.events.map((_, i) => (
          <div key={i} style={{ display: "flex", gap: "var(--bs-spacing-150)", padding: "var(--bs-spacing-150) var(--bs-spacing-200)", borderTop: i > 0 ? "1px solid var(--bs-border-default)" : undefined, background: "var(--bs-surface-base)" }}>
            <SkeletonLine width={72} height={11} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
              <SkeletonLine width="55%" height={13} />
              <SkeletonLine width="40%" height={10} />
              <div style={{ display: "flex", gap: 6 }}>
                <SkeletonLine width={80} height={18} />
                <SkeletonLine width={70} height={18} />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ borderRadius: "var(--bs-border-radius-150)", border: "1px solid var(--bs-border-default)", overflow: "hidden", animation: "fade-in-up 250ms ease both" }}>
      <div style={{ padding: "var(--bs-spacing-100) var(--bs-spacing-200)", background: "var(--bs-color-primary-container)", display: "flex", alignItems: "center", gap: "var(--bs-spacing-100)" }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--bs-brand-400)" strokeWidth={1.5} style={{ width: 15, height: 15, flexShrink: 0 }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
        </svg>
        <span style={{ fontSize: "var(--bs-font-size-xs)", fontWeight: 700, color: "var(--bs-brand-400)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Outlook · {block.date}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {block.events.map((ev, i) => (
          <div key={i} style={{ display: "flex", gap: "var(--bs-spacing-150)", padding: "var(--bs-spacing-150) var(--bs-spacing-200)", borderTop: i > 0 ? "1px solid var(--bs-border-default)" : undefined, background: "var(--bs-surface-base)" }}>
            <div style={{ minWidth: 90, paddingTop: 2 }}>
              <span style={{ fontSize: "var(--bs-font-size-xs)", color: "var(--bs-text-muted)", fontVariantNumeric: "tabular-nums" }}>{ev.time}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontSize: "var(--bs-font-size-sm)", fontWeight: 600, color: "var(--bs-text-default)" }}>{ev.title}</span>
              <div style={{ display: "flex", alignItems: "center", gap: "var(--bs-spacing-75)" }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--bs-icon-muted)" strokeWidth={1.5} style={{ width: 12, height: 12, flexShrink: 0 }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
                <span style={{ fontSize: "var(--bs-font-size-xs)", color: "var(--bs-text-muted)" }}>{ev.location}</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--bs-spacing-50)" }}>
                {ev.attendees.map((a) => (
                  <span key={a} style={{ fontSize: "var(--bs-font-size-2xs)", padding: "1px 8px", borderRadius: "var(--bs-border-radius-full)", background: "var(--bs-surface-raised)", border: "1px solid var(--bs-border-default)", color: "var(--bs-text-muted)" }}>{a}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// textDuration: ms until all preceding text blocks finish typing (passed in from parent)
// richIndex: position among rich blocks only (for staggering images/links/schedule after text)
function FollowUps({ questions, onSelect, delay = 0 }: { questions: string[]; onSelect: (q: string) => void; delay?: number }) {
  const [show, setShow] = useState(delay === 0);
  useEffect(() => {
    if (delay === 0) return;
    const t = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  if (!show) return null;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--bs-spacing-75)", marginTop: "var(--bs-spacing-75)", animation: "fade-in-up 250ms ease both" }}>
      {questions.map((q) => (
        <button
          key={q}
          onClick={() => onSelect(q)}
          style={{ padding: "var(--bs-spacing-75) var(--bs-spacing-150)", borderRadius: "var(--bs-border-radius-full)", fontSize: "var(--bs-font-size-xs)", fontWeight: 500, background: "none", color: "var(--bs-text-action)", border: "1px solid var(--bs-border-neutral-focus)", cursor: "pointer", fontFamily: "inherit", transition: "background 150ms, color 150ms" }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "var(--bs-color-primary-container)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "none"; }}
        >
          {q}
        </button>
      ))}
    </div>
  );
}

function BlockRenderer({ block, fresh, richDelay = 0 }: {
  block: ContentBlock;
  fresh?: boolean;
  richDelay?: number;
}) {
  if (block.type === "text") return <TextBlockView block={block} fresh={fresh} delay={richDelay} />;
  if (block.type === "image") return <ImageBlockView block={block} fresh={fresh} delay={richDelay} />;
  if (block.type === "links") return <LinkBlockView block={block} fresh={fresh} delay={richDelay} />;
  if (block.type === "schedule") return <ScheduleBlockView block={block} fresh={fresh} delay={richDelay} />;
  return null;
}

export default function Home() {
  return (
    <Suspense>
      <ChatPage />
    </Suspense>
  );
}

const THINKING_STEPS: Record<string, string[]> = {
  "Hair salon compliance":  ["Searching EG knowledge base…", "Checking Danish Health Authority guidelines…", "Reviewing certification requirements…"],
  "Building permits":       ["Querying municipal permit database…", "Fetching Plan & Byg regulations…", "Loading related images…"],
  "Estate agent rules":     ["Searching EG knowledge base…", "Cross-referencing Lov om formidling af fast ejendom…", "Fetching source links…"],
  "HR onboarding":          ["Searching EG knowledge base…", "Checking employment law requirements…", "Connecting to Outlook calendar…"],
  "Payroll obligations":    ["Searching EG knowledge base…", "Querying SKAT payroll rules…", "Checking AM-bidrag rates…"],
};
const DEFAULT_STEPS = ["Searching EG knowledge base…", "Analysing your question…", "Preparing response…"];

function ChatPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [thinkingSteps, setThinkingSteps] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    setMessages([]);
    setInput("");
    setLoading(false);
    setThinkingSteps([]);
  }, [searchParams.get("t")]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", blocks: [{ type: "text", text: trimmed }] }]);
    setInput("");
    setLoading(true);
    setThinkingSteps([]);

    const steps = THINKING_STEPS[trimmed] ?? DEFAULT_STEPS;
    // Reveal steps one by one, 700ms apart
    steps.forEach((_, idx) => {
      setTimeout(() => {
        setThinkingSteps(steps.slice(0, idx + 1));
      }, idx * 700);
    });

    // Deliver reply after all steps are shown + short pause
    setTimeout(() => {
      const reply: MockReply = MOCK_REPLIES[trimmed] ?? {
        blocks: [{ type: "text", text: `I can help with that. To get a grounded answer on "${trimmed}", I'd pull from the relevant EG knowledge base and applicable regulations. This is a mocked response. Real LLM integration coming soon.` }],
        followUps: ["Tell me more", "What are my obligations?", "Show me an example"],
      };
      setMessages((prev) => [...prev, { role: "assistant", blocks: reply.blocks, followUps: reply.followUps }]);
      setLoading(false);
      setThinkingSteps([]);
    }, steps.length * 700 + 400);
  }

  const showHero = messages.length === 0;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>

      <style>{`
        @keyframes border-rotate {
          0%   { --angle: 0deg; }
          100% { --angle: 360deg; }
        }
        @property --angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes hero-fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .eg-hero-title {
          animation: hero-fade-in 0.5s cubic-bezier(0.16,1,0.3,1) both;
          animation-delay: 0.05s;
        }
        .eg-hero-composer {
          animation: hero-fade-in 0.5s cubic-bezier(0.16,1,0.3,1) both;
          animation-delay: 0.15s;
        }
        .eg-hero-chips {
          animation: hero-fade-in 0.5s cubic-bezier(0.16,1,0.3,1) both;
          animation-delay: 0.25s;
        }
        @keyframes typing-dot {
          0%, 80%, 100% { opacity: 0.2; transform: scale(0.8); }
          40%            { opacity: 1;   transform: scale(1); }
        }

        .eg-composer-wrap {
          position: relative;
          width: 100%;
          max-width: 680px;
          border-radius: calc(var(--bs-scale-200) + 2px);
          padding: 2px;
          background: conic-gradient(
            from var(--angle),
            var(--bs-neutral-800)  0deg,
            var(--bs-neutral-800)  60deg,
            var(--bs-brand-400)   100deg,
            #ffffff               120deg,
            var(--bs-brand-400)   140deg,
            var(--bs-neutral-800) 180deg,
            var(--bs-neutral-800) 360deg
          );
          animation: border-rotate 2.4s linear infinite;
        }
        .eg-composer-inner {
          background: var(--bs-surface-raised);
          border-radius: var(--bs-border-radius-200);
          padding: var(--bs-spacing-150) var(--bs-spacing-200);
          display: flex;
          align-items: center;
          gap: var(--bs-spacing-150);
        }
        .eg-hero-composer .eg-composer-inner {
          padding: var(--bs-spacing-200) var(--bs-spacing-300);
          gap: var(--bs-spacing-200);
        }
        .eg-hero-composer .eg-input {
          font-size: var(--bs-font-size-lg);
        }
        .eg-hero-composer .eg-send-btn {
          width: 40px; height: 40px;
        }
        .eg-hero-composer .eg-attach-btn {
          width: 40px; height: 40px;
        }
        .eg-composer-wrap--static {
          animation: none;
          background: var(--bs-border-default);
        }
        .eg-attach-btn {
          display: flex; align-items: center; justify-content: center;
          width: 32px; height: 32px;
          border-radius: var(--bs-border-radius-100);
          background: none; border: none; cursor: pointer;
          color: var(--bs-icon-muted); flex-shrink: 0; transition: color 150ms;
        }
        .eg-attach-btn:hover { color: var(--bs-icon-default); }
        .eg-input {
          flex: 1; background: none; border: none; outline: none;
          font-size: var(--bs-font-size-md);
          color: var(--bs-text-default); font-family: inherit;
        }
        .eg-input::placeholder { color: var(--bs-text-muted); }
        .eg-send-btn {
          display: flex; align-items: center; justify-content: center;
          width: 32px; height: 32px; padding: 0;
          border-radius: var(--bs-border-radius-full); flex-shrink: 0;
          border: none; background: var(--bs-color-primary-default);
          cursor: pointer; transition: background 150ms, opacity 150ms;
        }
        .eg-send-btn:hover { background: var(--bs-color-primary-hover); }
        .eg-send-btn:disabled { opacity: 0.4; cursor: not-allowed; }

        .eg-prompt-btn {
          padding: var(--bs-spacing-75) var(--bs-spacing-150);
          border-radius: var(--bs-border-radius-full);
          font-size: var(--bs-font-size-sm); font-weight: 500;
          background: var(--bs-surface-raised); color: var(--bs-text-muted);
          border: 1px solid var(--bs-border-default);
          cursor: pointer; font-family: inherit;
          transition: background 150ms, color 150ms, border-color 150ms;
        }
        .eg-prompt-btn:hover {
          background: var(--bs-surface-hover); color: var(--bs-text-default);
          border-color: var(--bs-border-neutral-focus);
        }

        .eg-message { animation: fade-in-up 200ms ease both; }

        .eg-typing span {
          display: inline-block; width: 6px; height: 6px;
          border-radius: 50%; background: var(--bs-icon-muted); margin: 0 2px;
        }
        .eg-typing span:nth-child(1) { animation: typing-dot 1.2s 0.0s infinite; }
        .eg-typing span:nth-child(2) { animation: typing-dot 1.2s 0.2s infinite; }
        .eg-typing span:nth-child(3) { animation: typing-dot 1.2s 0.4s infinite; }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes caret-blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        @keyframes shimmer {
          from { transform: translateX(-100%); }
          to   { transform: translateX(100%); }
        }
        .eg-shimmer {
          position: absolute; inset: 0;
          background: linear-gradient(90deg, transparent 0%, var(--bs-neutral-800) 50%, transparent 100%);
          animation: shimmer 1.4s ease-in-out infinite;
        }
      `}</style>

      {/* Hero state — fully centered */}
      {showHero && (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "var(--bs-spacing-400)", gap: "var(--bs-spacing-400)" }}>
          <h1 className="eg-hero-title" style={{ fontSize: "clamp(2.5rem, 5vw, 2rem)", fontWeight: 400, color: "var(--bs-text-default)", margin: 0, textAlign: "center", lineHeight: 1.1 }}>
            What are you working on?
          </h1>

          <div className="eg-hero-composer eg-composer-wrap">
            <div className="eg-composer-inner">
              <button className="eg-attach-btn" aria-label="Attach">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} style={{ width: 18, height: 18 }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </button>
              <input ref={inputRef} className="eg-input" type="text" placeholder="Ask anything" aria-label="Chat input" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") send(input); }} />
              <button className="eg-send-btn" aria-label="Send" disabled={!input.trim() || loading} onClick={() => send(input)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2} style={{ width: 16, height: 16 }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
                </svg>
              </button>
            </div>
          </div>

          <div className="eg-hero-chips" style={{ display: "flex", flexWrap: "wrap", gap: "var(--bs-spacing-100)", justifyContent: "center", maxWidth: 680 }}>
            {PROMPTS.map((prompt) => (
              <button key={prompt} className="eg-prompt-btn" onClick={() => send(prompt)}>{prompt}</button>
            ))}
          </div>
        </div>
      )}

      {/* Chat state — messages + pinned composer */}
      {!showHero && (
        <>
          <div style={{ flex: 1, overflowY: "auto" }}>
            <div style={{ maxWidth: 680, width: "100%", margin: "0 auto", padding: "var(--bs-spacing-400) var(--bs-spacing-300)", display: "flex", flexDirection: "column", gap: "var(--bs-spacing-300)" }}>
              {messages.map((msg, i, arr) => (
                <div key={i} className="eg-message" style={{ display: "flex", flexDirection: "column", alignItems: msg.role === "user" ? "flex-end" : "flex-start", gap: "var(--bs-spacing-75)" }}>
                  {msg.role === "assistant" && (
                    <div style={{ display: "flex", alignItems: "center", gap: "var(--bs-spacing-100)" }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/logo.svg" alt="EG" style={{ width: 24, height: 24, borderRadius: "var(--bs-border-radius-100)", flexShrink: 0 }} />
                      <span style={{ fontSize: "var(--bs-font-size-xs)", fontWeight: 600, color: "var(--bs-text-muted)" }}>EG Expert</span>
                    </div>
                  )}
                  {msg.role === "user" ? (
                    <div style={{ maxWidth: "85%", padding: "var(--bs-spacing-150) var(--bs-spacing-200)", borderRadius: "var(--bs-border-radius-200) var(--bs-border-radius-200) var(--bs-border-radius-50) var(--bs-border-radius-200)", background: "var(--bs-color-primary-default)", fontSize: "var(--bs-font-size-sm)", lineHeight: 1.6, color: "#ffffff" }}>
                      {msg.blocks[0].type === "text" ? msg.blocks[0].text : ""}
                    </div>
                  ) : (
                    <>
                      <div style={{ maxWidth: "85%", display: "flex", flexDirection: "column", gap: "var(--bs-spacing-150)", padding: "var(--bs-spacing-150) var(--bs-spacing-200)", borderRadius: "var(--bs-border-radius-200) var(--bs-border-radius-200) var(--bs-border-radius-200) var(--bs-border-radius-50)", background: "var(--bs-surface-base)", border: "1px solid var(--bs-border-default)" }}>
                        {(() => {
                          const isFresh = i === arr.length - 1;
                          const totalTextChars = msg.blocks.reduce((sum, b) => b.type === "text" ? sum + b.text.length : sum, 0);
                          const typingDuration = isFresh ? totalTextChars * 18 : 0;
                          const richDelay = typingDuration + 1000;
                          let charsSoFar = 0;
                          let richIdx = 0;
                          return msg.blocks.map((block, bi) => {
                            if (block.type === "text") {
                              // delay = time for all previous text blocks to finish
                              const delay = isFresh ? charsSoFar * 18 : 0;
                              charsSoFar += block.text.length;
                              return <BlockRenderer key={bi} block={block} fresh={isFresh} richDelay={delay} />;
                            }
                            return <BlockRenderer key={bi} block={block} fresh={isFresh} richDelay={richDelay + richIdx++ * 200} />;
                          });
                        })()}
                      </div>
                      {msg.followUps && msg.followUps.length > 0 && (() => {
                        const isFresh = i === arr.length - 1;
                        const totalTextChars = msg.blocks.reduce((sum, b) => b.type === "text" ? sum + b.text.length : sum, 0);
                        const hasRich = msg.blocks.some(b => b.type !== "text");
                        const richCount = msg.blocks.filter(b => b.type !== "text").length;
                        const followUpDelay = isFresh
                          ? (totalTextChars * 18) + 1000 + (hasRich ? 2000 + richCount * 200 : 0)
                          : 0;
                        return <FollowUps questions={msg.followUps} onSelect={send} delay={followUpDelay} />;
                      })()}
                    </>
                  )}
                </div>
              ))}

              {loading && (
                <div className="eg-message" style={{ display: "flex", alignItems: "flex-start", gap: "var(--bs-spacing-100)" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo.svg" alt="EG" style={{ width: 24, height: 24, borderRadius: "var(--bs-border-radius-100)", flexShrink: 0, marginTop: 2 }} />
                  <div style={{ display: "flex", flexDirection: "column", gap: "var(--bs-spacing-75)", padding: "var(--bs-spacing-150) var(--bs-spacing-200)", borderRadius: "var(--bs-border-radius-200) var(--bs-border-radius-200) var(--bs-border-radius-200) var(--bs-border-radius-50)", background: "var(--bs-surface-base)", border: "1px solid var(--bs-border-default)", minWidth: 200 }}>
                    {thinkingSteps.length === 0 ? (
                      <div className="eg-typing"><span /><span /><span /></div>
                    ) : (
                      thinkingSteps.map((step, si) => (
                        <div key={si} style={{ display: "flex", alignItems: "center", gap: "var(--bs-spacing-100)", animation: "fade-in-up 200ms ease both" }}>
                          {si === thinkingSteps.length - 1 ? (
                            /* last step — still in progress, show spinner */
                            <svg viewBox="0 0 24 24" fill="none" stroke="var(--bs-brand-400)" strokeWidth={2} style={{ width: 13, height: 13, flexShrink: 0, animation: "spin 1s linear infinite" }}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
                            </svg>
                          ) : (
                            /* completed step — checkmark */
                            <svg viewBox="0 0 24 24" fill="none" stroke="var(--bs-color-success-default)" strokeWidth={2.5} style={{ width: 13, height: 13, flexShrink: 0 }}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                            </svg>
                          )}
                          <span style={{ fontSize: "var(--bs-font-size-xs)", color: si === thinkingSteps.length - 1 ? "var(--bs-text-default)" : "var(--bs-text-muted)" }}>{step}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Pinned composer */}
          <div style={{ padding: "var(--bs-spacing-200) var(--bs-spacing-300) var(--bs-spacing-300)", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div className="eg-composer-wrap eg-composer-wrap--static">
              <div className="eg-composer-inner">
                <button className="eg-attach-btn" aria-label="Attach">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} style={{ width: 18, height: 18 }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </button>
                <input ref={inputRef} className="eg-input" type="text" placeholder="Ask anything" aria-label="Chat input" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") send(input); }} />
                <button className="eg-send-btn" aria-label="Send" disabled={!input.trim() || loading} onClick={() => send(input)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2} style={{ width: 16, height: 16 }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
