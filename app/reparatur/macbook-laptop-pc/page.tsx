import type { Metadata } from "next";
import Link from "next/link";
import {
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Shield,
  Laptop,
  LaptopMinimal,
  Monitor,
  Search,
  MapPin,
  Lock,
} from "lucide-react";

/* Auswahlseite MacBook / Laptop / PC.
   Die drei Unterseiten folgen später. Solange `fertig: false` ist, öffnet die
   Karte eine WhatsApp-Anfrage statt eines Links ins Leere. Sobald die
   Unterseite existiert: `fertig: true` setzen (und sie in die Sitemap nehmen). */
const geraete = [
  {
    key: "macbook",
    href: "/reparatur/macbook",
    fertig: false,
    icon: Laptop,
    name: "MacBook",
    titel: "MacBook Reparatur",
    text: "MacBook Air und MacBook Pro, Intel und Apple Silicon (M1 bis M5): Display, Akku, Tastatur, Trackpad, Ladeanschluss und Flüssigkeitsschäden.",
    tags: ["Air", "Pro", "Akku", "Display"],
  },
  {
    key: "laptop",
    href: "/reparatur/laptop",
    fertig: false,
    icon: LaptopMinimal,
    name: "Laptop",
    titel: "Laptop Reparatur",
    text: "Windows-Notebooks von HP, Lenovo, Dell, ASUS, Acer, MSI und Microsoft Surface: Bildschirm, Akku, Ladebuchse, Lüfter, SSD-Upgrade und Windows-Probleme.",
    tags: ["HP", "Lenovo", "Dell", "ASUS"],
  },
  {
    key: "pc",
    href: "/reparatur/pc",
    fertig: false,
    icon: Monitor,
    name: "PC",
    titel: "PC Reparatur",
    text: "Desktop-PCs, Gaming-PCs, All-in-One und iMac: Fehlersuche, Netzteil, SSD und Arbeitsspeicher, Reinigung, Windows-Neuinstallation und Datenrettung.",
    tags: ["Gaming-PC", "iMac", "Netzteil", "SSD"],
  },
];

const waHref = (geraet: string) =>
  `https://wa.me/41764020306?text=${encodeURIComponent(
    `Hallo, ich habe ein Problem mit meinem ${geraet}. Können Sie mir helfen?`,
  )}`;

const defekte = [
  { titel: "Display defekt", text: "Gesprungenes Glas, Streifen, Flackern oder ein schwarzes Bild – wir tauschen das Panel oder die komplette Display-Einheit." },
  { titel: "Akku schwach", text: "Schaltet sich ab, lädt nicht mehr voll oder „Service empfohlen“: Akkutausch statt Neukauf." },
  { titel: "Lädt nicht mehr", text: "Ladebuchse, USB-C, MagSafe oder Netzteil – wir finden heraus, wo der Strom hängen bleibt." },
  { titel: "Tastatur & Trackpad", text: "Klemmende oder fehlende Tasten, verschüttete Getränke, Trackpad ohne Klick – Reparatur oder Topcase-Tausch." },
  { titel: "Langsam, laut, heiss", text: "Reinigung, neue Wärmeleitpaste, SSD statt Festplatte und mehr Arbeitsspeicher machen ältere Geräte wieder schnell." },
  { titel: "Startet nicht / Software", text: "Bootprobleme, Viren, macOS- oder Windows-Neuinstallation und Datenrettung vor der Reparatur." },
];

const steps = [
  { num: "01", title: "Vorbeibringen", desc: "Kommen Sie nach Heimberg oder beschreiben Sie das Problem vorab per WhatsApp – mit Modellbezeichnung, wenn Sie sie kennen." },
  { num: "02", title: "Kostenlose Diagnose", desc: "Wir prüfen das Gerät und nennen Ihnen Fixpreis und Dauer, bevor irgendetwas gemacht wird." },
  { num: "03", title: "Reparatur", desc: "Erst nach Ihrer Freigabe legen wir los. Fehlt ein Ersatzteil, bestellen wir es und sagen Ihnen, wann es da ist." },
  { num: "04", title: "Abholen", desc: "Sie holen Ihr Gerät getestet zum vereinbarten Preis ab – mit 6 Monaten Garantie auf die Reparatur." },
];

const faq = [
  {
    q: "Reparieren Sie MacBooks, Laptops und PCs aller Marken?",
    a: "Ja. Wir reparieren MacBook Air und MacBook Pro, Windows-Laptops von HP, Lenovo, Dell, ASUS, Acer, MSI und Microsoft Surface sowie Desktop-PCs, Gaming-PCs und iMacs. Ist Ihr Modell exotisch, fragen Sie kurz per WhatsApp oder Telefon nach.",
  },
  {
    q: "Was kostet eine Laptop- oder MacBook-Reparatur?",
    a: "Das hängt vom Modell und vom Defekt ab – ein Akku für ein älteres MacBook kostet deutlich weniger als ein Display für ein aktuelles MacBook Pro. Die Diagnose ist bei uns kostenlos, und Sie erhalten vor der Reparatur einen verbindlichen Fixpreis ohne versteckte Kosten.",
  },
  {
    q: "Wie lange dauert die Reparatur?",
    a: "Das nennen wir Ihnen bei der Diagnose. Einfache Arbeiten wie Reinigung, Software oder ein Teil, das wir an Lager haben, gehen oft schnell. Müssen wir ein Ersatzteil bestellen, sagen wir Ihnen vorher, wann es eintrifft.",
  },
  {
    q: "Bleiben meine Daten bei der Reparatur erhalten?",
    a: "Bei Hardware-Reparaturen wie Display- oder Akkutausch bleiben Ihre Daten in der Regel unberührt, und wir greifen nicht auf Ihre Dateien zu. Trotzdem empfehlen wir ein Backup (z. B. Time Machine oder OneDrive). Startet das Gerät nicht mehr, retten wir die Daten nach Möglichkeit vor der Reparatur.",
  },
  {
    q: "Lohnt sich die Reparatur oder soll ich neu kaufen?",
    a: "Das sagen wir Ihnen ehrlich nach der Diagnose. Oft ist ein neuer Akku, eine SSD oder ein neues Display viel günstiger als ein neues Gerät – und besser für die Umwelt. Lohnt es sich nicht, raten wir ab.",
  },
  {
    q: "Muss ich einen Termin vereinbaren?",
    a: "Nein, Sie können während der Öffnungszeiten einfach vorbeikommen: Montag bis Freitag 09:30–18:00 und Samstag 10:00–17:00 am Stationsweg 3 in Heimberg. Wenn Sie uns vorab Modell und Problem schreiben, können wir das Ersatzteil schon bereitlegen.",
  },
];

export const metadata: Metadata = {
  title: "MacBook, Laptop & PC Reparatur Heimberg & Thun | B-repair&service",
  description:
    "MacBook, Laptop und PC Reparatur in Heimberg bei Thun: Display, Akku, Tastatur, Ladebuchse, SSD, Reinigung und Datenrettung. Kostenlose Diagnose, Fixpreis, 6 Monate Garantie.",
  keywords:
    "MacBook Reparatur Thun, Laptop Reparatur Thun, PC Reparatur Thun, Computer Reparatur Heimberg, Notebook Reparatur Bern, MacBook Akku tauschen, Laptop Display Reparatur, PC Reparatur Steffisburg",
  openGraph: {
    title: "MacBook, Laptop & PC Reparatur in Heimberg bei Thun",
    description:
      "Kostenlose Diagnose, Fixpreis vor der Reparatur und 6 Monate Garantie – für MacBook, Windows-Laptop und PC.",
    locale: "de_CH",
    type: "website",
  },
};

const whatsappSvg = (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white flex-shrink-0">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function MacbookLaptopPcPage() {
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
    serviceType: "MacBook, Laptop & PC Reparatur",
    name: "MacBook, Laptop & PC Reparatur in Heimberg",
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
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Computer-Reparaturen",
      itemListElement: geraete.map((g) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: g.titel, description: g.text },
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="pt-28 pb-14 bg-grid relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-accent/6 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <nav className="flex items-center gap-2 text-xs text-brand-gray font-sans mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-accent transition-colors">Start</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-brand-gray">Reparatur</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-brand-primary font-bold">MacBook, Laptop &amp; PC</span>
          </nav>

          <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-3">
            Computer-Reparatur · Heimberg &amp; Thun
          </span>
          <h1 className="font-headline text-5xl sm:text-6xl lg:text-7xl text-brand-primary mb-5 leading-none">
            MacBook, Laptop &amp; PC{" "}
            <span className="text-brand-accent">Reparatur</span>
          </h1>
          <p className="font-sans text-brand-gray text-base leading-relaxed max-w-2xl mb-8">
            Ihr MacBook startet nicht mehr, der Laptop-Bildschirm ist gesprungen oder der PC wird
            immer langsamer? In unserer Werkstatt in Heimberg bei Thun reparieren wir Computer aller
            gängigen Marken – mit kostenloser Diagnose, verbindlichem Fixpreis vor der Reparatur und
            6 Monaten Garantie. Wählen Sie unten Ihr Gerät.
          </p>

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

      {/* ── Geräteauswahl ────────────────────────────────────────── */}
      <section id="geraet" className="py-14 bg-brand-surface border-y border-brand-border scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-2">
              Schritt 1
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">
              Welches Gerät ist defekt?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {geraete.map((g) => {
              const Icon = g.icon;
              const inhalt = (
                <>
                  <div className="w-14 h-14 rounded-2xl bg-brand-accent/10 flex items-center justify-center text-brand-accent mb-5 group-hover:bg-brand-accent group-hover:text-brand-primary transition-colors">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-headline text-2xl text-brand-primary mb-2">{g.titel}</h3>
                  <p className="font-sans text-brand-gray text-sm leading-relaxed mb-5 flex-1">{g.text}</p>
                  {/* Immer vier kurze Stichworte, damit jede Karte genau eine Reihe hat. */}
                  <div className="grid grid-cols-4 gap-1.5 mb-5">
                    {g.tags.map((t) => (
                      <span key={t} className="px-1 py-1 rounded-md bg-brand-surface text-brand-gray text-[11px] font-sans font-bold text-center truncate group-hover:bg-brand-accent/10 group-hover:text-brand-primary transition-colors">
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-sans font-bold text-brand-accent">
                    {g.fertig ? `${g.name} wählen` : `${g.name}-Reparatur anfragen`}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </>
              );
              const klassen =
                "group flex flex-col p-7 rounded-2xl bg-white border border-brand-border shadow-sm transition-all duration-300 ease-out hover:scale-[1.03] hover:border-brand-accent hover:ring-2 hover:ring-brand-accent hover:shadow-xl hover:shadow-brand-accent/15 focus-visible:scale-[1.03] focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:outline-none motion-reduce:hover:scale-100";
              return g.fertig ? (
                <Link key={g.key} href={g.href} className={klassen}>
                  {inhalt}
                </Link>
              ) : (
                <a key={g.key} href={waHref(g.name)} target="_blank" rel="noopener noreferrer" className={klassen}>
                  {inhalt}
                </a>
              );
            })}
          </div>

          <p className="font-sans text-brand-gray text-sm text-center mt-6">
            Unsicher, was genau defekt ist?{" "}
            <a href="tel:+41764020306" className="text-brand-accent hover:underline font-bold">
              Rufen Sie uns an: 076 402 03 06
            </a>
          </p>
        </div>
      </section>

      {/* ── Häufige Defekte ──────────────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-2">
              Was wir reparieren
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary mb-4">
              Häufige Defekte an MacBook, Laptop &amp; PC
            </h2>
            <p className="font-sans text-brand-gray text-sm leading-relaxed">
              Ob Notebook für die Arbeit, MacBook fürs Studium oder Gaming-PC zu Hause: Die meisten
              Defekte lassen sich günstiger reparieren als ein Neugerät kostet.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {defekte.map((d) => (
              <div key={d.titel} className="p-6 rounded-2xl bg-white border border-brand-border">
                <h3 className="font-headline text-lg text-brand-primary mb-2">{d.titel}</h3>
                <p className="font-sans text-brand-gray text-sm leading-relaxed">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SEO-Text / Vorteile ──────────────────────────────────── */}
      <section className="py-16 bg-brand-surface border-y border-brand-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          <div>
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-2">
              Computer-Reparatur in der Region Thun
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary mb-5">
              Reparieren statt neu kaufen
            </h2>
            <div className="font-sans text-brand-gray text-sm leading-relaxed space-y-4">
              <p>
                Ein defekter Computer legt oft Arbeit, Schule oder Freizeit lahm. Statt das Gerät
                tagelang per Post zu verschicken oder in einer grossen Kette in Bern anzustehen,
                bringen Sie Ihr <strong>MacBook, Ihren Laptop oder PC</strong> einfach zu uns nach
                Heimberg – direkt an der Grenze zu Thun und Steffisburg.
              </p>
              <p>
                Bei der <strong>MacBook Reparatur</strong> kümmern wir uns um MacBook Air und
                MacBook Pro, vom älteren Intel-Modell bis zum aktuellen Apple-Silicon-Gerät. Bei der{" "}
                <strong>Laptop Reparatur</strong> helfen wir bei Notebooks von HP, Lenovo, Dell,
                ASUS, Acer, MSI und Microsoft Surface. Und bei der <strong>PC Reparatur</strong>{" "}
                finden wir den Fehler in Desktop-, Gaming- und All-in-One-Rechnern.
              </p>
              <p>
                Vor jeder Reparatur steht eine <strong>kostenlose Diagnose</strong>. Danach kennen
                Sie den Fixpreis und die Dauer – ohne versteckte Kosten. Auch Firmen und KMU in der
                Region bringen ihre Geschäftsgeräte zu uns.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
            {[
              { icon: Search, t: "Kostenlose Diagnose", d: "Wir finden den Fehler, bevor es etwas kostet." },
              { icon: Shield, t: "6 Monate Garantie", d: "Auf jede Reparatur, schriftlich bestätigt." },
              { icon: Lock, t: "Daten bleiben privat", d: "Wir greifen nicht auf Ihre Dateien zu." },
              { icon: MapPin, t: "Lokal in Heimberg", d: "Persönlich vor Ort statt Versand und Call-Center." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="p-5 rounded-2xl bg-white border border-brand-border">
                <Icon className="w-5 h-5 text-brand-accent mb-3" />
                <h3 className="font-sans font-bold text-brand-primary text-sm mb-1">{t}</h3>
                <p className="font-sans text-brand-gray text-xs leading-relaxed">{d}</p>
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
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">
              So läuft Ihre Computer-Reparatur ab
            </h2>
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
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">
              MacBook, Laptop &amp; PC Reparatur FAQ
            </h2>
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
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────── */}
      <section className="py-14 bg-brand-primary">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-headline text-3xl sm:text-4xl text-white mb-3">
            Computer defekt? Wir schauen ihn kostenlos an.
          </h2>
          <p className="font-sans text-sm mb-8" style={{ color: "#8899AA" }}>
            Kostenlose Diagnose · Fixpreis vorab · 6 Monate Garantie
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href={waHref("Computer")}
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
