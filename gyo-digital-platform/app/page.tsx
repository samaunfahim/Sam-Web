"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight, Menu, X, HeartHandshake, Droplets, Users, Target,
  Globe2, HandHeart, BookOpen, Leaf, ShieldCheck, ChevronDown,
  Instagram, Facebook, Youtube, Mail, MapPin, Phone, ArrowRight,
  CalendarDays, ChartNoAxesCombined, CircleDollarSign, ClipboardList
} from "lucide-react";

type Lang = "en" | "bn";

const copy = {
  en: {
    nav: ["About", "Programmes", "Our impact", "Get involved", "Transparency"],
    eyebrow: "YOUTH-LED · SINCE 2015",
    headline: "A generation that turns compassion into action.",
    intro: "We connect people, resources and opportunities to build stronger communities and create lasting social change.",
    explore: "Explore our work", join: "Become part of GYO",
    proof: "A decade of showing up, serving communities and creating possibilities.",
    aboutTag: "WHO WE ARE", aboutTitle: "A destination for people who want to make a difference.",
    aboutBody: "Gontobbo Youth Organization is a youth-led social development organization. We mobilize young people, build community partnerships and turn shared responsibility into practical action.",
    mission: "Our mission", missionBody: "Empower young people and communities through humanitarian action, awareness, leadership and sustainable development.",
    vision: "Our vision", visionBody: "A society where every person has the opportunity to live with dignity and contribute to a better future.",
    programmeTag: "OUR PROGRAMMES", programmeTitle: "Small actions. Collective impact.",
    programmeIntro: "Our initiatives bring people together around practical solutions to real community needs.",
    flagship: "FLAGSHIP PROGRAMME", learn: "Discover programme",
    hashTitle: "2 Takay Hashi", hashDesc: "Let's Give A Reason To Smile. A collective giving movement showing how small contributions can create meaningful change.",
    redTitle: "Red Soldiers", redDesc: "Connecting voluntary blood donors with people in need through a coordinated, community-led network.",
    winterTitle: "Winter Thousand of Smiles", winterDesc: "Seasonal humanitarian support bringing warmth and dignity to families during winter.",
    ramadanTitle: "Sharing Happiness Ramadan", ramadanDesc: "A recurring Ramadan initiative sharing food, care and solidarity with families.",
    communityTitle: "Community Development", communityDesc: "Grassroots awareness, youth leadership, environmental action and community resilience.",
    impactTag: "OUR IMPACT", impactTitle: "Impact is more than a number. It is a life changed.",
    impactBody: "We are building a transparent culture of learning, measurement and accountability. Verified figures will be published as programme records are consolidated.",
    impactNote: "Impact figures are being consolidated for publication. We do not publish estimates as verified achievements.",
    joinTag: "GET INVOLVED", joinTitle: "Your time. Your skills. Your commitment.",
    joinBody: "There is a place for you in the GYO community. Volunteer, support a programme, bring your campus together or partner with us.",
    volunteer: "Apply to volunteer", partner: "Become a partner",
    storiesTag: "FROM THE FIELD", storiesTitle: "Stories of people, purpose and progress.",
    transparencyTag: "ACCOUNTABILITY", transparencyTitle: "Trust grows when our work is open.",
    transparencyBody: "Our transparency centre will bring together annual reports, programme updates, financial summaries and project outcomes.",
    reports: "Explore transparency",
    ctaTitle: "The change we want begins with what we do together.",
    ctaBody: "Join a community of young people working for humanity, awareness and positive change.",
    footer: "For Humanity. For Awareness. For Change.",
    contact: "Contact", quick: "Quick links", follow: "Follow our journey",
    address: "Dhaka, Bangladesh", rights: "All rights reserved.",
    menu: "Menu", language: "বাংলা",
  },
  bn: {
    nav: ["আমাদের সম্পর্কে", "কার্যক্রম", "আমাদের প্রভাব", "যুক্ত হোন", "স্বচ্ছতা"],
    eyebrow: "যুব নেতৃত্বাধীন · ২০১৫ সাল থেকে",
    headline: "যে প্রজন্ম সহমর্মিতাকে কাজে রূপ দেয়।",
    intro: "মানুষ, সম্পদ ও সম্ভাবনাকে একত্র করে শক্তিশালী কমিউনিটি এবং দীর্ঘস্থায়ী সামাজিক পরিবর্তন গড়ে তুলি।",
    explore: "আমাদের কার্যক্রম দেখুন", join: "GYO-তে যুক্ত হোন",
    proof: "এক দশক ধরে মানুষের পাশে থাকা, কমিউনিটির জন্য কাজ করা এবং নতুন সম্ভাবনা তৈরি।",
    aboutTag: "আমরা কারা", aboutTitle: "যারা পরিবর্তন আনতে চান, তাদের জন্য একটি গন্তব্য।",
    aboutBody: "গন্তব্য ইয়ুথ অর্গানাইজেশন একটি যুব নেতৃত্বাধীন সামাজিক উন্নয়ন সংস্থা। আমরা তরুণদের সংগঠিত করি, কমিউনিটির সঙ্গে অংশীদারত্ব গড়ি এবং সম্মিলিত দায়িত্বকে বাস্তব উদ্যোগে রূপ দিই।",
    mission: "আমাদের লক্ষ্য", missionBody: "মানবিক উদ্যোগ, সচেতনতা, নেতৃত্ব ও টেকসই উন্নয়নের মাধ্যমে তরুণ ও কমিউনিটিকে ক্ষমতায়ন করা।",
    vision: "আমাদের স্বপ্ন", visionBody: "এমন একটি সমাজ, যেখানে প্রত্যেক মানুষ মর্যাদার সঙ্গে বাঁচতে এবং সুন্দর ভবিষ্যৎ গঠনে অবদান রাখতে পারে।",
    programmeTag: "আমাদের কার্যক্রম", programmeTitle: "ছোট উদ্যোগ। সম্মিলিত প্রভাব।",
    programmeIntro: "বাস্তব সামাজিক প্রয়োজনের কার্যকর সমাধানে আমাদের উদ্যোগগুলো মানুষকে একত্র করে।",
    flagship: "ফ্ল্যাগশিপ প্রোগ্রাম", learn: "বিস্তারিত জানুন",
    hashTitle: "২ টাকায় হাসি", hashDesc: "Let's Give A Reason To Smile. ক্ষুদ্র অবদান কীভাবে সম্মিলিতভাবে অর্থবহ পরিবর্তন আনতে পারে—তার একটি উদ্যোগ।",
    redTitle: "রেড সোলজার্স", redDesc: "স্বেচ্ছায় রক্তদাতা ও রক্তের প্রয়োজন এমন মানুষকে সমন্বিত কমিউনিটি নেটওয়ার্কের মাধ্যমে যুক্ত করা।",
    winterTitle: "উইন্টার থাউজেন্ড অব স্মাইলস", winterDesc: "শীতকালে পরিবারের জন্য উষ্ণতা, মর্যাদা ও মানবিক সহায়তা পৌঁছে দেওয়ার উদ্যোগ।",
    ramadanTitle: "শেয়ারিং হ্যাপিনেস রমজান", ramadanDesc: "রমজানে পরিবারগুলোর সঙ্গে খাদ্য, যত্ন ও সহমর্মিতা ভাগ করে নেওয়ার ধারাবাহিক উদ্যোগ।",
    communityTitle: "কমিউনিটি উন্নয়ন", communityDesc: "তৃণমূল সচেতনতা, যুব নেতৃত্ব, পরিবেশ উদ্যোগ ও কমিউনিটির সক্ষমতা বৃদ্ধি।",
    impactTag: "আমাদের প্রভাব", impactTitle: "প্রভাব শুধু সংখ্যা নয়। এটি বদলে যাওয়া একটি জীবন।",
    impactBody: "আমরা স্বচ্ছতা, পরিমাপ ও জবাবদিহির সংস্কৃতি গড়ে তুলছি। কার্যক্রমের তথ্য যাচাই ও সংকলনের পর নির্ভরযোগ্য পরিসংখ্যান প্রকাশ করা হবে।",
    impactNote: "প্রভাবের তথ্য প্রকাশের জন্য সংকলন করা হচ্ছে। যাচাই করা নয়—এমন কোনো সংখ্যাকে অর্জন হিসেবে প্রকাশ করা হয় না।",
    joinTag: "যুক্ত হোন", joinTitle: "আপনার সময়। আপনার দক্ষতা। আপনার অঙ্গীকার।",
    joinBody: "GYO কমিউনিটিতে আপনার জন্য জায়গা আছে। স্বেচ্ছাসেবক হোন, উদ্যোগে সহায়তা করুন, ক্যাম্পাসকে একত্র করুন অথবা অংশীদার হোন।",
    volunteer: "স্বেচ্ছাসেবক হিসেবে আবেদন", partner: "অংশীদার হোন",
    storiesTag: "মাঠ থেকে", storiesTitle: "মানুষ, উদ্দেশ্য ও অগ্রগতির গল্প।",
    transparencyTag: "জবাবদিহি", transparencyTitle: "কাজ উন্মুক্ত থাকলে আস্থা বাড়ে।",
    transparencyBody: "আমাদের স্বচ্ছতা কেন্দ্রে বার্ষিক প্রতিবেদন, কার্যক্রমের আপডেট, আর্থিক সারসংক্ষেপ ও প্রকল্পের ফলাফল একত্র করা হবে।",
    reports: "স্বচ্ছতা দেখুন",
    ctaTitle: "আমরা একসঙ্গে যা করি, সেখান থেকেই পরিবর্তনের শুরু।",
    ctaBody: "মানবতা, সচেতনতা ও ইতিবাচক পরিবর্তনের জন্য কাজ করা তরুণদের কমিউনিটিতে যুক্ত হোন।",
    footer: "মানবতার জন্য। সচেতনতার জন্য। পরিবর্তনের জন্য।",
    contact: "যোগাযোগ", quick: "দ্রুত লিংক", follow: "আমাদের সঙ্গে থাকুন",
    address: "ঢাকা, বাংলাদেশ", rights: "সর্বস্বত্ব সংরক্ষিত।",
    menu: "মেনু", language: "English",
  },
};

const programs = [
  { id: "hashi", icon: HeartHandshake, color: "mint", image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=85" },
  { id: "red", icon: Droplets, color: "rose", image: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1000&q=85" },
  { id: "winter", icon: HandHeart, color: "gold", image: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=1000&q=85" },
  { id: "ramadan", icon: Users, color: "violet", image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=85" },
  { id: "community", icon: Leaf, color: "blue", image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85" },
];

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const t = copy[lang];
  const labels = useMemo(() => ({
    hash: t.hashTitle, red: t.redTitle, winter: t.winterTitle, ramadan: t.ramadanTitle, community: t.communityTitle
  }), [t]);

  const descriptions: Record<string, string> = {
    hashi: t.hashDesc, red: t.redDesc, winter: t.winterDesc, ramadan: t.ramadanDesc, community: t.communityDesc
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="GYO home">
          <span className="brand-mark">G</span>
          <span className="brand-copy"><b>GONTObbo</b><small>YOUTH ORGANIZATION</small></span>
        </a>
        <nav className="desktop-nav">
          {t.nav.map((item, i) => <a key={item} href={["#about", "#programmes", "#impact", "#join", "#transparency"][i]}>{item}</a>)}
        </nav>
        <div className="header-actions">
          <button className="lang-btn" onClick={() => setLang(lang === "en" ? "bn" : "en")}>{t.language}</button>
          <a className="portal-link" href="/admin">Admin portal <ArrowUpRight size={15}/></a>
          <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button>
        </div>
        {mobileOpen && <nav className="mobile-nav">{t.nav.map((item, i) => <a key={item} onClick={() => setMobileOpen(false)} href={["#about", "#programmes", "#impact", "#join", "#transparency"][i]}>{item}</a>)}<a href="/admin">Admin portal</a></nav>}
      </header>

      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"/> {t.eyebrow}</div>
            <h1>{t.headline}</h1>
            <p>{t.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#programmes">{t.explore}<ArrowUpRight size={17}/></a>
              <a className="button button-outline" href="#join">{t.join}<ArrowRight size={17}/></a>
            </div>
            <div className="hero-note"><span className="note-line"/>{t.proof}</div>
          </div>
          <div className="hero-art">
            <div className="hero-photo hero-photo-main"><img src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1200&q=90" alt="Young volunteers working together in a community"/></div>
            <div className="hero-photo hero-photo-small"><img src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=700&q=85" alt="Community volunteers helping others"/></div>
            <div className="floating-stamp"><span>GYO</span><small>Since<br/>2015</small></div>
            <div className="hero-caption"><b>People-powered change.</b><span>One community at a time.</span></div>
          </div>
        </div>
        <div className="hero-bottom"><span>01 / 05</span><span className="hero-bottom-line"/><span>HUMANITY · AWARENESS · CHANGE</span></div>
      </section>

      <section className="intro-strip">
        <div className="intro-strip-label">OUR BELIEF</div>
        <p>Change becomes possible when <em>people move together.</em></p>
        <div className="intro-strip-symbol">✳</div>
      </section>

      <section className="section about-section" id="about">
        <div className="section-kicker">{t.aboutTag}<span/></div>
        <div className="about-grid">
          <div><h2>{t.aboutTitle}</h2><p className="large-copy">{t.aboutBody}</p><a className="text-link" href="#join">Our story <ArrowUpRight size={16}/></a></div>
          <div className="values-stack">
            <div className="value-card"><div className="value-icon"><Target/></div><div><span>01 / {t.mission}</span><h3>{t.mission}</h3><p>{t.missionBody}</p></div></div>
            <div className="value-card"><div className="value-icon gold-icon"><Globe2/></div><div><span>02 / {t.vision}</span><h3>{t.vision}</h3><p>{t.visionBody}</p></div></div>
          </div>
        </div>
      </section>

      <section className="programmes-section" id="programmes">
        <div className="section">
          <div className="section-kicker light-kicker">{t.programmeTag}<span/></div>
          <div className="section-heading-row"><div><h2>{t.programmeTitle}</h2><p>{t.programmeIntro}</p></div><a className="button button-light" href="#join">All programmes <ArrowUpRight size={16}/></a></div>
          <div className="programme-grid">
            {programs.map((p, i) => {
              const Icon = p.icon;
              return <article className={`programme-card ${i < 2 ? "programme-featured" : ""}`} key={p.id}>
                <div className="programme-image"><img src={p.image} alt={labels[p.id as keyof typeof labels]}/><span className={`programme-icon ${p.color}`}><Icon size={20}/></span>{i < 2 && <span className="flagship-tag">{t.flagship}</span>}</div>
                <div className="programme-body"><div className="programme-number">0{i+1} / GYO INITIATIVE</div><h3>{labels[p.id as keyof typeof labels]}</h3><p>{descriptions[p.id]}</p><a href="#join">{t.learn}<ArrowUpRight size={15}/></a></div>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section className="impact-section section" id="impact">
        <div className="impact-left"><div className="section-kicker">{t.impactTag}<span/></div><h2>{t.impactTitle}</h2><p>{t.impactBody}</p><div className="impact-assurance"><ShieldCheck size={19}/><span>{t.impactNote}</span></div></div>
        <div className="impact-panel">
          <div className="impact-panel-top"><span>GYO / IMPACT REGISTER</span><span className="live-dot"/> <span>VERIFICATION FIRST</span></div>
          <div className="impact-feature"><div className="impact-feature-icon"><CalendarDays/></div><div><b>2015</b><span>Our journey began</span></div><small>EST.</small></div>
          <div className="impact-feature"><div className="impact-feature-icon"><HeartHandshake/></div><div><b>2 Takay Hashi</b><span>Collective giving initiative</span></div></div>
          <div className="impact-feature"><div className="impact-feature-icon"><Droplets/></div><div><b>Red Soldiers</b><span>Blood donor coordination</span></div></div>
          <div className="impact-feature"><div className="impact-feature-icon"><Users/></div><div><b>Community-led</b><span>People-powered initiatives</span></div></div>
          <div className="impact-panel-bottom">Verified programme data will appear here as it is approved for publication.</div>
        </div>
      </section>

      <section className="join-section" id="join">
        <div className="join-image"><img src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1200&q=85" alt="Volunteers collaborating at a community event"/></div>
        <div className="join-content"><div className="section-kicker light-kicker">{t.joinTag}<span/></div><h2>{t.joinTitle}</h2><p>{t.joinBody}</p><div className="join-actions"><a className="button button-primary" href="mailto:hello@gontobboyouth.org?subject=Volunteer%20Application">{t.volunteer}<ArrowUpRight size={16}/></a><a className="button button-outline-light" href="mailto:hello@gontobboyouth.org?subject=Partnership%20Enquiry">{t.partner}<ArrowRight size={16}/></a></div><div className="join-mini"><span><Users size={16}/> Volunteers</span><span><BookOpen size={16}/> Campus community</span><span><HandHeart size={16}/> Partners</span></div></div>
      </section>

      <section className="section stories-section">
        <div className="section-kicker">{t.storiesTag}<span/></div><div className="section-heading-row"><h2>{t.storiesTitle}</h2><span className="coming-soon">FIELD STORIES / COMING SOON</span></div>
        <div className="story-grid"><div className="story-card story-large"><img src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1100&q=85" alt="Community support activity"/><div><span>COMMUNITY · HUMANITY</span><h3>Every act of care can become a turning point.</h3></div></div><div className="story-card"><img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=85" alt="Young people in a group activity"/><div><span>YOUTH · LEADERSHIP</span><h3>Young people. Shared responsibility.</h3></div></div><div className="story-card"><img src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=800&q=85" alt="Volunteers supporting a community"/><div><span>GIVING · SOLIDARITY</span><h3>Small contributions, meaningful change.</h3></div></div></div>
      </section>

      <section className="transparency-section" id="transparency"><div className="section transparency-inner"><div><div className="section-kicker light-kicker">{t.transparencyTag}<span/></div><h2>{t.transparencyTitle}</h2><p>{t.transparencyBody}</p><a className="button button-light" href="mailto:hello@gontobboyouth.org?subject=Transparency%20and%20Reports">{t.reports}<ArrowUpRight size={16}/></a></div><div className="transparency-art"><div className="report-sheet"><div className="report-top"><span>GYO / REPORTS</span><ChartNoAxesCombined/></div><div className="report-lines"><i/><i/><i/><i/><i/></div><div className="report-stamp">OPEN<br/>BY DESIGN</div></div><div className="transparency-orbit">✳</div></div></div></section>

      <section className="newsletter-section"><div><div className="section-kicker">STAY CONNECTED<span/></div><h2>{t.ctaTitle}</h2><p>{t.ctaBody}</p></div><form className="newsletter-form" onSubmit={(e) => {e.preventDefault(); setSent(true);}}><label htmlFor="email">Email address</label><div className="newsletter-input"><input id="email" type="email" required placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)}/><button aria-label="Subscribe"><ArrowRight/></button></div><small>{sent ? "Thank you. Newsletter sign-up will be activated when the backend is connected." : "Newsletter subscription will be connected to the GYO database."}</small></form></section>

      <footer className="footer"><div className="footer-main"><div className="footer-brand"><a className="brand brand-light" href="#"><span className="brand-mark">G</span><span className="brand-copy"><b>GONTObbo</b><small>YOUTH ORGANIZATION</small></span></a><p>{t.footer}</p><div className="socials"><a href="#" aria-label="Facebook"><Facebook/></a><a href="#" aria-label="Instagram"><Instagram/></a><a href="#" aria-label="YouTube"><Youtube/></a></div></div><div><h4>{t.quick}</h4><a href="#about">{t.nav[0]}</a><a href="#programmes">{t.nav[1]}</a><a href="#impact">{t.nav[2]}</a><a href="/admin">Admin portal</a></div><div><h4>{t.contact}</h4><span><MapPin/> {t.address}</span><a href="mailto:hello@gontobboyouth.org"><Mail/> hello@gontobboyouth.org</a><span><Phone/> Contact details to be confirmed</span></div><div><h4>{t.follow}</h4><p>Get programme updates, stories and opportunities to participate.</p><a href="#join" className="footer-link">Connect with GYO <ArrowUpRight size={15}/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Gontobbo Youth Organization. {t.rights}</span><span>FOR HUMANITY · FOR AWARENESS · FOR CHANGE</span></div></footer>
    </main>
  );
}
