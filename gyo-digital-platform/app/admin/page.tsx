"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, LayoutDashboard, Users, HeartHandshake, Droplets, CalendarDays, Wallet, FileText, Settings, Search, Bell, Plus, ShieldCheck, Menu, X } from "lucide-react";

const menu = [
  ["Overview", LayoutDashboard], ["People", Users], ["Programmes", HeartHandshake],
  ["Red Soldiers", Droplets], ["Campaigns & Events", CalendarDays],
  ["Finance", Wallet], ["Reports", FileText], ["Settings", Settings]
] as const;

export default function AdminPage() {
  const [active, setActive] = useState("Overview");
  const [mobile, setMobile] = useState(false);
  const [query, setQuery] = useState("");
  return <div className="admin-shell">
    <aside className={`admin-sidebar ${mobile ? "admin-sidebar-open" : ""}`}>
      <Link href="/" className="brand admin-brand"><span className="brand-mark">G</span><span className="brand-copy"><b>GONTObbo</b><small>ORGANIZATION OS</small></span></Link>
      <div className="admin-workspace"><span className="workspace-dot"/> GYO WORKSPACE <span className="workspace-chevron">⌄</span></div>
      <div className="admin-nav-label">WORKSPACE</div>
      <nav>{menu.map(([name, Icon]) => <button key={name} className={active === name ? "admin-nav-active" : ""} onClick={() => {setActive(name); setMobile(false);}}><Icon size={18}/>{name}{name === "People" && <span className="nav-count">—</span>}</button>)}</nav>
      <div className="sidebar-bottom"><ShieldCheck size={17}/><div><b>Role-based access</b><small>Secure workspace concept</small></div></div>
      <Link className="back-site" href="/"><ArrowLeft size={16}/> Back to public website</Link>
    </aside>
    {mobile && <button className="admin-scrim" onClick={()=>setMobile(false)} aria-label="Close navigation"/>}
    <div className="admin-main">
      <header className="admin-topbar"><button className="admin-mobile-toggle" onClick={()=>setMobile(!mobile)}><Menu/></button><div className="admin-breadcrumb">GYO Workspace <span>/</span> {active}</div><div className="admin-top-actions"><button className="icon-button"><Search/></button><button className="icon-button"><Bell/></button><div className="admin-avatar">GY</div></div></header>
      <div className="admin-content">
        <div className="admin-welcome"><div><div className="admin-overline">SUNDAY, NOVEMBER 29, 2026 · DEMO WORKSPACE</div><h1>{active === "Overview" ? "Good morning, GYO." : active}</h1><p>{active === "Overview" ? "Your organization at a glance. Verified live data will appear when the database is connected." : `Manage ${active.toLowerCase()} records and workflows from your GYO workspace.`}</p></div><button className="admin-primary" onClick={()=>alert("Connect Supabase and configure permissions to enable this action.")}><Plus size={17}/> Create new</button></div>
        <div className="demo-banner"><ShieldCheck size={18}/><div><b>Prototype workspace</b><span>This is a frontend demonstration. No real volunteer, donor, blood, financial or member records are stored or changed.</span></div></div>
        <div className="admin-stats">
          {[["People","Volunteer & member records",Users],["Programmes","Active programme records",HeartHandshake],["Campaigns","Campaign management",CalendarDays],["Finance","Income & expense ledger",Wallet]].map(([title,desc,Icon]: any)=><div className="admin-stat" key={title}><div className="admin-stat-icon"><Icon size={19}/></div><span>{title}</span><b>—</b><small>{desc}</small></div>)}
        </div>
        <div className="admin-panels"><section className="admin-panel"><div className="admin-panel-heading"><div><h3>Programme workspace</h3><p>Core GYO initiatives</p></div><button onClick={()=>setActive("Programmes")}>View all →</button></div>{[["2 Takay Hashi","Collective giving programme","Active workspace planned"],["Red Soldiers","Blood donor coordination","Restricted health-related data"],["Winter Thousand of Smiles","Seasonal humanitarian campaign","Campaign workspace planned"],["Sharing Happiness Ramadan","Recurring Ramadan initiative","Campaign workspace planned"]].map((p)=><div className="programme-row" key={p[0]}><div className="programme-row-mark">{p[0].startsWith("Red") ? "R" : p[0].startsWith("2") ? "2" : "G"}</div><div><b>{p[0]}</b><span>{p[1]}</span></div><small>{p[2]}</small></div>)}</section>
        <section className="admin-panel"><div className="admin-panel-heading"><div><h3>Quick actions</h3><p>Common administrative tasks</p></div></div><div className="quick-actions">{[["Register a volunteer",Users],["Create a campaign",CalendarDays],["Add a programme update",HeartHandshake],["Prepare a report",FileText]].map(([label,Icon]:any)=><button key={label} onClick={()=>alert("This action will be enabled after backend and role permissions are configured.")}><Icon size={18}/>{label}<span>→</span></button>)}</div></section></div>
        <section className="admin-panel admin-table-panel"><div className="admin-panel-heading"><div><h3>Recent activity</h3><p>System activity will be recorded in the audit log</p></div><div className="admin-search"><Search size={15}/><input placeholder="Search activity" value={query} onChange={e=>setQuery(e.target.value)}/></div></div><div className="empty-state"><div className="empty-icon"><FileText/></div><b>No activity records yet</b><span>Once connected, authorized actions will appear here with timestamps and responsible users.</span></div></section>
        <div className="admin-footnote">GYO ORGANIZATION OS · ACCESS AND DATA POLICIES MUST BE APPROVED BEFORE PRODUCTION USE</div>
      </div>
    </div>
  </div>;
}
