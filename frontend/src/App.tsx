import { useState, type FormEvent } from 'react';
import Markdown from 'react-markdown';
import './markdown.css';
import { completePassword, signIn, type Challenge } from './auth';
import type { ChatResult, Message, RuntimeConfig } from './types';

const suggestions = ['What should I do when an inbound pallet is damaged?', 'What checks are required before confirming putaway?', 'What if the pick face is empty?', 'Who verifies a trailer before loading?', 'How are inventory differences escalated?', 'How is a quality hold handled?'];
const domains = ['All', 'Inbound', 'Inventory', 'Outbound', 'Quality', 'Safety'];

export default function App({ config }: { config: RuntimeConfig }) {
  const [token, setToken] = useState(''); const [challenge, setChallenge] = useState<Challenge>();
  const [authError, setAuthError] = useState(''); const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState(''); const [domain, setDomain] = useState('All');
  const [sessionId, setSessionId] = useState(''); const [busy, setBusy] = useState(false); const [error, setError] = useState('');

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setAuthError(''); const data = new FormData(event.currentTarget);
    try { const result = await signIn(config, String(data.get('email')), String(data.get('password'))); if (result.token) setToken(result.token); else setChallenge(result.challenge); }
    catch { setAuthError('Sign-in failed. Check your credentials or contact the demo owner.'); }
  }
  async function changePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const password = String(new FormData(event.currentTarget).get('newPassword'));
    try { setToken(await completePassword(challenge!, password)); setChallenge(undefined); } catch { setAuthError('Password update failed. Use at least 12 characters with upper/lowercase, a number, and a symbol.'); }
  }
  async function send(text = question) {
    const clean = text.trim(); if (!clean || busy) return; setBusy(true); setError(''); setQuestion(''); setMessages((m) => [...m, { role: 'user', text: clean }]);
    try {
      const response = await fetch(`${config.apiUrl}/chat`, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify({ question: clean, ...(sessionId ? { sessionId } : {}), domain }) });
      if (response.status === 401 || response.status === 403) throw new Error('Your session expired. Sign in again.');
      if (response.status === 429) throw new Error('The demo is busy. Wait a moment and retry.');
      if (!response.ok) throw new Error('The SOP service is temporarily unavailable.');
      const result = await response.json() as ChatResult; setSessionId(result.sessionId); setMessages((m) => [...m, { role: 'assistant', text: result.answer, result }]);
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Request failed.'); } finally { setBusy(false); }
  }
  const reset = () => { setMessages([]); setSessionId(''); setError(''); };

  if (!token) return <main className="login-shell"><section className="login-card" aria-labelledby="login-title"><div className="mark">N</div><p className="eyebrow">NCDC OPERATIONS SYSTEMS</p><h1 id="login-title">Warehouse SOP Copilot</h1><p className="muted">Sign in to search the synthetic operations library.</p>{authError && <p role="alert" className="error">{authError}</p>}{challenge ? <form onSubmit={changePassword}><label>Choose a new password<input name="newPassword" type="password" autoComplete="new-password" required minLength={12}/></label><button>Set password & continue</button></form> : <form onSubmit={login}><label>Email<input name="email" type="email" autoComplete="username" required/></label><label>Temporary or current password<input name="password" type="password" autoComplete="current-password" required/></label><button>Sign in</button></form>}<p className="fine">Synthetic demo · Not an approved operating manual</p></section></main>;

  return <div className="app"><header><div><span className="logo">N</span><div><h1>Warehouse SOP Copilot</h1><span className="badge">Synthetic Operations Demo</span></div></div><button className="quiet" onClick={reset}>＋ New conversation</button></header><main className="workspace"><aside><p className="eyebrow">PROCESS LENS</p><label className="select-label">Filter sources<select value={domain} onChange={(e) => setDomain(e.target.value)}>{domains.map((d) => <option key={d}>{d}</option>)}</select></label><p className="eyebrow">QUICK QUESTIONS</p>{suggestions.map((s) => <button className="suggestion" key={s} onClick={() => void send(s)}>{s}<span>→</span></button>)}</aside><section className="chat" aria-live="polite">{messages.length === 0 && <div className="empty"><div className="forklift">▤</div><p className="eyebrow">SHIFT KNOWLEDGE, ON DEMAND</p><h2>What procedure can I help you verify?</h2><p>Ask about receiving, putaway, inventory, quality, picking, packing, loading, or warehouse safety.</p></div>}<div className="transcript">{messages.map((m, i) => <article className={`message ${m.role}`} key={i}><p className="role">{m.role === 'user' ? 'You' : 'NCDC Copilot'}</p>{m.role === 'assistant' ? <div className="answer-markdown"><Markdown>{m.text}</Markdown></div> : <p>{m.text}</p>}{m.result && <><div className={`state ${m.result.abstained ? 'abstained' : 'grounded'}`}>{m.result.abstained ? 'Evidence not verified' : `Grounded · ${m.result.citations.length} source${m.result.citations.length === 1 ? '' : 's'}`} <span>{(m.result.latencyMs / 1000).toFixed(1)}s</span></div>{m.result.citations.length ? <div>{m.result.citations.map((c, j) => <details key={`${c.sopId}-${j}`}><summary>{c.sopId} · {c.title}</summary><p>{c.excerpt}</p></details>)}</div> : <p className="muted">No supporting citation was returned.</p>}</>}</article>)}</div>{error && <p role="alert" className="error bar">{error}</p>}<form className="composer" onSubmit={(e) => { e.preventDefault(); void send(); }}><label className="sr-only" htmlFor="question">Ask an SOP question</label><textarea id="question" value={question} onChange={(e) => setQuestion(e.target.value)} maxLength={2000} placeholder="Ask a procedure question…" onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void send(); } }}/><button disabled={busy || !question.trim()} aria-label="Send question">{busy ? '…' : '↑'}</button></form></section></main><footer>Synthetic NCDC content · Always follow site-approved procedures and local safety rules.</footer></div>;
}
