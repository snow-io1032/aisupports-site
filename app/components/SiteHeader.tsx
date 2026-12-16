"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function BrandMark() {
  return <span aria-hidden="true" style={{display:"inline-block",flexShrink:0,width:34,height:34,background:"url(/ais-brand.svg) center 62% / 56px auto no-repeat"}} />;
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const [catOpen, setCatOpen] = useState<string | null>(null);
  const [solid, setSolid] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // ページ移動したらメニューを閉じる（レンダー中に前回のパスと比較）
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
    setDdOpen(false);
  }

  useEffect(() => { if (!ddOpen) setCatOpen(null); }, [ddOpen]);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    const w = window as unknown as { __lenis?: { stop: () => void; start: () => void } };
    if (menuOpen) w.__lenis?.stop(); else w.__lenis?.start();
  }, [menuOpen]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (ddRef.current && !ddRef.current.contains(e.target as Node)) setDdOpen(false); };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setDdOpen(false);
      setMenuOpen((open) => { if (open) menuBtnRef.current?.focus(); return false; });
    };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", onDoc); document.removeEventListener("keydown", onKey); };
  }, []);

  const close = () => setMenuOpen(false);
  const isEn = pathname?.startsWith("/en") ?? false;

  // /en 配下ではヘッダーのラベルと主要リンク先を英語ページ用にする
  const t = isEn
    ? {
        brandAria: "AISupports home",
        navAria: "Main menu",
        services: "Services",
        core: "AI Agents",
        specialist: "Specialist services",
        freeTools: "Free tools",
        aiAgentShort: "Business AI Agents",
        aiSearchShort: "AI Search & Customer Acquisition",
        meoShort: "MEO Local Marketing",
        plShort: "Sales, Gross Profit & PL Analytics",
        realEstateShort: "For Real Estate",
        subsidyShort: "Subsidy Application AI Support",
        dubaiShort: "Dubai Bank Account Support",
        remokitaShort: "Remokita — Remote Hiring for Hokkaido",
        meishiShort: "Business Card Background Maker",
        aiAgent: "AI Agents & Business Automation",
        aiAgentSub: "Automating inquiries and estimates",
        aiSearch: "AI Search & Customer-Acquisition Websites",
        aiSearchSub: "Be found in the age of AI search",
        meo: "MEO Local Marketing",
        meoSub: "Turn map searches into sales",
        pl: "Sales, Gross Profit & PL Analytics",
        plSub: "A management dashboard for retailers",
        realEstate: "For Real Estate",
        realEstateSub: "Auto-generated SUUMO landing pages and tours",
        subsidy: "Subsidy Application AI Support",
        meishi: "Business Card Background Maker",
        meishiSub: "Branded backgrounds for video calls",
        results: "Track record",
        process: "How we work",
        magazine: "Magazine",
        contact: "Contact",
        freeConsult: "Free consultation",
        bookConsult: "Book a free consultation",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        hrefAiAgent: "/en#services",
        hrefServices: "/en#services",
        hrefResults: "/en#results",
        hrefProcess: "/en#results",
        hrefContact: "/en#contact",
      }
    : {
        brandAria: "AISupports トップページ",
        navAria: "メインメニュー",
        services: "サービス",
        core: "AIエージェント",
        specialist: "専門サービス",
        freeTools: "無料ツール",
        aiAgentShort: "業務AIエージェント",
        aiSearchShort: "AI検索・集客",
        meoShort: "MEOローカル集客",
        plShort: "売上・粗利・PL分析",
        realEstateShort: "不動産向け提案",
        subsidyShort: "補助金申請AIサポート",
        dubaiShort: "ドバイ銀行口座開設サポート",
        remokitaShort: "リモきた（人材不足・リモート採用）",
        meishiShort: "名刺背景メーカー",
        aiAgent: "AIエージェント・業務自動化",
        aiAgentSub: "問い合わせ・見積もりの自動化",
        aiSearch: "AI検索・集客サイト構築",
        aiSearchSub: "生成AI時代に見つけてもらえる店へ",
        meo: "MEOローカル集客",
        meoSub: "地図検索を、売上に変える",
        pl: "売上・粗利・PL分析",
        plSub: "小売店の経営ダッシュボード",
        realEstate: "不動産向け提案",
        realEstateSub: "SUUMO LP自動生成・ツアー化",
        subsidy: "補助金申請AIサポート",
        meishi: "名刺背景メーカー",
        meishiSub: "Web会議用の名刺入り背景を作成",
        results: "実績",
        process: "進め方",
        magazine: "AI実践マガジン",
        contact: "お問い合わせ",
        freeConsult: "無料相談",
        bookConsult: "無料で相談する",
        openMenu: "メニューを開く",
        closeMenu: "メニューを閉じる",
        hrefAiAgent: "/ai-agent",
        hrefServices: "/guide#services",
        hrefResults: "/guide#results",
        hrefProcess: "/guide#process",
        hrefContact: "/guide#contact",
      };

  useEffect(() => {document.documentElement.lang = isEn ? 'en' : 'ja'},[isEn])
  useEffect(()=>{
    if(pathname!=="/")return;
    const redirect=()=>{if(/^#(ai-agent|services|results|flow|faq|process|contact)$/.test(location.hash))location.replace("/guide"+location.hash)}
    redirect();window.addEventListener("hashchange",redirect);return ()=>window.removeEventListener("hashchange",redirect)
  },[pathname])
  if(isEn) return <>
    <header className="hdr solid"><div className="hdr-in">
      <Link className="brand" href="/en"><BrandMark/><span className="brand-name">AISupports</span></Link>
      <nav className="gnav" aria-label="Main menu"><a href="#work">Services</a><a href="#samples">Examples</a></nav>
      <div style={{display:"flex",alignItems:"center",gap:14,fontSize:13}}><Link href="/">JA</Link><b>EN</b><a href="#demo">Contact</a></div>
    </div></header><div className="hdr-spacer" aria-hidden="true" />
    </>
  return (
    <>
      <header className={`hdr${solid || menuOpen ? " solid" : ""}`}>
        <div className="hdr-in">
          <Link href="/" className="brand" aria-label={t.brandAria}>
            <BrandMark />
            <span className="brand-name">AISupports</span>
          </Link>

          <nav className="gnav" aria-label={t.navAria}>
            <div className="dd" ref={ddRef}>
              <button className="dd-btn" type="button" aria-expanded={ddOpen} aria-controls="dd-services"
                onClick={() => setDdOpen((v) => !v)}>
                {t.services}<span className="car" aria-hidden="true" />
              </button>
              <div className={`dd-menu mega${catOpen ? " has-open" : ""}`} id="dd-services" hidden={!ddOpen}>
                <div className={`catrow${catOpen === "ai" ? " open" : ""}`}>
                  <button type="button" className="catbtn" aria-expanded={catOpen === "ai"}
                    onMouseEnter={() => setCatOpen("ai")}
                    onClick={() => setCatOpen(catOpen === "ai" ? null : "ai")}>
                    {t.core}<span className="car-r" aria-hidden="true" />
                  </button>
                  <div className="sub">
                    <Link href="/hokkaido-ai" onClick={() => setDdOpen(false)}>北海道のAI導入支援</Link><Link href={t.hrefAiAgent} onClick={() => setDdOpen(false)}>{t.aiAgentShort}</Link>
                    <Link href={t.hrefServices} onClick={() => setDdOpen(false)}>{t.aiSearchShort}</Link>
                    <Link href="/fdm" onClick={() => setDdOpen(false)}>FDM（マーケティング部門のAI化）</Link>
                  </div>
                </div>
                <div className={`catrow${catOpen === "sp" ? " open" : ""}`}>
                  <button type="button" className="catbtn" aria-expanded={catOpen === "sp"}
                    onMouseEnter={() => setCatOpen("sp")}
                    onClick={() => setCatOpen(catOpen === "sp" ? null : "sp")}>
                    {t.specialist}<span className="car-r" aria-hidden="true" />
                  </button>
                  <div className="sub">
                    <a href="https://aisupports.cc/meo">{t.meoShort}</a>
                    <Link href="/retail-profit-analytics" onClick={() => setDdOpen(false)}>{t.plShort}</Link>
                    <Link href="/real-estate" onClick={() => setDdOpen(false)}>{t.realEstateShort}</Link>
                    <a href="https://www.hojyokins.jp/" target="_blank" rel="noopener noreferrer">{t.subsidyShort} ↗</a>
                    <a href="https://dubai.aisupports.cc" target="_blank" rel="noopener noreferrer">{t.dubaiShort} ↗</a>
                    <a href="https://remote.aisupports.cc" target="_blank" rel="noopener noreferrer">{t.remokitaShort} ↗</a>
                  </div>
                </div>
                <div className={`catrow${catOpen === "ft" ? " open" : ""}`}>
                  <button type="button" className="catbtn" aria-expanded={catOpen === "ft"}
                    onMouseEnter={() => setCatOpen("ft")}
                    onClick={() => setCatOpen(catOpen === "ft" ? null : "ft")}>
                    {t.freeTools}<span className="car-r" aria-hidden="true" />
                  </button>
                  <div className="sub">
                    <a href="/tools/meishi-bg">{t.meishiShort}</a>
                  </div>
                </div>
              </div>
            </div>
            <Link href={t.hrefResults}>{t.results}</Link>
            <Link href={t.hrefProcess}>{t.process}</Link>
            <Link href="/magazine">{t.magazine}</Link>
            <Link href={t.hrefContact}>{t.contact}</Link>
          </nav>

          <div className="lang-sw" role="group" aria-label="Language / 言語">
            <Link href="/" className={isEn ? undefined : "on"} aria-current={!isEn ? "true" : undefined}>
              JA
            </Link>
            <Link href="/en" className={isEn ? "on" : undefined} aria-current={isEn ? "true" : undefined}>
              EN
            </Link>
          </div>

          <Link className="btn btn-ink" href={t.hrefContact}>{t.freeConsult}</Link>
          <button ref={menuBtnRef} className="menu-btn" type="button"
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-controls="site-mobile-menu" aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}>
            <i /><i />
          </button>
        </div>
      </header>

      <div id="site-mobile-menu" className="menu-panel" hidden={!menuOpen}>
        <Link href={t.hrefServices} onClick={close}>{t.services}</Link>
        <div className={`catrow${catOpen === "ai" ? " open" : ""}`}>
          <button type="button" className="catbtn" aria-expanded={catOpen === "ai"}
            onClick={() => setCatOpen(catOpen === "ai" ? null : "ai")}>
            {t.core}<span className="car-r" aria-hidden="true" />
          </button>
          <div className="sub">
            <Link href="/hokkaido-ai" onClick={close}>北海道のAI導入支援</Link><Link href={t.hrefAiAgent} onClick={close}>{t.aiAgentShort}</Link>
            <Link href={t.hrefServices} onClick={close}>{t.aiSearchShort}</Link>
            <Link href="/fdm" onClick={close}>FDM（マーケティング部門のAI化）</Link>
          </div>
        </div>
        <div className={`catrow${catOpen === "sp" ? " open" : ""}`}>
          <button type="button" className="catbtn" aria-expanded={catOpen === "sp"}
            onClick={() => setCatOpen(catOpen === "sp" ? null : "sp")}>
            {t.specialist}<span className="car-r" aria-hidden="true" />
          </button>
          <div className="sub">
            <a href="https://aisupports.cc/meo" onClick={close}>{t.meoShort}</a>
            <Link href="/retail-profit-analytics" onClick={close}>{t.plShort}</Link>
            <Link href="/real-estate" onClick={close}>{t.realEstateShort}</Link>
            <a href="https://www.hojyokins.jp/" target="_blank" rel="noopener noreferrer" onClick={close}>{t.subsidyShort} ↗</a>
            <a href="https://dubai.aisupports.cc" target="_blank" rel="noopener noreferrer" onClick={close}>{t.dubaiShort} ↗</a>
            <a href="https://remote.aisupports.cc" target="_blank" rel="noopener noreferrer" onClick={close}>{t.remokitaShort} ↗</a>
          </div>
        </div>
        <div className={`catrow${catOpen === "ft" ? " open" : ""}`}>
          <button type="button" className="catbtn" aria-expanded={catOpen === "ft"}
            onClick={() => setCatOpen(catOpen === "ft" ? null : "ft")}>
            {t.freeTools}<span className="car-r" aria-hidden="true" />
          </button>
          <div className="sub">
            <a href="/tools/meishi-bg" onClick={close}>{t.meishiShort}</a>
          </div>
        </div>
        <Link href={t.hrefResults} onClick={close}>{t.results}</Link>
        <Link href={t.hrefProcess} onClick={close}>{t.process}</Link>
        <Link href="/magazine" onClick={close}>{t.magazine}</Link>
        <Link href={t.hrefContact} onClick={close}>{t.contact}</Link>
        <Link className="btn btn-ink" href={t.hrefContact} onClick={close}>{t.bookConsult}</Link>
      </div>
      <div className="hdr-spacer" aria-hidden="true" />
    </>
  );
}
