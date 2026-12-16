import { ads } from "@/lib/pages";
import { waLink } from "@/lib/site";
import { content } from "@/lib/content";
import TrustRow from "@/components/TrustRow";
import HeroBadge from "@/components/HeroBadge";
import Faq from "@/components/Faq";
import WhoBadge from "@/components/WhoBadge";
import Cta from "@/components/Cta";
import Slider from "@/components/Slider";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return { title: locale === "nl" ? "Advertentiepartners | MerchantPilot" : "Ad partners | MerchantPilot" };
}

const agency = { google: "/agencies/storm.png", meta: "/agencies/mediagrow.png", pinterest: "/agencies/ps.png", ecomflows: "/agencies/ecomflows.png" };
// Deal blocks per partner. Google (Storm) is real; Meta and Pinterest still use placeholder numbers.
const P = {
  en: { was: "Normally", now: "Via MerchantPilot", month: "per month", fee: "+ 8% ad fee" },
  nl: { was: "Normaal", now: "Via MerchantPilot", month: "per maand", fee: "+ 8% advertentiekosten" },
};
const deals = (l) => {
  const t = P[l], nl = l === "nl";
  const std = { was: ["€300", t.month, t.fee], now: ["€150", t.month, t.fee] };
  return {
    google: {
      was: ["€1.000".replace(".", nl ? "." : ","), nl ? "eenmalige opstart" : "one-time setup", nl ? "+ 12,5% van je advertentiebudget" : "+ 12.5% of your ad spend"],
      now: ["8%", nl ? "advertentiekosten" : "ad fee", nl ? "Goedgekeurd Merchant Center vereist" : "Approved Merchant Center required"],
    },
    meta: std,
    pinterest: std,
  };
};
// Partners with their own landing page for MerchantPilot clients: the button goes there instead of WhatsApp.
const partnerLink = { ecomflows: "https://www.ecomflows.io/partners/merchantpilot" };
const logo = (id) => `/logos/${id === "google" ? "google-ads" : id}.png`;

export default async function AdPartners({ params }) {
  const { locale } = await params;
  const a = ads[locale];
  const deal = deals(locale);
  const t = P[locale];
  const c = content[locale];
  const flow = locale === "nl" ? {
    title: "Eén webshop, vier kanalen die elkaar versterken",
    steps: [
      ["pinterest", "Pinterest", "Ontdekken", "Wekt interesse met inspirerende producten"],
      ["meta", "Facebook", "Bereiken", "Houdt je merk in beeld bij die bezoekers"],
      ["google", "Google", "Zoeken", "Vangt mensen op die klaar zijn om te kopen"],
      ["ecomflows", "E-mail", "Behouden", "Brengt kopers terug voor een volgende bestelling"],
    ],
    loop: "Elke ronde vergroot je bereik",
  } : {
    title: "One store, four channels that strengthen each other",
    steps: [
      ["pinterest", "Pinterest", "Discover", "Sparks interest with inspiring products"],
      ["meta", "Facebook", "Reach", "Keeps your brand in front of those visitors"],
      ["google", "Google", "Search", "Catches people who are ready to buy"],
      ["ecomflows", "Email", "Retain", "Brings buyers back for their next order"],
    ],
    loop: "Every round widens your reach",
  };

  return (
    <>
      <section className="ah">
        <div className="w ah-g">
          <div className="ah-l">
            <HeroBadge locale={locale} />
            <p className="ah-k">{a.hero.kicker}</p>
            <h1>{a.hero.title}</h1>
            <div className="ah-b">
              <Cta className="btn btn-m" href={waLink(locale, a.hero.waText)}>{a.hero.btn1}</Cta>
              <a className="btn btn-o" href="#partners">{a.hero.btn2}</a>
            </div>
            <TrustRow line={c.hero.trustLine} sub={c.hero.trustSub} />
          </div>
          <div className="ah-v ah-v2">
            <div className="ah-f">
              <p className="ah-ft">{flow.title}</p>
              <div className="ah-fw">
                <ol className="ah-fl">
                  {flow.steps.map(([id, nm, tag, txt]) => {
                    const mark = { google: "/logos/ic-google.png", meta: "/logos/ic-meta.png", pinterest: "/logos/ic-pinterest.png" }[id];
                    return (
                      <li key={id}>
                        <span className="ah-ic" aria-hidden="true">{mark ? <img src={mark} alt="" /> : <svg viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" /><path d="M4 7.5l8 6 8-6" /></svg>}</span>
                        <div className="ah-fx"><b>{nm}<em>{tag}</em></b><span>{txt}</span></div>
                      </li>
                    );
                  })}
                </ol>
                <span className="ah-lp" aria-hidden="true"></span>
              </div>
              <p className="ah-fc">{flow.loop}</p>
              <p className="ah-sn"><span>{a.hero.dealPill}</span> {locale === "nl" ? "via onze partners" : "through our partners"}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="soft" id="partners">
        <div className="w">
          <div className="head"><h2>{a.partnersTitle}</h2><p>{a.partnersText}</p></div>
          <Slider className="ap-g">
            {a.partners.map((x) => (
              <article className="ap-c" key={x.id}>
                <div className="ap-top">
                  <div className="ap-lg">{agency[x.id] ? <img src={agency[x.id]} alt={x.name + " partner"} /> : <span className="ap-wm">{x.name}</span>}</div>
                  <span className="ap-r">{x.tag}</span>
                </div>
                <h3>{x.role}</h3>
                <p className="ap-mb">{a.mediaBuyer}</p>
                <ul className="ap-bl">{x.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                <div className="ap-adv"><span>{a.discountLabel}</span><b>{a.discount}</b></div>
                <Cta className="btn btn-d" href={partnerLink[x.id] || waLink(locale, a.waIntro(x.name))}>{a.button}</Cta>
              </article>
            ))}
          </Slider>
        </div>
      </section>

      <section>
        <div className="w">
          <div className="head"><h2>{a.stepsTitle}</h2></div>
          <div className="steps">
            {a.steps.map(([t, d], i) => (
              <div className="step" key={i}><div className="num">{i + 1}</div><b>{t}</b><p style={{ color: "var(--mute)", margin: "6px 0 0" }}>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="soft">
        <div className="w">
          <div className="head c"><h2>{a.faqTitle}</h2></div>
          <Faq items={a.faq} />
        </div>
      </section>

      <section className="cta">
        <div className="w">
          <WhoBadge locale={locale} />
          <h2>{a.cta.title}</h2>
          <p>{a.cta.text}</p>
          <Cta className="btn btn-m" href={waLink(locale, a.hero.waText)}>{a.cta.button}</Cta>
        </div>
      </section>
    </>
  );
}
