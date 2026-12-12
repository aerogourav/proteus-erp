import { ArrowRight, BarChart3, ClipboardList, Languages, ListChecks, MessageSquareQuote, PhoneCall, ShieldCheck, Smartphone, Wallet } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { WhatsAppFloat } from "@/components/marketing/whatsapp-button";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Case study: Calling CRM for an agro-chemical company in India", "How BOH ERP built a calling and order CRM for Water Agro Life LLP: daily call lists, one-tap call results, follow-ups, orders with fixed pack prices, finance and reports, in English and Hinglish.", "/work/agro-calling-crm");

/** Fill in once the client has given written permission to quote them. While null, the page says feedback is being collected. */
const testimonial: { quote: string; name: string; role: string } | null = null;

const facts = [
  ["Client", "Water Agro Life LLP, Delhi"],
  ["Industry", "Agro-chemicals: insecticides, fungicides, fertilisers"],
  ["Users", "Owner, 4 tele-callers and a finance desk"],
  ["Languages", "English and Hinglish"],
] as const;

const problems = [
  ["Calls lived in notebooks and Excel", "Each caller kept their own list of farmers. Nobody could see who was called, what they said, or who needed a call back."],
  ["Follow-ups were forgotten", "A farmer who said “call me in 15 days” was easy to lose. Missed call-backs meant missed orders in the season."],
  ["Prices and payments drifted", "Rates were typed by hand for each pack size, and part payments were tracked separately from the order."],
] as const;

const features = [
  { icon: PhoneCall, title: "Today’s call list", body: "Each caller opens the app and sees who to call today. “Start calling” goes through the list one farmer after another." },
  { icon: ListChecks, title: "Call result in one tap", body: "Ten call stages agreed with the client, such as Hot Customer, Price Issue or Order Booked. Each one sets the next follow-up automatically." },
  { icon: ClipboardList, title: "Orders with fixed prices", body: "42 products and 100 pack sizes. Prices come from the product list set by the owner; a caller cannot change a rate." },
  { icon: Wallet, title: "Finance desk", body: "Orders move from caller to finance. Finance records advance and part payments, dispatch and delivery. Pending amounts are always visible." },
  { icon: BarChart3, title: "Reports and export", body: "Sales by day, product, district and caller. The owner sees the whole team; each caller sees their own numbers. Export to Excel and PDF." },
  { icon: ShieldCheck, title: "Roles and permissions", body: "Callers see only their own farmers. Finance sees only orders sent to it. The owner can switch permissions per role and add new roles later." },
  { icon: Languages, title: "English and Hinglish", body: "Every screen works in both languages, with a toggle at the top. Indian number format and dates in IST." },
  { icon: Smartphone, title: "Built for the phone", body: "Designed for callers on a budget Android phone: large tap targets, works from 360 px wide, no sideways scrolling." },
] as const;

const engineering = [
  ["Access rules in the database", "Who can see and change what is enforced in the database itself, not just hidden in the screens, and each rule is covered by automated tests."],
  ["Every change is logged", "New farmers, calls, orders, payments, rate changes and exports are written to an activity log with who did it and when."],
  ["Data stays in India", "Hosted on Supabase in the Mumbai region, with automated backups the owner can download."],
  ["Configured, not rewritten", "Company name, logo, stages, crops, lists, targets and permissions are settings. The next agro company gets the same core, set up for them."],
] as const;

const screens = [
  { src: "/case-studies/agro-crm/overview.webp", alt: "Caller dashboard: greeting with a field illustration, follow-ups due, today’s call list and top products", caption: "Caller dashboard with today’s call list" },
  { src: "/case-studies/agro-crm/log-call.webp", alt: "Follow-ups screen with a farmer’s profile, call history and a Log call button", caption: "Farmer profile, call history and follow-ups" },
  { src: "/case-studies/agro-crm/orders.webp", alt: "Orders list with payment and delivery status for each order", caption: "Orders with payment and delivery status" },
  { src: "/case-studies/agro-crm/reports.webp", alt: "Reports: sales, collected and pending amounts, daily sales chart, sales by product and district", caption: "Reports for the owner" },
] as const;

export default function AgroCallingCrmCaseStudy() {
  return <div className="b-site">
    <SiteHeader />
    <main id="top">
      <section className="b-hero b-dark" aria-labelledby="case-title">
        <div className="b-wrap b-hero-grid">
          <div>
            <span className="b-kicker">Case study · Agro-chemicals · India</span>
            <h1 id="case-title" className="b-case-title">A calling CRM for an agro-chemical company.</h1>
            <p className="b-lead">Water Agro Life sells crop protection and nutrition products to farmers by phone. We replaced their notebooks and spreadsheets with one app for calls, follow-ups, orders and payments, set up around how their team already works.</p>
            <div className="b-hero-actions">
              <Link className="b-btn b-btn-primary" href="/contact?offer=call">Get one for your company <ArrowRight size={18} /></Link>
              <a className="b-btn b-btn-ghost" href="/agro-demo" target="_blank" rel="noopener">Try the live demo</a>
            </div>
          </div>
          <div className="b-case-phones">
            <figure className="b-shot b-case-phone"><Image src="/case-studies/agro-crm/overview-mobile.webp" width={360} height={780} priority sizes="(max-width: 900px) 45vw, 260px" alt="Caller dashboard on a phone: Hello Rahul, 6 farmers to call today" /></figure>
            <figure className="b-shot b-case-phone"><Image src="/case-studies/agro-crm/calling-mobile.webp" width={360} height={780} priority sizes="(max-width: 900px) 45vw, 260px" alt="Calling session on a phone: call 1 of 9, choose the call result and add a remark" /></figure>
          </div>
        </div>
        <div className="b-wrap">
          <dl className="b-case-facts">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <p className="b-fineprint b-case-note">Screens on this page show sample data, not the client’s real farmers or orders.</p>
        </div>
      </section>

      <section className="b-section" style={{ paddingTop: 32 }} aria-labelledby="case-problem-title">
        <div className="b-wrap">
          <span className="b-kicker">Before</span>
          <h2 className="b-h2" id="case-problem-title">A growing calling team, run on notebooks and Excel.</h2>
          <div className="b-problems">{problems.map(([title, body]) => <article className="b-problem" key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
        </div>
      </section>

      <section className="b-section" style={{ paddingTop: 0 }} aria-labelledby="case-built-title">
        <div className="b-wrap">
          <span className="b-kicker">What we built</span>
          <h2 className="b-h2" id="case-built-title">Everything a calling team needs, and nothing it doesn’t.</h2>
          <p className="b-lead">Each feature was agreed with the owner on a clickable demo first, then built for daily use.</p>
          <div className="b-case-features">{features.map(({ icon: Icon, title, body }) => <article className="b-case-feature" key={title}>
            <span className="b-pillar-icon"><Icon size={22} aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>)}</div>
        </div>
      </section>

      <section className="b-section" style={{ paddingTop: 0 }} id="video" aria-labelledby="case-video-title">
        <div className="b-wrap b-film-wrap">
          <span className="b-kicker">1-minute video</span>
          <h2 className="b-h2" id="case-video-title">A caller’s day in the CRM.</h2>
          <video className="b-film" controls playsInline preload="none" poster="/video/agro-crm-promo-poster.jpg" aria-label="Agro calling CRM promo video, 1 minute 21 seconds, English voiceover and Hinglish captions">
            <source src="/video/agro-crm-promo.mp4" type="video/mp4" />
          </video>
          <p className="b-fineprint">English voiceover, Hinglish captions · demo company and sample data</p>
        </div>
      </section>

      <section className="b-section" style={{ paddingTop: 0 }} id="screens" aria-labelledby="case-screens-title">
        <div className="b-wrap">
          <span className="b-kicker">Screens</span>
          <h2 className="b-h2" id="case-screens-title">What the team works with every day.</h2>
          <div className="b-case-screens">{screens.map((screen) => <figure className="b-shot" key={screen.src}>
            <Image src={screen.src} width={1360} height={900} sizes="(max-width: 860px) 100vw, 580px" alt={screen.alt} />
            <figcaption>{screen.caption} · sample data</figcaption>
          </figure>)}</div>
        </div>
      </section>

      <section className="b-section b-dark" aria-labelledby="case-eng-title">
        <div className="b-wrap">
          <span className="b-kicker">Under the hood</span>
          <h2 className="b-h2" id="case-eng-title">Built to be trusted with a company’s sales data.</h2>
          <ol className="b-steps b-steps-4">{engineering.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>
          <p className="b-fineprint">React, TypeScript and Supabase (Postgres) · hosted in Mumbai</p>
        </div>
      </section>

      <section className="b-section" aria-labelledby="case-quote-title">
        <div className="b-wrap">
          <span className="b-kicker">What the client says</span>
          {testimonial ? <figure className="b-case-quote">
            <MessageSquareQuote size={30} aria-hidden="true" />
            <blockquote id="case-quote-title">“{testimonial.quote}”</blockquote>
            <figcaption><b>{testimonial.name}</b> · {testimonial.role}</figcaption>
          </figure> : <div className="b-case-quote is-pending">
            <MessageSquareQuote size={30} aria-hidden="true" />
            <h2 id="case-quote-title">Feedback coming soon.</h2>
            <p>The team is in its first months of daily use. We will share the owner’s own words here once they have had time to judge it.</p>
          </div>}
        </div>
      </section>

      <section className="b-section b-dark" aria-labelledby="case-cta-title">
        <div className="b-wrap b-cta">
          <div className="b-cta-copy">
            <div><h2 className="b-h2" id="case-cta-title" style={{ marginBottom: 8 }}>Does your sales team run on calls and Excel?</h2><p className="b-lead">Agro-chemical, fertiliser and seed companies work the same way. We set up the same core for your products, stages and team, in your language.</p></div>
          </div>
          <div className="b-hero-actions" style={{ marginTop: 0 }}>
            <Link className="b-btn b-btn-primary" href="/contact?offer=call">Talk to us <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
    </main>
    <WhatsAppFloat />
    <SiteFooter />
  </div>;
}
