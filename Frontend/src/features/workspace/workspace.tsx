"use client";
import { useEffect, useState } from "react";
import { BriefcaseBusiness, ChevronDown, ChevronRight, LogOut, Menu, Moon, Sun, X } from "lucide-react";
import { Brand } from "../../shared/brand";
import { roleLabel, type Session } from "../auth/domain";
import { Login } from "../auth/components/login";
import { navigation, items, type Section } from "./navigation";
import FeatureView from "./feature-view";

export default function Workspace() {
  const [dark, setDark] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [section, setSection] = useState<Section>("overview");
  const [menu, setMenu] = useState(false);
  const [profile, setProfile] = useState(false);
  useEffect(() => {
    setDark(localStorage.getItem("rf-theme") === "dark");
    try {
      const raw = sessionStorage.getItem("rf-session");
      if (raw) {
        const s = JSON.parse(raw) as Session;
        if (s.accessToken && s.expiresAt > Date.now() && s.role in navigation) setSession(s);
        else sessionStorage.removeItem("rf-session");
      }
    } catch { sessionStorage.removeItem("rf-session"); }
    setReady(true);
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; }, [dark]);
  useEffect(() => { window.scrollTo(0, 0); }, [session, section]);
  function toggle() { setDark(d => { localStorage.setItem("rf-theme", d ? "light" : "dark"); return !d; }); }
  function signOut() { sessionStorage.removeItem("rf-session"); setSession(null); setSection("overview"); setProfile(false); setMenu(false); }
  useEffect(() => {
    if (!session) return;
    const id = window.setTimeout(() => { sessionStorage.removeItem("rf-session"); setSession(null); setSection("overview"); }, Math.max(0, session.expiresAt - Date.now()));
    return () => window.clearTimeout(id);
  }, [session]);
  function login(s: Session) { sessionStorage.setItem("rf-session", JSON.stringify(s)); setSession(s); setSection("overview"); }
  function navigate(s: Section) { setSection(s); setMenu(false); setProfile(false); }
  if (!ready) return <div className="boot">RecruitFlow</div>;
  if (!session) return <Login onLogin={login} dark={dark} toggle={toggle}/>;
  return <div className="workspace">
    {menu && <button className="scrim" onClick={() => setMenu(false)} aria-label="Close navigation"/>}
    <aside className={"sidebar " + (menu ? "sidebar-open" : "")}>
      <div className="sidebar-brand"><Brand/><button className="mobile-close icon-button" onClick={() => setMenu(false)} aria-label="Close navigation"><X size={20}/></button></div>
      <div className="workspace-badge"><span className="badge-icon"><BriefcaseBusiness size={18}/></span><div><strong>Recruitment</strong><small>{roleLabel[session.role]} workspace</small></div></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>{navigation[session.role].map(key => {
        const Icon = items[key].icon;
        return <button key={key} className={"nav-item " + (section === key ? "active" : "")} onClick={() => navigate(key)}><Icon size={19}/>{items[key].label}{section === key && <ChevronRight className="nav-chevron" size={16}/>}</button>;
      })}</nav>
      <div className="sidebar-bottom"><button className="nav-item" onClick={signOut}><LogOut size={18}/> Sign out</button></div>
    </aside>
    <div className="main-area">
      <header className="topbar">
        <div className="breadcrumb"><button className="icon-button mobile-menu" onClick={() => setMenu(true)} aria-label="Open navigation"><Menu size={21}/></button><span>Workspace</span><ChevronRight size={15}/><strong>{items[section].label}</strong></div>
        <div className="top-actions"><button className="icon-button" onClick={toggle} aria-label="Toggle color theme">{dark ? <Sun size={19}/> : <Moon size={19}/>}</button>
          <div className="profile-wrap"><button className="profile-button" onClick={() => setProfile(!profile)} aria-expanded={profile}><span className="avatar">{session.email.slice(0, 2).toUpperCase()}</span><span className="profile-text"><strong>{roleLabel[session.role]}</strong><small>Workspace account</small></span><ChevronDown size={16}/></button>
          {profile && <div className="profile-menu"><strong>{session.email}</strong><small>{roleLabel[session.role]}</small><button onClick={signOut}><LogOut size={16}/> Sign out</button></div>}</div>
        </div>
      </header>
      <main className="content"><FeatureView session={session} section={section} navigate={navigate}/></main>
    </div>
  </div>;
}