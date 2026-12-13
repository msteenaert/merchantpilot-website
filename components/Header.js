import Link from "next/link";
import LangSwitch from "./LangSwitch";
import { home } from "@/lib/home";
import { waLink } from "@/lib/site";
import Cta from "./Cta";
import MobileMenu from "./MobileMenu";
import LangMenu from "./LangMenu";
import { content } from "@/lib/content";

export default function Header({ locale }) {
  const h = home[locale];
  const links = [`/${locale}`, `/${locale}/ad-partners`, `/${locale}/feed-management`, `/${locale}/pricing`, `/${locale}/partners`];
  const f = content[locale].footer;
  const nl = locale === "nl";
  const p = `/${locale}/pricing`;
  const groups = [
    [
      [nl ? "GMC-opzet" : "GMC Setup", `${p}#gmc-setup`],
      [nl ? "Herstel na schorsing" : "Suspension Recovery", `${p}#suspension-recovery`],
      [nl ? "Snelle oplossingen" : "Quick Fixes", `${p}#feed-quick-fix`],
      [nl ? "Feedbeheer" : "Feed Management", `/${locale}/feed-management`],
      [nl ? "Maandabonnementen" : "Monthly Plans", `${p}#feed-monitoring`],
      [f.pricing, p],
      [nl ? "Advertentiepartners" : "Ad Partners", `/${locale}/ad-partners`],
    ],
    [
      [nl ? "Over ons" : "About", `/${locale}/about`],
      ["Reviews", `/${locale}/reviews`],
      [nl ? "Partnerprogramma" : "Partner program", `/${locale}/partners`],
      [f.contact, `/${locale}/contact`],
    ],
  ];
  return (
    <header className="hdr">
      <div className="w">
        <Link href={`/${locale}`} className="logo"><img src="/brand/logo.png" alt="MerchantPilot" /></Link>
        <nav className="nav" aria-label="Main">
          {h.nav.map((l, i) => <Link key={l} href={links[i]}>{l}</Link>)}
        </nav>
        <MobileMenu>
          <summary aria-label="Menu"><span className="bars" aria-hidden="true" /></summary>
          <ul>
            <li className="mh">{f.services}</li>
            {groups[0].map(([t, hr]) => <li key={t}><Link href={hr}>{t}</Link></li>)}
            <li className="mh">{f.company}</li>
            {groups[1].map(([t, hr]) => <li key={t}><Link href={hr}>{t}</Link></li>)}
            <li className="mcta"><Cta href={waLink(locale, h.chat.wa)} className="btn btn-m">{h.cta}</Cta></li>
          </ul>
        </MobileMenu>
        <div className="hr">
          <LangSwitch locale={locale} />
          <LangMenu locale={locale} />
          <Cta href={waLink(locale, h.chat.wa)} className="btn btn-m" >{h.cta}</Cta>
        </div>
      </div>
    </header>
  );
}
