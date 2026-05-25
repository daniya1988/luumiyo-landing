import React, { useState, useRef, useEffect } from "react";

const FORMSPREE_URL = "https://formspree.io/f/xeoylezk";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');

  :root {
    --bg: #0B0D12;
    --card: #101318;
    --card-2: #171B24;
    --border: rgba(196, 151, 74, 0.22);
    --border-subtle: rgba(240, 235, 224, 0.07);
    --text: #EDE8DA;
    --text-dim: rgba(237, 232, 218, 0.52);
    --gold: #C9974A;
    --gold-lt: #E3B86A;
    --gold-bg: rgba(196, 151, 74, 0.09);
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .page-root {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes shimmer {
    0%   { opacity: 0.5; }
    50%  { opacity: 1; }
    100% { opacity: 0.5; }
  }

  .fu1 { animation: fadeUp 0.9s 0.05s ease both; }
  .fu2 { animation: fadeUp 0.9s 0.2s  ease both; }
  .fu3 { animation: fadeUp 0.9s 0.35s ease both; }
  .fu4 { animation: fadeUp 0.9s 0.5s  ease both; }

  /* ── NAV ─────────────────────────────── */
  .nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 52px;
    border-bottom: 1px solid var(--border-subtle);
    position: sticky;
    top: 0;
    z-index: 100;
    background: rgba(11,13,18,0.9);
    backdrop-filter: blur(14px);
  }

  .logo-block { display: flex; align-items: center; gap: 12px; text-decoration: none; }

  .logo-mark {
    width: 38px; height: 38px;
    border: 1px solid var(--gold);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Cormorant Garamond', serif;
    font-size: 21px; font-weight: 600; color: var(--gold);
    flex-shrink: 0;
    transition: background 0.2s;
  }
  .logo-mark:hover { background: var(--gold-bg); }

  .logo-text-name  { font-size: 15px; font-weight: 600; letter-spacing: -0.01em; color: var(--text); }
  .logo-text-sub   { font-size: 10px; color: var(--text-dim); letter-spacing: 0.09em; text-transform: uppercase; }

  .nav-links {
    display: flex; align-items: center; gap: 34px;
    list-style: none;
    font-size: 13px; font-weight: 400;
    color: var(--text-dim);
  }
  .nav-links a { color: inherit; text-decoration: none; letter-spacing: 0.02em; transition: color 0.2s; }
  .nav-links a:hover { color: var(--text); }

  .btn-gold {
    background: var(--gold);
    color: #0B0D12;
    padding: 10px 22px;
    font-size: 12px; font-weight: 600;
    letter-spacing: 0.08em; text-transform: uppercase;
    border: none; cursor: pointer;
    text-decoration: none; display: inline-block;
    transition: background 0.2s, transform 0.15s;
  }
  .btn-gold:hover { background: var(--gold-lt); transform: translateY(-1px); }

  .btn-outline {
    border: 1px solid var(--border);
    color: var(--text-dim);
    padding: 10px 22px;
    font-size: 12px; font-weight: 500;
    letter-spacing: 0.05em; text-transform: uppercase;
    background: transparent; cursor: pointer;
    text-decoration: none; display: inline-block;
    transition: border-color 0.2s, color 0.2s, transform 0.15s;
  }
  .btn-outline:hover { border-color: var(--gold); color: var(--text); transform: translateY(-1px); }

  /* ── HERO ────────────────────────────── */
  .hero {
    max-width: 1220px; margin: 0 auto;
    padding: 96px 52px 88px;
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 88px; align-items: center;
  }

  .eyebrow {
    display: inline-flex; align-items: center; gap: 11px;
    font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase;
    color: var(--gold); margin-bottom: 30px;
  }
  .eyebrow::before { content: ''; display: block; width: 26px; height: 1px; background: var(--gold); }

  .hero-h1 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(48px, 5vw, 76px);
    font-weight: 500;
    line-height: 1.07;
    letter-spacing: -0.01em;
    margin-bottom: 26px;
  }
  .hero-h1 em { font-style: italic; color: var(--gold); }

  .hero-sub {
    font-size: 16px; line-height: 1.78;
    color: var(--text-dim); max-width: 480px;
    margin-bottom: 42px;
  }

  .hero-ctas { display: flex; gap: 14px; flex-wrap: wrap; align-items: center; }

  /* ── PROFILE CARD ────────────────────── */
  .profile-card {
    background: var(--card);
    border: 1px solid var(--border);
    padding: 36px 38px;
    position: relative; overflow: hidden;
  }
  .profile-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, var(--gold) 0%, transparent 70%);
  }

  .profile-top { display: flex; align-items: center; gap: 16px; margin-bottom: 22px; }

  .avatar {
    width: 66px; height: 66px; border-radius: 50%;
    background: var(--card-2); border: 2px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; overflow: hidden;
  }

  .profile-name  { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 600; }
  .profile-title { font-size: 12px; color: var(--text-dim); margin-top: 2px; line-height: 1.5; }

  .profile-quote {
    font-size: 14px; line-height: 1.75;
    color: var(--text-dim); font-style: italic;
    border-left: 2px solid var(--gold);
    padding-left: 16px; margin-bottom: 22px;
  }

  .li-link {
    display: inline-flex; align-items: center; gap: 8px;
    font-size: 13px; color: var(--gold); text-decoration: none;
    font-weight: 500; transition: opacity 0.2s;
    letter-spacing: 0.01em;
  }
  .li-link:hover { opacity: 0.72; }

  .stat-row {
    display: grid; grid-template-columns: repeat(3,1fr);
    gap: 1px; background: var(--border-subtle); margin-top: 28px;
  }
  .stat-cell {
    background: var(--card); padding: 18px;
    text-align: center;
  }
  .stat-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 30px; font-weight: 600; color: var(--gold);
    line-height: 1; margin-bottom: 4px;
  }
  .stat-lbl { font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-dim); }

  /* ── SECTION COMMON ──────────────────── */
  .section {
    max-width: 1220px; margin: 0 auto;
    padding: 96px 52px;
  }

  .section-lbl {
    font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase;
    color: var(--gold); margin-bottom: 22px;
    display: flex; align-items: center; gap: 10px;
  }
  .section-lbl::after { content: ''; width: 36px; height: 1px; background: var(--gold); }

  .section-h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(36px, 3.5vw, 56px);
    font-weight: 500; line-height: 1.12;
    margin-bottom: 18px;
  }

  .section-lead {
    font-size: 16px; color: var(--text-dim);
    max-width: 520px; line-height: 1.78;
  }

  hr.div { border: none; border-top: 1px solid var(--border-subtle); }

  /* ── PAIN GRID ───────────────────────── */
  .pain-grid {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 2px; background: var(--border-subtle); margin-top: 56px;
  }

  .pain-cell {
    background: var(--card); padding: 34px 38px 34px 44px;
    position: relative;
    transition: background 0.2s;
  }
  .pain-cell:hover { background: var(--card-2); }
  .pain-cell::before {
    content: ''; position: absolute;
    top: 34px; left: 0; width: 3px; height: 22px; background: var(--gold);
  }
  .pain-ghost {
    font-family: 'Cormorant Garamond', serif;
    font-size: 64px; font-weight: 300;
    color: rgba(196,151,74,0.07);
    position: absolute; top: 14px; right: 24px;
    line-height: 1; user-select: none; pointer-events: none;
  }
  .pain-title { font-size: 15px; font-weight: 600; margin-bottom: 10px; letter-spacing: -0.01em; }
  .pain-desc  { font-size: 13px; color: var(--text-dim); line-height: 1.72; }

  /* ── SYSTEM CARDS ────────────────────── */
  .system-card {
    background: var(--card); border: 1px solid var(--border);
    position: relative; overflow: hidden; margin-bottom: 20px;
  }

  .system-head {
    padding: 36px 44px 28px;
    border-bottom: 1px solid var(--border-subtle);
    display: flex; align-items: flex-start;
    justify-content: space-between; gap: 40px;
  }

  .phase-badge {
    font-size: 10px; letter-spacing: 0.13em; text-transform: uppercase;
    color: var(--gold); background: var(--gold-bg);
    border: 1px solid var(--border); padding: 5px 13px;
    margin-bottom: 12px; display: inline-block;
  }

  .system-h3 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 30px; font-weight: 500;
  }

  .system-desc {
    font-size: 13px; color: var(--text-dim);
    max-width: 300px; line-height: 1.72; padding-top: 34px;
    flex-shrink: 0;
  }

  .feature-grid {
    display: grid; grid-template-columns: repeat(3,1fr);
    gap: 1px; background: var(--border-subtle);
  }

  .feat-cell {
    background: var(--card); padding: 28px 30px;
    transition: background 0.2s;
  }
  .feat-cell:hover { background: var(--card-2); }

  .feat-icon {
    width: 36px; height: 36px;
    background: var(--gold-bg); border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 16px;
  }
  .feat-title { font-size: 14px; font-weight: 600; margin-bottom: 8px; letter-spacing: -0.01em; }
  .feat-desc  { font-size: 13px; color: var(--text-dim); line-height: 1.68; }

  /* ── CTA / ABOUT ─────────────────────── */
  .about-cta-wrap {
    max-width: 1220px; margin: 0 auto;
    padding: 96px 52px;
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 80px; align-items: start;
  }

  .about-body {
    font-size: 15px; color: var(--text-dim);
    line-height: 1.78; margin-bottom: 32px;
  }

  .li-card {
    background: var(--card); border: 1px solid var(--border);
    padding: 26px 30px;
    display: flex; align-items: center; gap: 18px;
    margin-bottom: 20px;
    transition: border-color 0.2s;
  }
  .li-card:hover { border-color: rgba(196,151,74,0.5); }

  .li-card-avatar {
    width: 52px; height: 52px; border-radius: 50%;
    background: var(--card-2); border: 2px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }

  .li-card-name  { font-family: 'Cormorant Garamond', serif; font-size: 18px; font-weight: 600; margin-bottom: 2px; }
  .li-card-role  { font-size: 11px; color: var(--text-dim); margin-bottom: 10px; }

  /* ── FORM ────────────────────────────── */
  .form-card {
    background: var(--card); border: 1px solid var(--border);
    padding: 40px; position: relative; overflow: hidden;
  }
  .form-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, var(--gold) 0%, transparent 65%);
  }

  .form-h3 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 28px; font-weight: 500; margin-bottom: 8px;
  }
  .form-sub { font-size: 13px; color: var(--text-dim); margin-bottom: 28px; line-height: 1.65; }

  .field {
    width: 100%; background: var(--card-2);
    border: 1px solid var(--border-subtle);
    padding: 13px 16px; color: var(--text);
    font-family: 'DM Sans', sans-serif; font-size: 14px;
    outline: none; resize: vertical; display: block;
    transition: border-color 0.2s;
  }
  .field:focus  { border-color: var(--gold); }
  .field::placeholder { color: var(--text-dim); }

  .success-msg { text-align: center; padding: 44px 0; }
  .success-h   { font-family: 'Cormorant Garamond', serif; font-size: 30px; margin-bottom: 12px; }
  .success-p   { font-size: 14px; color: var(--text-dim); line-height: 1.72; margin-bottom: 20px; }

  /* ── FOOTER ──────────────────────────── */
  .footer {
    border-top: 1px solid var(--border-subtle);
    padding: 28px 52px;
    display: flex; align-items: center; justify-content: space-between;
    font-size: 12px; color: var(--text-dim);
  }
  .footer a { color: var(--text-dim); text-decoration: none; transition: color 0.2s; }
  .footer a:hover { color: var(--gold); }

  /* ── CHAT ────────────────────────────── */
  .chat-wrap {
    position: fixed; bottom: 24px; right: 24px; z-index: 200;
    display: flex; flex-direction: column; align-items: flex-end; gap: 10px;
  }

  .chat-window {
    width: 316px; background: var(--card);
    border: 1px solid var(--border);
    box-shadow: 0 24px 56px rgba(0,0,0,0.65);
    overflow: hidden;
  }

  .chat-hd {
    padding: 14px 18px;
    background: var(--card-2); border-bottom: 1px solid var(--border-subtle);
    display: flex; justify-content: space-between; align-items: center;
    font-size: 13px; font-weight: 600; letter-spacing: 0.02em;
  }
  .chat-hd-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: var(--gold); margin-right: 8px;
    animation: shimmer 2s ease infinite;
    display: inline-block;
  }
  .chat-close {
    background: none; border: none; color: var(--text-dim);
    cursor: pointer; font-size: 16px; line-height: 1;
    transition: color 0.2s;
  }
  .chat-close:hover { color: var(--text); }

  .chat-msgs {
    padding: 14px; max-height: 270px;
    overflow-y: auto; display: flex; flex-direction: column; gap: 9px;
    font-size: 13px;
  }
  .chat-msgs::-webkit-scrollbar { width: 4px; }
  .chat-msgs::-webkit-scrollbar-thumb { background: var(--border); }

  .msg-a {
    background: var(--card-2); border: 1px solid var(--border-subtle);
    padding: 9px 13px; color: var(--text);
    align-self: flex-start; max-width: 88%;
    line-height: 1.55; white-space: pre-wrap;
  }
  .msg-u {
    background: var(--gold-bg); border: 1px solid var(--border);
    padding: 9px 13px; color: var(--text);
    align-self: flex-end; max-width: 88%; line-height: 1.55;
  }

  .chat-row {
    display: flex; border-top: 1px solid var(--border-subtle);
  }
  .chat-inp {
    flex: 1; background: transparent; border: none;
    padding: 11px 14px; color: var(--text);
    font-family: 'DM Sans', sans-serif; font-size: 13px; outline: none;
  }
  .chat-inp::placeholder { color: var(--text-dim); }
  .chat-send {
    background: var(--gold); color: #0B0D12; border: none;
    padding: 11px 16px; font-size: 12px; font-weight: 600;
    letter-spacing: 0.05em; cursor: pointer; transition: background 0.2s;
  }
  .chat-send:hover { background: var(--gold-lt); }

  .chat-btn {
    width: 50px; height: 50px; background: var(--gold); color: #0B0D12;
    border: none; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 6px 24px rgba(196,151,74,0.38);
    transition: transform 0.15s, background 0.2s;
    flex-shrink: 0;
  }
  .chat-btn:hover { transform: scale(1.07); background: var(--gold-lt); }

  /* ── RESPONSIVE ──────────────────────── */
  @media (max-width: 860px) {
    .nav       { padding: 14px 24px; }
    .nav-links { display: none; }
    .hero      { grid-template-columns: 1fr; gap: 52px; padding: 60px 24px; }
    .section   { padding: 70px 24px; }
    .pain-grid { grid-template-columns: 1fr; }
    .feature-grid { grid-template-columns: 1fr; }
    .system-head  { flex-direction: column; gap: 12px; padding: 26px 24px; }
    .system-desc  { padding-top: 0; max-width: 100%; }
    .about-cta-wrap { grid-template-columns: 1fr; gap: 52px; padding: 70px 24px; }
    .footer { padding: 24px; flex-direction: column; gap: 14px; text-align: center; }
  }
`;

const LinkedInIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const PersonIcon = ({ size = 28, opacity = 0.45 }: { size?: number; opacity?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={`rgba(196,151,74,${opacity})`} strokeWidth="1.4" strokeLinecap="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const icons: Record<string, React.ReactNode> = {
  tools: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/>
      <path d="M8 21h8M12 17v4"/>
    </svg>
  ),
  search: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
    </svg>
  ),
  users: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  mic: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
      <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/>
    </svg>
  ),
  phone: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.38 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.54a16 16 0 0 0 6.29 6.29l.61-1.84a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  ),
  activity: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  ),
  chat: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0B0D12" strokeWidth="2" strokeLinecap="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  ),
};

export default function FinancialAdvisorLandingPage() {
  const [chatOpen, setChatOpen]   = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [leadStep, setLeadStep]   = useState(0);
  const [lead, setLead]           = useState({ name: "", email: "", challenge: "" });
  const [formSent, setFormSent]   = useState(false);
  const [formData, setFormData]   = useState({ name: "", email: "", challenge: "" });
  const [chatMessages, setChatMessages] = useState([
    { role: "agent", text: "Hi — are you a Canadian financial advisor? Tell me your biggest admin headache right now." }
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const sendLead = async (data: typeof lead & { email: string }) => {
    try {
      await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "Chatbot" }),
      });
    } catch { /* silent */ }
  };

  const send = () => {
    if (!chatInput.trim()) return;
    const text  = chatInput.trim();
    const lower = text.toLowerCase();
    const uMsg  = { role: "user", text };
    let reply   = "";

    if (leadStep === 0) {
      setLead(p => ({ ...p, challenge: text }));
      reply = `That's exactly what I help solve. What's your name?`;
      setLeadStep(1);
    } else if (leadStep === 1) {
      setLead(p => ({ ...p, name: text }));
      reply = `Good to meet you, ${text}. What email should Daniyal use to follow up?`;
      setLeadStep(2);
    } else if (leadStep === 2) {
      if (!/@/.test(text)) {
        reply = "Please enter a valid email address.";
      } else {
        const final = { ...lead, email: text };
        setLead(final);
        reply = `Perfect — Daniyal will reach out personally within one business day.\n\nIn the meantime, feel free to connect: linkedin.com/in/daniyals/`;
        sendLead(final);
        setLeadStep(3);
      }
    } else {
      if (lower.includes("price") || lower.includes("cost"))
        reply = "Pricing is scoped to your practice size. A 30-min discovery call gives you an exact number — no obligation.";
      else if (lower.includes("content") || lower.includes("post") || lower.includes("linkedin"))
        reply = "You record a 5-minute voice note each week. From that, 2–3 posts go to LinkedIn and Instagram — written in your voice, with your insights.";
      else if (lower.includes("tool") || lower.includes("ai") || lower.includes("software"))
        reply = "Tools are chosen and configured specifically for Canadian financial advisors — prospect research, CRM integration, meeting prep, and more.";
      else if (lower.includes("canada") || lower.includes("canadian") || lower.includes("compliance"))
        reply = "Everything is built with Canadian regulatory context in mind — IIROC, MFDA, provincial rules. This isn't a generic kit.";
      else
        reply = "Great question — book a 30-minute discovery call with Daniyal to go deeper. No pitch, no pressure.";
    }

    setChatMessages(p => [...p, uMsg, { role: "agent", text: reply }]);
    setChatInput("");
  };

  const handleForm = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, source: "Contact Form" }),
      });
      setFormSent(true);
    } catch { /* silent */ }
  };

  return (
    <>
      <style>{CSS}</style>
      <div className="page-root">

        {/* ── NAV ── */}
        <nav className="nav">
          <a href="#" className="logo-block" style={{ textDecoration: "none" }}>
            <div className="logo-mark">L</div>
            <div>
              <div className="logo-text-name">Luumiyo</div>
              <div className="logo-text-sub">AI · Financial Advisors</div>
            </div>
          </a>
          <ul className="nav-links">
            <li><a href="#problem">The Problem</a></li>
            <li><a href="#system">The System</a></li>
            <li><a href="#about">About</a></li>
            <li>
              <a
                href="https://www.linkedin.com/in/daniyals/"
                target="_blank" rel="noopener noreferrer"
                className="li-link"
                style={{ fontSize: 12 }}
              >
                <LinkedInIcon /> Daniyal S.
              </a>
            </li>
            <li><a href="#contact" className="btn-gold">Book a Call</a></li>
          </ul>
        </nav>

        {/* ── HERO ── */}
        <section className="hero">
          <div className="fu1">
            <div className="eyebrow">For Canadian Financial Advisors</div>
            <h1 className="hero-h1">
              Stop losing clients<br />
              to <em>paperwork.</em>
            </h1>
            <p className="hero-sub">
              I help Canadian financial advisors eliminate admin and grow their personal brand using AI — so you can focus on clients instead of keyboards.
            </p>
            <div className="hero-ctas">
              <a href="#contact" className="btn-gold">Book a Discovery Call</a>
              <a href="#system" className="btn-outline">See How It Works</a>
            </div>
          </div>

          <div className="fu2">
            <div className="profile-card">
              <div className="profile-top">
                <div className="avatar"><img src="/daniyal-profile.jpg" alt="Daniyal S." style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} /></div>
                <div>
                  <div className="profile-name">Daniyal S.</div>
                  <div className="profile-title">AI Implementation Consultant<br />Toronto, Canada</div>
                </div>
              </div>
              <p className="profile-quote">
                "I remove the friction between you and the clients who need you most — so your expertise becomes your brand, not your burden."
              </p>
              <a
                href="https://www.linkedin.com/in/daniyals/"
                target="_blank" rel="noopener noreferrer"
                className="li-link"
              >
                <LinkedInIcon />
                linkedin.com/in/daniyals
              </a>
              <div className="stat-row">
                <div className="stat-cell">
                  <div className="stat-num">8–10</div>
                  <div className="stat-lbl">Posts / mo</div>
                </div>
                <div className="stat-cell">
                  <div className="stat-num">5 min</div>
                  <div className="stat-lbl">Voice Note</div>
                </div>
                <div className="stat-cell">
                  <div className="stat-num">∞</div>
                  <div className="stat-lbl">Hours Saved</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <hr className="div" />

        {/* ── PROBLEM ── */}
        <section id="problem" className="section">
          <div className="section-lbl">The Problem</div>
          <h2 className="section-h2">
            Brilliant with clients.<br />
            Buried in admin.
          </h2>
          <p className="section-lead">
            You didn't spend years building expertise to become a data-entry clerk. Yet here you are, spending evenings on things that don't grow your practice.
          </p>

          <div className="pain-grid">
            {[
              {
                num: "01",
                title: "Hours lost to admin every single week",
                desc: "Client notes, CRM updates, compliance paperwork, email follow-ups — it never ends, and none of it grows your book.",
              },
              {
                num: "02",
                title: "Invisible online while competitors grow",
                desc: "Younger advisors are building audiences on LinkedIn and Instagram. You have better insights — just no time to share them.",
              },
              {
                num: "03",
                title: "Walking into meetings unprepared",
                desc: "Without a systematic prospect research process, every new client meeting starts from scratch instead of from a position of strength.",
              },
              {
                num: "04",
                title: "Software your team won't actually use",
                desc: "You've bought tools before. They sit unused because nobody trained properly and the workflow never stuck.",
              },
            ].map(p => (
              <div key={p.num} className="pain-cell">
                <div className="pain-ghost">{p.num}</div>
                <div className="pain-title">{p.title}</div>
                <p className="pain-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <hr className="div" />

        {/* ── SYSTEM ── */}
        <section id="system" className="section">
          <div className="section-lbl">The System</div>
          <h2 className="section-h2">
            Two phases.<br />
            One clean outcome.
          </h2>
          <p className="section-lead" style={{ marginBottom: 48 }}>
            A foundation that actually works, followed by ongoing growth that runs in the background while you focus on clients.
          </p>

          {/* Phase 1 */}
          <div className="system-card">
            <div className="system-head">
              <div>
                <div className="phase-badge">Phase 1 · Foundation Setup</div>
                <div className="system-h3">Implementation & Configuration</div>
              </div>
              <p className="system-desc">
                A one-time setup configured specifically for Canadian financial advisors — not a generic AI starter kit dropped in your inbox.
              </p>
            </div>
            <div className="feature-grid">
              <div className="feat-cell">
                <div className="feat-icon">{icons.tools}</div>
                <div className="feat-title">AI Tools Implementation</div>
                <p className="feat-desc">
                  Tools selected and configured around your Canadian advisory workflow — from CRM integration to client communication. Built for how you actually work.
                </p>
              </div>
              <div className="feat-cell">
                <div className="feat-icon">{icons.search}</div>
                <div className="feat-title">Prospect Research System</div>
                <p className="feat-desc">
                  Walk into every new client meeting fully prepared. An automated brief system surfaces the right context before every conversation.
                </p>
              </div>
              <div className="feat-cell">
                <div className="feat-icon">{icons.users}</div>
                <div className="feat-title">Staff Training</div>
                <p className="feat-desc">
                  Everything actually gets used. Your team is trained properly so the new workflow becomes second nature — not shelf-ware.
                </p>
              </div>
            </div>
          </div>

          {/* Phase 2 */}
          <div className="system-card">
            <div className="system-head">
              <div>
                <div className="phase-badge">Phase 2 · Ongoing Growth</div>
                <div className="system-h3">Brand & AI Support Retainer</div>
              </div>
              <p className="system-desc">
                Monthly retainer. Your brand grows on LinkedIn and Instagram while your AI tools stay sharp — without adding to your workload.
              </p>
            </div>
            <div className="feature-grid">
              <div className="feat-cell">
                <div className="feat-icon">{icons.mic}</div>
                <div className="feat-title">8–10 Posts per Month</div>
                <p className="feat-desc">
                  Record a 5-minute voice note each week. That becomes 8–10 Instagram and LinkedIn posts per month — in your voice, with your expertise, ready to publish.
                </p>
              </div>
              <div className="feat-cell">
                <div className="feat-icon">{icons.phone}</div>
                <div className="feat-title">Monthly Strategy Call</div>
                <p className="feat-desc">
                  A dedicated call each month to review what's working, refine content direction, and align your AI tools with where your practice is heading.
                </p>
              </div>
              <div className="feat-cell">
                <div className="feat-icon">{icons.activity}</div>
                <div className="feat-title">AI Tools Monitoring</div>
                <p className="feat-desc">
                  Ongoing support, performance monitoring, and first access to new tools as the market evolves. You're always ahead — without doing the research yourself.
                </p>
              </div>
            </div>
          </div>
        </section>

        <hr className="div" />

        {/* ── ABOUT + CTA ── */}
        <section id="contact" className="about-cta-wrap">

          {/* About */}
          <div id="about">
            <div className="section-lbl">Who You're Working With</div>
            <h2 className="section-h2" style={{ fontSize: "clamp(30px, 3vw, 46px)" }}>
              Not an agency.<br />A specialist.
            </h2>
            <p className="about-body">
              This isn't a generic AI consulting firm selling the same package to every industry. Every system built here is designed specifically for the Canadian financial advisory world — the compliance context, the client relationships, the regulatory nuance that other consultants miss.
            </p>
            <p className="about-body" style={{ marginBottom: 32 }}>
              The first conversation is always a discovery call — no pitch, no pressure. A clear look at where AI can actually move the needle for your practice.
            </p>

            <a
              href="https://www.linkedin.com/in/daniyals/"
              target="_blank" rel="noopener noreferrer"
              className="li-card"
              style={{ textDecoration: "none", display: "flex" }}
            >
              <div className="li-card-avatar"><img src="/daniyal-profile.jpg" alt="Daniyal S." style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} /></div>
              <div>
                <div className="li-card-name">Daniyal S.</div>
                <div className="li-card-role">AI Implementation Consultant · Toronto, Canada</div>
                <span className="li-link" style={{ pointerEvents: "none" }}>
                  <LinkedInIcon />
                  View LinkedIn Profile
                </span>
              </div>
            </a>

            <p style={{ fontSize: 12, color: "var(--text-dim)", lineHeight: 1.65, marginTop: 14 }}>
              Daniyal works exclusively with Canadian financial advisors — follow on LinkedIn to see the kind of insights shared with clients.
            </p>
          </div>

          {/* Form */}
          <div className="form-card">
            {formSent ? (
              <div className="success-msg">
                <div className="success-h">Message received.</div>
                <p className="success-p">
                  Daniyal will follow up personally within one business day. In the meantime, connect on LinkedIn to see what's possible.
                </p>
                <a
                  href="https://www.linkedin.com/in/daniyals/"
                  target="_blank" rel="noopener noreferrer"
                  className="li-link"
                >
                  <LinkedInIcon /> Connect on LinkedIn
                </a>
              </div>
            ) : (
              <>
                <h3 className="form-h3">Book a Discovery Call</h3>
                <p className="form-sub">30 minutes. No pitch. We'll identify exactly where AI can help your practice grow.</p>
                <form onSubmit={handleForm} style={{ display: "flex", flexDirection: "column", gap: 13 }}>
                  <input
                    className="field"
                    placeholder="Your Name"
                    required
                    value={formData.name}
                    onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                  />
                  <input
                    className="field"
                    type="email"
                    placeholder="Your Email"
                    required
                    value={formData.email}
                    onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                  />
                  <textarea
                    className="field"
                    rows={4}
                    placeholder="What's your biggest time drain right now? (admin, content, prospect research...)"
                    value={formData.challenge}
                    onChange={e => setFormData(p => ({ ...p, challenge: e.target.value }))}
                  />
                  <button
                    type="submit"
                    className="btn-gold"
                    style={{ width: "100%", textAlign: "center", padding: "14px", fontSize: 12 }}
                  >
                    Request Discovery Call
                  </button>
                  <p style={{ fontSize: 11, color: "var(--text-dim)", textAlign: "center", lineHeight: 1.6 }}>
                    Or connect directly on{" "}
                    <a
                      href="https://www.linkedin.com/in/daniyals/"
                      target="_blank" rel="noopener noreferrer"
                      style={{ color: "var(--gold)", textDecoration: "none" }}
                    >
                      LinkedIn
                    </a>
                  </p>
                </form>
              </>
            )}
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="footer">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div className="logo-mark" style={{ width: 28, height: 28, fontSize: 15 }}>L</div>
            <span>© {new Date().getFullYear()} Luumiyo &mdash; For Canadian Financial Advisors</span>
          </div>
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            <a
              href="https://www.linkedin.com/in/daniyals/"
              target="_blank" rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: 7 }}
            >
              <LinkedInIcon /> Daniyal on LinkedIn
            </a>
            <a href="#contact">Book a Call</a>
          </div>
        </footer>

        {/* ── CHATBOT ── */}
        <div className="chat-wrap">
          {chatOpen && (
            <div className="chat-window">
              <div className="chat-hd">
                <span><span className="chat-hd-dot" />Ask Daniyal</span>
                <button className="chat-close" onClick={() => setChatOpen(false)}>✕</button>
              </div>
              <div className="chat-msgs">
                {chatMessages.map((m, i) => (
                  <div key={i} className={m.role === "agent" ? "msg-a" : "msg-u"}>{m.text}</div>
                ))}
                <div ref={endRef} />
              </div>
              <div className="chat-row">
                <input
                  className="chat-inp"
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && send()}
                  placeholder="Type a message..."
                />
                <button className="chat-send" onClick={send}>Send</button>
              </div>
            </div>
          )}
          <button className="chat-btn" onClick={() => setChatOpen(o => !o)}>
            {icons.chat}
          </button>
        </div>

      </div>
    </>
  );
}
