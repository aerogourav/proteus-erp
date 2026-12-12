import { ArrowRight, BarChart3, ClipboardList, Languages, ListChecks, PhoneCall, PlayCircle, Smartphone, Wallet } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { WhatsAppButton, WhatsAppFloat } from "@/components/marketing/whatsapp-button";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Agro Calling CRM for pesticide, fertiliser and seed companies in India", "Calling CRM for Indian agro-input companies: daily call lists for tele-callers, follow-ups, orders with fixed pack prices, payments and reports, in Hindi/Hinglish and English. Try the live demo.", "/agro");

const pains = [
  ["Kisan/dealer ki list Excel aur register me", "Har caller ki apni list. Kaun call hua, kya bola, kisko dobara call karna hai, kisi ko nahi pata."],
  ["Follow-up bhool jaate hai", "“15 din baad call karna” yaad nahi rehta. Season me ek follow-up miss = order miss."],
  ["Rate aur payment ka hisaab alag-alag", "Pack ke hisaab se rate haath se likhe jaate hai. Advance aur baaki payment alag register me."],
] as const;

const features = [
  { icon: PhoneCall, title: "Aaj ki call list", body: "Caller app kholta hai aur dikhta hai aaj kisko call karna hai. “Start calling” se ek ke baad ek." },
  { icon: ListChecks, title: "Call ka result, ek tap me", body: "Hot customer, price issue, order booked… agla follow-up apne aap set ho jata hai." },
  { icon: ClipboardList, title: "Order, fixed rate ke saath", body: "Aapke products aur pack sizes. Rate sirf owner badal sakta hai, caller nahi." },
  { icon: Wallet, title: "Finance aur payment", body: "Order caller se finance desk tak. Advance, baaki payment, dispatch aur delivery: sab ek jagah." },
  { icon: BarChart3, title: "Reports", body: "Din, product, zila aur caller ke hisaab se sale. Excel aur PDF export." },
  { icon: Languages, title: "Hinglish + English", body: "Ek button se bhasha badlein. ₹ aur Indian number format." },
  { icon: Smartphone, title: "Sasta Android phone bhi chalega", body: "Bade buttons, chhoti screen pe bhi sab saaf. Laptop pe bhi." },
] as const;

const steps = [
  ["Demo call (20 min)", "Aapki team aur kaam samajhte hai, aur live demo dikhate hai."],
  ["Setup (1–2 hafte)", "Aapka naam, logo, products, rate, callers aur call stages hum daalte hai."],
  ["Training", "Hinglish training video aur ek call. Callers ek din me seekh jaate hai."],
  ["Live + support", "WhatsApp pe support. Data India (Mumbai) me, automatic backup ke saath."],
] as const;

export default function AgroLandingPage() {
  return <div className="b-site">
    <SiteHeader />
    <main id="top">
      <section className="b-hero b-dark" aria-labelledby="agro-title">
        <div className="b-wrap b-hero-grid">
          <div>
            <span className="b-kicker">India · Pesticide, fertiliser aur seed companies</span>
            <h1 id="agro-title" className="b-case-title">Aapki calling team ke liye CRM.</h1>
            <p className="b-lead">Tele-callers ki roz ki call list, follow-up reminder, order aur payment ka hisaab: sab ek app me, Hinglish aur English dono me. Excel aur register ki zaroorat nahi.</p>
            <div className="b-hero-actions">
              <a className="b-btn b-btn-primary" href="/agro-demo" target="_blank" rel="noopener">Live demo kholein <ArrowRight size={18} /></a>
              <WhatsAppButton className="b-btn b-btn-ghost" />
            </div>
            <p className="b-hero-pilot"><a href="#video"><PlayCircle size={16} aria-hidden="true" /> 1 minute ka video dekhein</a></p>
          </div>
          <div className="b-case-phones">
            <figure className="b-shot b-case-phone"><Image src="/case-studies/agro-crm/overview-mobile.webp" width={360} height={780} priority sizes="(max-width: 900px) 45vw, 260px" alt="Caller dashboard on a phone: farmers to call today" /></figure>
            <figure className="b-shot b-case-phone"><Image src="/case-studies/agro-crm/calling-mobile.webp" width={360} height={780} priority sizes="(max-width: 900px) 45vw, 260px" alt="Calling session on a phone: choose the call result" /></figure>
          </div>
        </div>
      </section>

      <section className="b-section" style={{ paddingTop: 32 }} aria-labelledby="agro-pain-title">
        <div className="b-wrap">
          <span className="b-kicker">Kya yeh aapki kahani hai?</span>
          <h2 className="b-h2" id="agro-pain-title">Team badh rahi hai, par kaam abhi bhi register me.</h2>
          <div className="b-problems">{pains.map(([title, body]) => <article className="b-problem" key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
        </div>
      </section>

      <section className="b-section" style={{ paddingTop: 0 }} id="video" aria-labelledby="agro-video-title">
        <div className="b-wrap b-film-wrap">
          <span className="b-kicker">1 minute ka video</span>
          <h2 className="b-h2" id="agro-video-title">Dekhiye, caller ka din kaise chalta hai.</h2>
          <video className="b-film" controls playsInline preload="none" poster="/video/agro-crm-promo-poster.jpg" aria-label="Agro Calling CRM promo video, 1 minute 21 seconds, English voiceover and Hinglish captions">
            <source src="/video/agro-crm-promo.mp4" type="video/mp4" />
          </video>
          <p className="b-fineprint">English awaaz + Hinglish captions · demo company aur sample data</p>
        </div>
      </section>

      <section className="b-section" style={{ paddingTop: 0 }} aria-labelledby="agro-features-title">
        <div className="b-wrap">
          <span className="b-kicker">Kya milta hai</span>
          <h2 className="b-h2" id="agro-features-title">Calling team ko jo chahiye, bas wahi.</h2>
          <div className="b-case-features">{features.map(({ icon: Icon, title, body }) => <article className="b-case-feature" key={title}>
            <span className="b-pillar-icon"><Icon size={22} aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>)}
            <article className="b-case-feature b-case-feature-cta">
              <h3>Khud chala ke dekhiye</h3>
              <p>Demo me Admin, Caller ya Finance bankar login karein. Sab sample data hai.</p>
              <a className="b-btn b-btn-dark" href="/agro-demo" target="_blank" rel="noopener">Live demo <ArrowRight size={16} /></a>
            </article>
          </div>
        </div>
      </section>

      <section className="b-section" style={{ paddingTop: 0 }} aria-labelledby="agro-proof-title">
        <div className="b-wrap">
          <Link className="b-case-teaser" href="/work/agro-calling-crm" style={{ color: "inherit", textDecoration: "none" }}>
            <div>
              <span className="b-kicker">Pehla client</span>
              <h2 className="b-h2" id="agro-proof-title">Water Agro Life, Delhi.</h2>
              <p className="b-lead">Owner, 4 tele-callers aur ek finance desk ab ek hi app pe kaam karte hai. Poori case study padhiye.</p>
              <span className="b-hero-pilot" style={{ display: "block" }}><span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--b-accent-ink)" }}>Case study padhein <ArrowRight size={16} /></span></span>
            </div>
            <figure className="b-shot"><Image src="/case-studies/agro-crm/orders.webp" width={1360} height={900} sizes="(max-width: 860px) 100vw, 520px" alt="Orders list with payment and delivery status" /><figcaption>Sample data</figcaption></figure>
          </Link>
        </div>
      </section>

      <section className="b-section b-dark" aria-labelledby="agro-steps-title">
        <div className="b-wrap">
          <span className="b-kicker">Kaise shuru karein</span>
          <h2 className="b-h2" id="agro-steps-title">Demo se live tak, 2 hafte.</h2>
          <ol className="b-steps b-steps-4">{steps.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>
          <p className="b-fineprint">Payment tabhi, jab CRM aapki team ke liye live ho jaye. Price aapke callers aur zarooraton ke hisaab se, pehle likhit me.</p>
        </div>
      </section>

      <section className="b-section" aria-labelledby="agro-cta-title">
        <div className="b-wrap b-cta">
          <div className="b-cta-copy">
            <div><h2 className="b-h2" id="agro-cta-title" style={{ marginBottom: 8 }}>20 minute ka demo book karein.</h2><p className="b-lead">Aapke 3–4 products ke saath live dikhayenge. Pasand na aaye toh koi baat nahi.</p></div>
          </div>
          <div className="b-hero-actions" style={{ marginTop: 0 }}>
            <WhatsAppButton />
            <Link className="b-btn b-btn-ghost" href="/contact?offer=walkthrough">Contact form</Link>
          </div>
        </div>
      </section>
    </main>
    <WhatsAppFloat />
    <SiteFooter />
  </div>;
}
