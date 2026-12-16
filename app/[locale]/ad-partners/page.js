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
            <div className="ah-d">
              <div className="ah-dh">
                <span className="ah-ok" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
                <div><b>{a.hero.dealTitle}</b><small>{a.hero.hubSub}</small></div>
              </div>
              {a.channels.slice(0, 4).map(([id, name, tag]) => (
                <div className="ah-dr" key={id}>
                  <span className="ah-dl"><img src={logo(id)} alt={name} /></span>
                  <span className="ah-dt">{tag}</span>
                  <em className="ah-pill">{a.hero.dealPill}</em>
                </div>
              ))}
              <div className="ah-gr">
                <span className="ah-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
                <b>{a.hero.growTitle}</b>
              </div>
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
