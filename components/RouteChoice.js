import { waLink } from "@/lib/site";
import Cta from "@/components/Cta";

const T = {
  nl: {
    title: "Kies je route",
    text: "Twee manieren om je Google Merchant Center goed te krijgen. Kies wat bij je past.",
    fast: {
      badge: "Snelst",
      name: "Snelle route via MediaGrow",
      lead: "Je werkt via een MediaGrow Google-account met persoonlijke begeleiding. Soms al binnen een dag geregeld, met ongeveer 95% slagingspercentage.",
      points: [
        "Hulp bij onboarding: ads-account, GMC en tracking",
        "Beleidskwesties en schorsingen",
        "Tech- en adminproblemen",
        "Een accountmanager voor je prestaties",
      ],
      prices: [["GMC-opzet", 349], ["Herstel na schorsing", 449]],
      note: "Daarnaast betaal je MediaGrow $300 per maand en 3,4% top-up fee. Dat loopt rechtstreeks via MediaGrow.",
      btn: "Start via WhatsApp",
      wa: "Hoi, ik wil graag de snelle route via MediaGrow. Ik heb hulp nodig met: ",
    },
    own: {
      badge: "Eigen account",
      name: "Op je eigen account",
      lead: "Onze eigen aanpak op jouw eigen Google-account. Ook hier komen de meeste aanvragen er goed doorheen, met persoonlijke begeleiding en garantie.",
      points: [
        "Je account blijft van jou, jij blijft eigenaar",
        "Met garantie: 1 week op GMC-opzet, 14 dagen bij herstel",
        "Eenmalige prijs, geen maandkosten aan ons",
        "Persoonlijke begeleiding via WhatsApp",
      ],
      prices: [["GMC-opzet", 750], ["Herstel na schorsing", 750]],
      note: "",
      btn: "Start via WhatsApp",
      wa: "Hoi, ik wil graag op mijn eigen account starten. Ik heb hulp nodig met: ",
    },
    excl: "excl. btw",
    help: "Twijfel je? Stuur ons een bericht, dan kiezen we samen de beste route.",
    helpBtn: "Vraag advies via WhatsApp",
    helpWa: "Hoi, ik twijfel tussen de snelle route via MediaGrow en mijn eigen account. Kunnen jullie meedenken?",
  },
  en: {
    title: "Choose your route",
    text: "Two ways to get your Google Merchant Center right. Pick what suits you.",
    fast: {
      badge: "Fastest",
      name: "Fast route via MediaGrow",
      lead: "You work through a MediaGrow Google account with personal support. Sometimes sorted within a day, with a success rate of around 95%.",
      points: [
        "Help with onboarding: ads account, GMC and tracking",
        "Policy issues and suspensions",
        "Tech and admin issues",
        "An account manager for your performance",
      ],
      prices: [["GMC setup", 349], ["Suspension recovery", 449]],
      note: "On top of that you pay MediaGrow $300 per month and a 3.4% top-up fee. This is paid directly to MediaGrow.",
      btn: "Start via WhatsApp",
      wa: "Hi, I'd like the fast route via MediaGrow. I need help with: ",
    },
    own: {
      badge: "Own account",
      name: "On your own account",
      lead: "Our own proven approach on your own Google account. Here too, most applications get through, with personal support and a guarantee.",
      points: [
        "Your account stays yours, you stay the owner",
        "With guarantee: 1 week on GMC setup, 14 days on recovery",
        "One-off price, no monthly costs to us",
        "Personal support via WhatsApp",
      ],
      prices: [["GMC setup", 750], ["Suspension recovery", 750]],
      note: "",
      btn: "Start via WhatsApp",
      wa: "Hi, I'd like to start on my own account. I need help with: ",
    },
    excl: "excl. VAT",
    help: "Not sure? Send us a message and we'll pick the best route together.",
    helpBtn: "Ask for advice on WhatsApp",
    helpWa: "Hi, I'm torn between the fast route via MediaGrow and my own account. Can you help me choose?",
  },
};

function Card({ d, locale, excl, fast }) {
  return (
    <article className={"rc-c" + (fast ? " rc-f" : "")}>
      <span className="rc-b">{d.badge}</span>
      <h3>{d.name}</h3>
      <p className="rc-l">{d.lead}</p>
      <ul>{d.points.map((x) => <li key={x}>{x}</li>)}</ul>
      <div className="rc-p">
        {d.prices.map(([n, p]) => (
          <div key={n}>
            <span>{n}</span>
            <b>€{new Intl.NumberFormat(locale === "nl" ? "nl-NL" : "en-US").format(p)}<small> {excl}</small></b>
          </div>
        ))}
      </div>
      {d.note ? <p className="rc-n">{d.note}</p> : null}
      <div className="rc-btns">
        <Cta className={"btn " + (fast ? "btn-m" : "btn-d")} href={waLink(locale, d.wa)}>{d.btn}</Cta>
      </div>
    </article>
  );
}

export default function RouteChoice({ locale }) {
  const t = T[locale] || T.en;
  return (
    <section id="route" className="soft">
      <div className="w">
        <div className="head c"><h2>{t.title}</h2><p>{t.text}</p></div>
        <div className="rc-g">
          <Card d={t.fast} locale={locale} excl={t.excl} fast />
          <Card d={t.own} locale={locale} excl={t.excl} />
        </div>
        <div className="rc-h">
          <p>{t.help}</p>
          <Cta className="btn btn-d" href={waLink(locale, t.helpWa)}>{t.helpBtn}</Cta>
        </div>
      </div>
    </section>
  );
}
