import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight, CheckCircle2, Shield, Info } from "lucide-react";
import { macbookGruppen, macbookAnzahl, MACBOOK_PREISSEITEN, displayAb } from "@/lib/macbookModels";

export const metadata: Metadata = {
  title: "MacBook Reparatur Heimberg & Thun – Air & Pro | B-repair&service",
  description:
    "MacBook Reparatur in Heimberg bei Thun: Display, Akku, Tastatur, Trackpad und Ladeanschluss für MacBook Air und MacBook Pro (M1 bis M5 und Intel). Kostenlose Diagnose, Fixpreis, 6 Monate Garantie.",
  keywords:
    "MacBook Reparatur Thun, MacBook Reparatur Heimberg, MacBook Display Reparatur, MacBook Akku tauschen, MacBook Pro Reparatur, MacBook Air Reparatur, MacBook Tastatur Reparatur, MacBook Reparatur Bern",
  openGraph: {
    title: "MacBook Reparatur in Heimberg bei Thun",
    description: "MacBook Air und MacBook Pro: Modell wählen, Reparatur anfragen. Kostenlose Diagnose und 6 Monate Garantie.",
    locale: "de_CH",
    type: "website",
  },
};

const waHref = (modell: string) =>
  `https://wa.me/41764020306?text=${encodeURIComponent(
    `Hallo, ich brauche eine Reparatur für mein ${modell}. Was kostet das?`,
  )}`;

const steps = [
  { num: "01", title: "Modell wählen", desc: "Suchen Sie oben Ihr MacBook aus und schreiben Sie uns kurz, was defekt ist." },
  { num: "02", title: "Kostenlose Diagnose", desc: "Wir prüfen Ihr MacBook in Heimberg und nennen Fixpreis und Dauer, bevor wir starten." },
  { num: "03", title: "Reparatur", desc: "Nach Ihrer Freigabe reparieren wir. Fehlt ein Teil, bestellen wir es und sagen Ihnen, wann es da ist." },
  { num: "04", title: "Abholen", desc: "Sie holen Ihr MacBook getestet ab – mit 6 Monaten Garantie auf die Reparatur." },
];

const faq = [
  {
    q: "Welche MacBook-Modelle reparieren Sie?",
    a: "Wir reparieren MacBook Air und MacBook Pro mit Apple Silicon (M1 bis M5) und ältere Intel-Modelle ab etwa 2012, dazu das MacBook 12″. Ist Ihr Modell nicht aufgeführt, fragen Sie einfach per WhatsApp oder Telefon nach.",
  },
  {
    q: "Wie finde ich heraus, welches MacBook ich habe?",
    a: "Klicken Sie oben links auf das Apple-Menü und dann auf „Über diesen Mac“. Dort stehen Modell, Bildschirmgrösse und Jahr, zum Beispiel „MacBook Air 13 Zoll, M2, 2022“. Startet das MacBook nicht mehr, steht die Modellnummer (A….) klein auf der Unterseite.",
  },
  {
    q: "Was kostet eine MacBook-Reparatur?",
    a: "Das hängt vom Modell und vom Defekt ab – ein Akku für ein älteres MacBook Air kostet deutlich weniger als ein Display für ein aktuelles MacBook Pro. Die Diagnose ist kostenlos, und Sie bekommen vor der Reparatur einen verbindlichen Fixpreis.",
  },
  {
    q: "Bleiben meine Daten erhalten?",
    a: "Bei Display-, Akku- oder Tastaturreparaturen bleibt die SSD unberührt, und wir greifen nicht auf Ihre Dateien zu. Ein aktuelles Time-Machine-Backup empfehlen wir trotzdem vor jeder Reparatur.",
  },
  {
    q: "Lohnt sich ein neuer Akku für mein MacBook?",
    a: "Meistens ja. Zeigt macOS „Service empfohlen“ oder hält der Akku nur noch kurz, ist ein Akkutausch viel günstiger als ein neues Gerät – und das MacBook läuft danach wieder einen ganzen Arbeitstag.",
  },
];

const whatsappSvg = (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white flex-shrink-0">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function MacbookPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "MacBook Reparatur",
    name: "MacBook Reparatur in Heimberg",
    provider: {
      "@type": "LocalBusiness",
      name: "B-repair&service",
      telephone: "+41764020306",
      email: "info@b-repair.ch",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Stationsweg 3",
        postalCode: "3627",
        addressLocality: "Heimberg",
        addressCountry: "CH",
      },
    },
    areaServed: ["Heimberg", "Thun", "Steffisburg", "Kanton Bern"],
  };

  const kartenKlasse =
    "group flex items-center justify-between gap-3 px-5 py-4 rounded-xl bg-white border border-brand-border transition-all duration-200 hover:border-brand-accent hover:ring-1 hover:ring-brand-accent hover:shadow-md hover:-translate-y-0.5 motion-reduce:hover:translate-y-0";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="pt-28 pb-16 bg-grid relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-accent/6 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-brand-gray font-sans mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-accent transition-colors">Start</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/reparatur/macbook-laptop-pc" className="hover:text-brand-accent transition-colors">
              MacBook, Laptop &amp; PC
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-brand-primary font-bold">MacBook</span>
          </nav>

          <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-3">
            MacBook Air &amp; MacBook Pro · Heimberg &amp; Thun
          </span>
          <h1 className="font-headline text-5xl sm:text-6xl lg:text-7xl text-brand-primary mb-5 leading-none">
            MacBook <span className="text-brand-accent">Reparatur</span>
          </h1>
          <p className="font-sans text-brand-gray text-base leading-relaxed max-w-2xl mb-8">
            Gesprungenes Display, schwacher Akku, klemmende Tastatur oder ein MacBook, das nicht mehr
            lädt? Wir reparieren MacBook Air und MacBook Pro – von älteren Intel-Modellen bis zu den
            aktuellen M-Chip-Geräten. Mit kostenloser Diagnose, Fixpreis vorab und 6 Monaten Garantie.
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <a
              href="#modelle"
              className="cta-btn gap-2 px-6 rounded-xl bg-brand-accent text-brand-primary font-sans font-bold text-sm hover:bg-brand-accent-dark transition-all glow-sm"
            >
              Modell wählen <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={waHref("MacBook")}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn gap-2 px-6 rounded-xl text-white font-sans font-bold text-sm hover:opacity-90 transition-opacity"
              style={{ background: "#25D366" }}
            >
              {whatsappSvg}
              WhatsApp schreiben
            </a>
          </div>

          <div className="flex flex-wrap gap-2">
            {["Kostenlose Diagnose", "Fixpreis vorab", "6 Monate Garantie", "Kein Termin nötig"].map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-brand-border bg-white text-brand-gray text-xs font-sans font-bold"
              >
                <CheckCircle2 className="w-3 h-3 text-brand-accent flex-shrink-0" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Modelle ──────────────────────────────────────────────── */}
      <section id="modelle" className="py-14 bg-brand-surface border-y border-brand-border scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-2">
              {macbookAnzahl} Modelle
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">Alle MacBook-Modelle</h2>
            <p className="font-sans text-brand-gray text-sm mt-2">
              Modell wählen – Sie sehen sofort alle Reparaturpreise. Modell nicht dabei?{" "}
              <a href="tel:+41764020306" className="text-brand-accent hover:underline font-bold">
                Einfach anfragen.
              </a>
            </p>
          </div>

          <div className="flex items-start gap-3 p-4 mb-9 rounded-xl bg-white border border-brand-border max-w-2xl mx-auto">
            <Info className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
            <p className="font-sans text-xs text-brand-gray leading-relaxed">
              <strong className="text-brand-primary">Welches MacBook habe ich?</strong> Apple-Menü
              oben links → „Über diesen Mac“. Dort stehen Grösse, Chip und Jahr.
            </p>
          </div>

          <div className="space-y-9">
            {macbookGruppen.map((gruppe) => (
              <div key={gruppe.label}>
                <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-brand-gray mb-3 flex items-center gap-3">
                  {gruppe.label}
                  <span className="h-px flex-1 bg-brand-border" />
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {gruppe.modelle.map((m) => {
                    const inhalt = (
                      <>
                        <span className="min-w-0">
                          <span className="block font-sans font-bold text-brand-primary text-sm">{m.name}</span>
                          <span className="block font-sans text-xs text-brand-gray mt-0.5">
                            {!MACBOOK_PREISSEITEN ? (
                              "Preis anfragen"
                            ) : displayAb(m.slug) ? (
                              <>
                                Display ab{" "}
                                <span className="text-brand-accent font-bold">{displayAb(m.slug)}</span>
                              </>
                            ) : (
                              "Alle Preise ansehen"
                            )}
                          </span>
                        </span>
                        <ChevronRight className="w-4 h-4 text-brand-gray group-hover:text-brand-accent group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                      </>
                    );
                    return MACBOOK_PREISSEITEN ? (
                      <Link key={m.slug} href={`/reparatur/macbook/${m.slug}`} className={kartenKlasse}>
                        {inhalt}
                      </Link>
                    ) : (
                      <a key={m.slug} href={waHref(m.name)} target="_blank" rel="noopener noreferrer" className={kartenKlasse}>
                        {inhalt}
                      </a>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Ablauf ───────────────────────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-2">
              Einfach &amp; transparent
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">So läuft Ihre MacBook-Reparatur ab</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div key={step.num}>
                <div className="font-headline text-7xl font-bold leading-none mb-3 select-none text-brand-accent/15">
                  {step.num}
                </div>
                <h3 className="font-headline text-xl text-brand-primary mb-2">{step.title}</h3>
                <p className="font-sans text-brand-gray text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section className="py-16 lg:py-20 bg-brand-surface border-y border-brand-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-2">
              Häufige Fragen
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">MacBook Reparatur FAQ</h2>
          </div>
          <div className="divide-y divide-brand-border border border-brand-border rounded-2xl overflow-hidden">
            {faq.map((item) => (
              <details key={item.q} className="group bg-white">
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer hover:bg-brand-surface transition-colors list-none">
                  <span className="font-sans font-bold text-brand-primary text-sm leading-snug">{item.q}</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 text-brand-gray flex-shrink-0 transition-transform group-open:rotate-180"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </summary>
                <div className="px-6 pb-5 pt-1">
                  <p className="font-sans text-brand-gray text-sm leading-relaxed">{item.a}</p>
                </div>
              </details>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              { icon: Shield, text: "6 Monate Garantie auf alle Reparaturen" },
              { icon: CheckCircle2, text: "Fixpreis vor der Reparatur" },
            ].map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-brand-border text-sm font-sans text-brand-gray"
              >
                <Icon className="w-4 h-4 text-brand-accent flex-shrink-0" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────── */}
      <section className="py-14 bg-brand-primary">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-headline text-3xl sm:text-4xl text-white mb-3">MacBook defekt? Wir helfen.</h2>
          <p className="font-sans text-sm mb-8" style={{ color: "#8899AA" }}>
            Kostenlose Diagnose · Fixpreis vorab · 6 Monate Garantie
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href={waHref("MacBook")}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn gap-2 px-6 rounded-xl text-white font-sans font-bold text-sm hover:opacity-90 transition-opacity"
              style={{ background: "#25D366" }}
            >
              {whatsappSvg}
              WhatsApp schreiben
            </a>
            <Link
              href="/kontakt"
              className="cta-btn gap-2 px-6 rounded-xl bg-brand-accent text-brand-primary font-sans font-bold text-sm hover:bg-brand-accent-dark transition-all"
            >
              Anfrage senden <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
