"use client";
import { useState } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, Moon, ShieldCheck, Sun } from "lucide-react";
import { signIn } from "../api";
import { Brand } from "../../../shared/brand";
import { ErrorNotice } from "../../../shared/ui/feedback";
import { navigation } from "../../workspace/navigation";
import type { Session } from "../domain";
import { LoginIllustration } from "./login-illustration";

export function Login({ onLogin, dark, toggle }: { onLogin: (s: Session) => void; dark: boolean; toggle: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<unknown>(null);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError(null);
    try {
      const result = await signIn(email.trim(), password);
      if (!result.role || !(result.role in navigation) || !result.accessToken) throw new Error("This account has no supported workspace role. Contact your administrator.");
      onLogin({ ...result, expiresAt: Date.now() + result.expiresIn * 1000 });
    } catch (err) { setError(err); }
    finally { setBusy(false); }
  }
  return <main className="login-shell">
    <div className="login-top"><Brand/><button className="icon-button" onClick={toggle} aria-label="Toggle color theme">{dark ? <Sun size={20}/> : <Moon size={20}/>}</button></div>
    <div className="login-grid">
      <section className="login-story">
        <div className="story-grid"/>
        <div className="story-content"><span className="story-kicker"><span/> RECRUITMENT WORKSPACE</span>
          <h1>Recruitment, in<br/>one workspace.</h1>
          <p>Manage your teams, stores, and recruitment operations with a shared workspace built for your role.</p>
        </div>
        <LoginIllustration/>
        <div className="story-footer"><ShieldCheck size={17}/> Secure role-based access</div>
      </section>
      <section className="login-form-wrap">
        <div className="login-form-inner"><div className="eyebrow">WORKSPACE ACCESS</div>
          <h2>Welcome back</h2><p className="muted">Sign in with your RecruitFlow account to continue.</p>
          <form onSubmit={submit} className="login-form">
            <div className="form-field"><label htmlFor="login-email">Email address</label><div className="input-icon"><Mail size={18}/><input id="login-email" type="email" autoComplete="username" placeholder="you@company.com" value={email} onChange={e => setEmail(e.target.value)} required/></div></div>
            <div className="form-field"><label htmlFor="login-password">Password</label><div className="input-icon"><LockKeyhole size={18}/><input id="login-password" type={show ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} required/><button type="button" className="input-action" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}>{show ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div></div>
            {error !== null && <ErrorNotice error={error}/>}
            <button className="primary login-submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"} <ArrowRight size={18}/></button>
          </form>
          <p className="login-help">Need access? Contact your workspace administrator.</p>
        </div>
      </section>
    </div>
    <footer className="login-footer">RecruitFlow <span>Recruitment operations workspace</span></footer>
  </main>;
}