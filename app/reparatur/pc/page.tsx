import type { Metadata } from "next";
import Link from "next/link";
import {
  ChevronRight, ArrowRight, CheckCircle2, Shield, Info,
  Search, Zap, Cpu, HardDrive, Fan, Settings, ArrowUpCircle, Database,
} from "lucide-react";
import { pcKategorien, PC_PREISSEITEN, hatPcPreisseite, pcPreise, pcPreisText } from "@/lib/pcKategorien";

export const metadata: Metadata = {
  title: "PC Reparatur Heimberg & Thun – Desktop, Gaming-PC & iMac | B-repair&service",
  description:
    "PC Reparatur in Heimberg bei Thun: Desktop-PC, Gaming-PC, All-in-One und iMac. Fehlersuche, Netzteil, Grafikkarte, SSD, Aufrüsten, Reinigung und Windows. Fixpreis vorab, 6 Monate Garantie.",
  keywords:
    "PC Reparatur Thun, PC Reparatur Heimberg, Computer Reparatur Thun, Gaming PC Reparatur, PC startet nicht, Netzteil tauschen, PC aufrüsten Thun, iMac Reparatur Thun, Computer Reparatur Steffisburg",
  openGraph: {
    title: "PC Reparatur in Heimberg bei Thun",
    description: "Desktop, Gaming-PC, All-in-One und iMac: Gerät wählen, Reparatur anfragen. Fixpreis vorab und 6 Monate Garantie.",
    locale: "de_CH",
    type: "website",
  },
};

const waHref = (geraet: string) =>
  `https://wa.me/41764020306?text=${encodeURIComponent(
    geraet.startsWith("Anderer") || geraet === "PC"
      ? "Hallo, ich brauche eine Reparatur für meinen PC. Gerät und Problem: "
      : `Hallo, ich brauche eine Reparatur für meinen ${geraet}. Modell und Problem: `,
  )}`;

const leistungen = [
  { Icon: Search, t: "Fehlersuche", d: "PC startet nicht, piept, stürzt ab oder bleibt schwarz – wir finden die Ursache." },
  { Icon: Zap, t: "Netzteil", d: "Kein Mucks beim Einschalten oder Abstürze unter Last – Netzteil prüfen und tauschen." },
  { Icon: Cpu, t: "Grafikkarte & Mainboard", d: "Bildfehler, kein Bild, defekte Anschlüsse – Diagnose und Tausch der Komponente." },
  { Icon: HardDrive, t: "SSD & Arbeitsspeicher", d: "Langsamer Start? SSD statt Festplatte und mehr RAM machen alte PCs schnell." },
  { Icon: Fan, t: "Reinigung & Kühlung", d: "Laut und heiss – Staub raus, neue Wärmeleitpaste, Lüfter oder Kühler tauschen." },
  { Icon: ArrowUpCircle, t: "Aufrüsten", d: "Neue Grafikkarte, mehr Speicher, Windows 11-fähig machen – wir bauen ein und testen." },
  { Icon: Settings, t: "Windows & Software", d: "Bluescreen, Viren, Updates hängen – Neuinstallation inkl. Treiber." },
  { Icon: Database, t: "Datenrettung", d: "Festplatte defekt oder PC tot? Wir sichern Ihre Daten, wo es möglich ist." },
];

const steps = [
  { num: "01", title: "Vorbeibringen", desc: "Bringen Sie den PC nach Heimberg – Bildschirm, Maus und Tastatur brauchen wir meist nicht." },
  { num: "02", title: "Prüfung & Fixpreis", desc: "Wir suchen den Fehler und nennen Ihnen Fixpreis und Dauer, bevor wir starten." },
  { num: "03", title: "Reparatur", desc: "Nach Ihrer Freigabe reparieren wir. Fehlt ein Teil, bestellen wir es und sagen Ihnen, wann es da ist." },
  { num: "04", title: "Abholen", desc: "Sie holen Ihren PC getestet ab – mit 6 Monaten Garantie auf die Reparatur." },
];

const faq = [
  {
    q: "Welche PCs reparieren Sie?",
    a: "Desktop- und Büro-PCs von HP, Lenovo, Dell, Acer, Medion und Fujitsu, selbst gebaute und fertige Gaming-PCs, All-in-One-PCs sowie iMac, Mac mini, Mac Studio und Mac Pro. Auch Firmen und KMU bringen ihre Arbeitsplatz-PCs zu uns.",
  },
  {
    q: "Mein PC startet nicht mehr – was soll ich mitbringen?",
    a: "Den PC selbst und das Netzkabel genügen in den meisten Fällen. Bei einem All-in-One oder iMac bringen Sie das ganze Gerät. Beschreiben Sie uns, was passiert: Lüfter drehen, Lämpchen leuchten, Piepen oder gar nichts – das hilft bei der Fehlersuche.",
  },
  {
    q: "Was kostet eine PC-Reparatur?",
    a: "Das hängt vom Defekt ab: Ein neues Netzteil oder eine SSD kostet deutlich weniger als eine neue Grafikkarte oder ein Mainboard. Schreiben Sie uns Gerät und Problem, dann nennen wir Ihnen einen Richtpreis. Den verbindlichen Fixpreis erhalten Sie vor der Reparatur.",
  },
  {
    q: "Lohnt sich Aufrüsten statt neu kaufen?",
    a: "Oft ja. Eine SSD und mehr Arbeitsspeicher machen viele ältere PCs spürbar schneller, eine neue Grafikkarte bringt Gaming-PCs wieder mit. Wir sagen Ihnen ehrlich, wann sich ein Neukauf mehr lohnt.",
  },
  {
    q: "Bleiben meine Daten erhalten?",
    a: "Bei Hardware-Reparaturen wie Netzteil, Grafikkarte oder Lüfter bleibt die Festplatte unberührt, und wir greifen nicht auf Ihre Dateien zu. Vor einer Windows-Neuinstallation sichern wir auf Wunsch Ihre Daten.",
  },
];

const whatsappSvg = (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white flex-shrink-0">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function PcPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "PC Reparatur",
    name: "PC Reparatur in Heimberg",
    provider: {
      "@type": "LocalBusiness",
      name: "B-repair&service",
      telephone: "+41764020306",
      email: "info@b-repair.ch",
      address: { "@type": "PostalAddress", streetAddress: "Stationsweg 3", postalCode: "3627", addressLocality: "Heimberg", addressCountry: "CH" },
    },
    areaServed: ["Heimberg", "Thun", "Steffisburg", "Kanton Bern"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "PC-Reparaturen",
      itemListElement: leistungen.map((l) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: l.t, description: l.d } })),
    },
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
            <Link href="/reparatur/macbook-laptop-pc" className="hover:text-brand-accent transition-colors">MacBook, Laptop &amp; PC</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-brand-primary font-bold">PC</span>
          </nav>

          <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-3">
            Computer-Reparatur · Heimberg &amp; Thun
          </span>
          <h1 className="font-headline text-5xl sm:text-6xl lg:text-7xl text-brand-primary mb-5 leading-none">
            PC <span className="text-brand-accent">Reparatur</span>
          </h1>
          <p className="font-sans text-brand-gray text-base leading-relaxed max-w-2xl mb-8">
            Ihr PC startet nicht mehr, stürzt ab, ist laut oder einfach zu langsam? Wir reparieren und rüsten
            Desktop-PCs, Gaming-PCs, All-in-One-Geräte und iMacs in unserer Werkstatt in Heimberg bei Thun auf –
            mit Fixpreis vor der Reparatur und 6 Monaten Garantie.
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <a href="#geraete" className="cta-btn gap-2 px-6 rounded-xl bg-brand-accent text-brand-primary font-sans font-bold text-sm hover:bg-brand-accent-dark transition-all glow-sm">
              Gerät wählen <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={waHref("PC")}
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
            {["Persönlich vor Ort", "Fixpreis vorab", "6 Monate Garantie", "Kein Termin nötig"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-brand-border bg-white text-brand-gray text-xs font-sans font-bold">
                <CheckCircle2 className="w-3 h-3 text-brand-accent flex-shrink-0" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Geräte ───────────────────────────────────────────────── */}
      <section id="geraete" className="py-14 bg-brand-surface border-y border-brand-border scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-2">
              Desktop · Gaming · All-in-One · Mac
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">Welchen PC haben Sie?</h2>
            <p className="font-sans text-brand-gray text-sm mt-2">
              Gerät wählen – Sie sehen die Reparaturpreise. Laptop?{" "}
              <Link href="/reparatur/laptop" className="text-brand-accent hover:underline font-bold">Zur Laptop-Reparatur.</Link>
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {pcKategorien.map((k) => (
              <a
                key={k.slug}
                href={`#${k.slug}`}
                className="px-4 py-2 rounded-full bg-white border border-brand-border font-sans text-xs font-bold text-brand-gray hover:border-brand-accent hover:text-brand-accent transition-colors"
              >
                {k.name}
              </a>
            ))}
          </div>

          <div className="flex items-start gap-3 p-4 mb-10 rounded-xl bg-white border border-brand-border max-w-2xl mx-auto">
            <Info className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
            <p className="font-sans text-xs text-brand-gray leading-relaxed">
              <strong className="text-brand-primary">Selbst gebaut oder Marke unbekannt?</strong> Kein Problem –
              beschreiben Sie uns einfach, was passiert, oder schicken Sie ein Foto per WhatsApp.
            </p>
          </div>

          <div className="space-y-10">
            {pcKategorien.map((k) => (
              <div key={k.slug} id={k.slug} className="scroll-mt-24">
                <div className="flex items-baseline gap-3 mb-1">
                  <h3 className="font-headline text-2xl text-brand-primary">{k.name} Reparatur</h3>
                  <span className="h-px flex-1 bg-brand-border" />
                </div>
                <p className="font-sans text-sm text-brand-gray mb-4">{k.text}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {k.geraete.map((g) => {
                    const seite = PC_PREISSEITEN && hatPcPreisseite(g);
                    const p = seite ? pcPreise(k.slug, g.slug) : undefined;
                    const hinweis = p?.display
                      ? { label: "Display", text: pcPreisText(p.display) }
                      : p?.netzteil
                        ? { label: "Netzteil", text: pcPreisText(p.netzteil) }
                        : null;
                    const inhalt = (
                      <>
                        <span className="min-w-0">
                          <span className="block font-sans font-bold text-brand-primary text-sm">{g.name}</span>
                          <span className="block font-sans text-xs text-brand-gray mt-0.5">
                            {g.info} ·{" "}
                            {!seite ? (
                              "Preis anfragen"
                            ) : hinweis ? (
                              <>{hinweis.label} <span className="text-brand-accent font-bold">{hinweis.text}</span></>
                            ) : (
                              "Preise ansehen"
                            )}
                          </span>
                        </span>
                        <ChevronRight className="w-4 h-4 text-brand-gray group-hover:text-brand-accent group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                      </>
                    );
                    return seite ? (
                      <Link key={g.slug} href={`/reparatur/pc/${k.slug}/${g.slug}`} className={kartenKlasse}>
                        {inhalt}
                      </Link>
                    ) : (
                      <a key={g.slug} href={waHref(g.name)} target="_blank" rel="noopener noreferrer" className={kartenKlasse}>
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

      {/* ── Leistungen ───────────────────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-2">Was wir machen</span>
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary mb-4">Was wir am PC reparieren</h2>
            <p className="font-sans text-brand-gray text-sm leading-relaxed">
              Vom Netzteil bis zur Grafikkarte: Wir tauschen defekte Teile, rüsten auf und bringen Windows wieder
              in Ordnung – für Zuhause, Gaming und Büro.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {leistungen.map(({ Icon, t, d }) => (
              <div key={t} className="p-6 rounded-2xl bg-white border border-brand-border">
                <div className="w-11 h-11 rounded-xl bg-brand-accent/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-brand-accent" />
                </div>
                <h3 className="font-sans font-bold text-brand-primary text-sm mb-1">{t}</h3>
                <p className="font-sans text-brand-gray text-xs leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Ablauf ───────────────────────────────────────────────── */}
      <section className="py-16 lg:py-24 bg-brand-surface border-y border-brand-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-2">Einfach &amp; transparent</span>
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">So läuft Ihre PC-Reparatur ab</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div key={step.num}>
                <div className="font-headline text-7xl font-bold leading-none mb-3 select-none text-brand-accent/15">{step.num}</div>
                <h3 className="font-headline text-xl text-brand-primary mb-2">{step.title}</h3>
                <p className="font-sans text-brand-gray text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section className="py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-2">Häufige Fragen</span>
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">PC Reparatur FAQ</h2>
          </div>
          <div className="divide-y divide-brand-border border border-brand-border rounded-2xl overflow-hidden">
            {faq.map((item) => (
              <details key={item.q} className="group bg-white">
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer hover:bg-brand-surface transition-colors list-none">
                  <span className="font-sans font-bold text-brand-primary text-sm leading-snug">{item.q}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                    className="w-4 h-4 text-brand-gray flex-shrink-0 transition-transform group-open:rotate-180">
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
              <div key={text} className="flex items-center gap-2 px-4 py-3 rounded-xl bg-brand-surface border border-brand-border text-sm font-sans text-brand-gray">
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
          <h2 className="font-headline text-3xl sm:text-4xl text-white mb-3">PC defekt? Wir helfen.</h2>
          <p className="font-sans text-sm mb-8" style={{ color: "#8899AA" }}>
            Persönlich vor Ort · Fixpreis vorab · 6 Monate Garantie
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href={waHref("PC")}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn gap-2 px-6 rounded-xl text-white font-sans font-bold text-sm hover:opacity-90 transition-opacity"
              style={{ background: "#25D366" }}
            >
              {whatsappSvg}
              WhatsApp schreiben
            </a>
            <Link href="/kontakt" className="cta-btn gap-2 px-6 rounded-xl bg-brand-accent text-brand-primary font-sans font-bold text-sm hover:bg-brand-accent-dark transition-all">
              Anfrage senden <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
