"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";


export default function SiteFooter() {
  const [showFloat, setShowFloat] = useState(false);
  const pathname = usePathname();
  const isEn = pathname?.startsWith("/en") ?? false;

  // /en 配下ではフッターのラベルを英語にする
  const t = isEn
    ? {
        tagline: "AI agent development for businesses",
        services: "Services",
        aiAgent: "AI Agents",
        aiSearch: "AI Search & Customer-Acquisition Websites",
        pl: "Sales & PL Analytics",
        subsidy: "Subsidy Application AI Support",
        meishi: "Business Card Background Maker (Free)",
        cases: "Case Studies",
        process: "How We Work",
        flow: "How to Start (3 Steps)",
        magazine: "Magazine",
        contact: "Contact",
        legal: "Legal",
        company: "Company",
        privacy: "Privacy Policy",
        terms: "Terms of Use",
        tokushoho: "Legal Notice (Tokushoho)",
        freeConsult: "Free consultation",
        hrefContact: "/en#contact",
      }
    : {
        tagline: "企業向けAIエージェント構築",
        services: "サービス",
        aiAgent: "AIエージェント",
        aiSearch: "AI検索・集客サイト構築",
        pl: "売上・粗利・PL分析",
        subsidy: "補助金申請AIサポート",
        meishi: "名刺背景メーカー（無料）",
        cases: "導入事例",
        process: "進め方",
        flow: "始め方（3ステップ）",
        magazine: "AI実践マガジン",
        contact: "お問い合わせ",
        legal: "規約",
        company: "会社概要",
        privacy: "プライバシーポリシー",
        terms: "利用規約",
        tokushoho: "特定商取引法に基づく表記",
        freeConsult: "無料相談",
        hrefContact: "/guide#contact",
      };

  useEffect(() => {
    const onScroll = () => setShowFloat(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if(isEn) return <footer className="site-footer" lang="en"><div className="wrap">
    <div style={{display:"flex",flexWrap:"wrap",gap:36,justifyContent:"space-between"}}>
    <div><b>Services</b><p><a href="#work">Japanese localization</a></p><p><a href="#work">Native Japanese review</a></p><p><a href="#work">Social media in Japan</a></p></div>
    <div><b>AISupports</b><p><a href="#samples">Examples</a></p><p><a href="#demo">Request a review</a></p><p><Link href="/">Japanese site</Link></p></div>
    <div id="contact"><b>Contact</b><p><a href="#demo">Open the contact form</a></p><p><Link href="/privacy">Privacy policy (Japanese)</Link></p><p><Link href="/terms">Terms (Japanese)</Link></p></div>
    </div><p className="copy">© 2026 AISupports</p></div></footer>
  return (
    <>
      <footer className="site-footer">
        <div className="wrap">
          <style>{`.site-footer .fgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:42px}.site-footer .fgrid nav a{display:block;margin-bottom:14px}.site-footer .fgrid h2{margin-bottom:24px}@media(max-width:720px){.site-footer .fgrid{grid-template-columns:1fr 1fr;gap:26px}.site-footer .fgrid nav:first-child{grid-column:1/-1}}`}</style>
          <div className="fgrid">
            <nav aria-labelledby="ft-services">
              <h2 id="ft-services">{t.services}</h2>
              <Link href="/hokkaido-ai">北海道のAI導入支援</Link><Link href="/ai-agent">{t.aiAgent}</Link>
              <Link href="/guide#services">{t.aiSearch}</Link>
              <a href="https://genba.aisupports.cc/" target="_blank" rel="noopener noreferrer">現場つなぎ（工務店向け・開発中）</a>
              <a href="https://aisupports.cc/meo">MEO</a>
              <Link href="/retail-profit-analytics">{t.pl}</Link>
              <a href="https://www.hojyokins.jp/" target="_blank" rel="noopener noreferrer">{t.subsidy}</a>
              <a href="/tools/meishi-bg">{t.meishi}</a>
            </nav>
            <nav aria-labelledby="ft-company">
              <h2 id="ft-company">AISupports</h2>
              <Link href="/case-studies">{t.cases}</Link>
              <Link href="/guide#process">{t.process}</Link>
              <Link href="/guide#flow">{t.flow}</Link>
              <Link href="/magazine">{t.magazine}</Link>
              <Link href="/guide#contact">{t.contact}</Link>
            </nav>
            <nav aria-labelledby="ft-legal">
              <h2 id="ft-legal">{t.legal}</h2>
              <Link href="/company">{t.company}</Link>
              <Link href="/privacy">{t.privacy}</Link>
              <Link href="/terms">{t.terms}</Link>
              <Link href="/tokushoho">{t.tokushoho}</Link>
            </nav>
          </div>
          <p className="copy">© 2026 AISupports（mlma）. All rights reserved.</p>
        </div>
      </footer>
      <Link className={`btn btn-ink float${showFloat ? " on" : ""}`} href={t.hrefContact} tabIndex={showFloat ? 0 : -1} aria-hidden={!showFloat}>
        {t.freeConsult}
      </Link>
    </>
  );
}
