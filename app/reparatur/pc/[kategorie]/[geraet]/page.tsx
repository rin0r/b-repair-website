import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ChevronRight, ArrowRight, ArrowLeft, CheckCircle2, Shield, Info,
  Monitor, Zap, MemoryStick, Cpu, HardDrive, ArrowUpCircle, Fan, Plug, Settings, Database,
  AlertTriangle, MessageCircle,
} from "lucide-react";
import {
  pcSeiten, findPcGeraet, pcPreise, pcFelderFuer, pcPreisText,
  type PcFeld, type PcGeraet, type PcKategorie, type PcPreise,
} from "@/lib/pcKategorien";

export const dynamicParams = false;

export function generateStaticParams() {
  return pcSeiten.map(({ kategorie, geraet }) => ({ kategorie: kategorie.slug, geraet: geraet.slug }));
}

type Meta = { label: string; desc: string; Icon: typeof Monitor };

function metaFuer(istMac: boolean): Record<PcFeld, Meta> {
  return {
    display:      { label: "Display-Reparatur",        desc: "Gesprungenes Glas, Streifen, Flecken oder schwarzes Bild – Tausch des Panels", Icon: Monitor },
    netzteil:     { label: "Netzteil",                 desc: "Kein Mucks beim Einschalten, Abschalten unter Last, Pfeifen oder Brandgeruch",   Icon: Zap },
    grafikkarte:  { label: "Grafikkarte",              desc: "Kein Bild, Artefakte, Abstürze in Spielen – Prüfung und Tausch",                Icon: MemoryStick },
    mainboard:    { label: istMac ? "Logic Board" : "Mainboard", desc: "Startet nicht, Anschlüsse tot, Kurzschluss – Reparatur auf Bauteilebene oder Tausch", Icon: Cpu },
    ssd:          { label: "SSD & Speicher",           desc: "Langsamer Start, Festplatte defekt oder voll – SSD-Tausch oder -Upgrade",         Icon: HardDrive },
    aufruesten:   { label: "Aufrüsten",                desc: "Mehr RAM, neue Grafikkarte, Windows 11-fähig – Einbau und Test",                 Icon: ArrowUpCircle },
    reinigung:    { label: "Reinigung & Kühlung",      desc: "Laut und heiss – Staub raus, Wärmeleitpaste, Lüfter oder Kühler tauschen",        Icon: Fan },
    anschluesse:  { label: "Anschlüsse",               desc: "USB, Thunderbolt, HDMI oder Netzwerk funktionieren nicht mehr",                   Icon: Plug },
    software:     { label: istMac ? "macOS & Software" : "Windows & Software", desc: istMac ? "Startet nicht, hängt beim Apfel – macOS-Neuinstallation und Datenübernahme" : "Bluescreen, Viren, Updates hängen – Neuinstallation inkl. Treiber", Icon: Settings },
    datenrettung: { label: "Datenrettung",             desc: "Festplatte defekt oder PC tot – wir sichern Ihre Daten, wo es möglich ist",        Icon: Database },
  };
}

function typischeDefekte(kategorie: PcKategorie, geraet: PcGeraet): string[] {
  switch (kategorie.slug) {
    case "gaming-pc":
      return [
        "Abstürze oder Neustarts im Spiel – oft Netzteil oder Überhitzung",
        "Grafikkarte zeigt Artefakte oder kein Bild",
        "Lüfter laut, Temperaturen hoch – Staub und alte Wärmeleitpaste",
        "PC piept beim Start oder bleibt schwarz",
      ];
    case "all-in-one-pc":
      return [
        "Display gesprungen oder Bild bleibt dunkel",
        "Sehr langsam – meist noch mit alter Festplatte statt SSD",
        "Startet nicht mehr – Netzteil oder Mainboard",
        "Wird heiss und laut – Lüfter im engen Gehäuse verstaubt",
      ];
    case "apple-mac":
      return geraet.slug.startsWith("imac")
        ? [
            "Display gesprungen oder Streifen im Bild",
            "Sehr langsam – ältere iMacs mit Fusion Drive oder Festplatte",
            "Startet nicht mehr oder bleibt beim Apfel hängen",
            "Lüfter dreht hoch, Gerät wird heiss",
          ]
        : [
            "Startet nicht mehr – Netzteil oder Logic Board",
            "Anschlüsse (USB-C, Thunderbolt, HDMI) funktionieren nicht",
            "Lüfter laut, Gerät wird heiss",
            "macOS hängt beim Start oder Updates schlagen fehl",
          ];
    default:
      return [
        "PC startet nicht mehr – häufig das Netzteil",
        "Sehr langsam – SSD statt Festplatte und mehr RAM helfen",
        "Bluescreens, Abstürze oder Windows startet nicht",
        "Laut und heiss – verstaubte Lüfter",
      ];
  }
}

const wa = (text: string) => `https://wa.me/41764020306?text=${encodeURIComponent(text)}`;

const whatsappSvg = (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white flex-shrink-0">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

type Params = { kategorie: string; geraet: string };

function laden(p: Params) {
  const treffer = findPcGeraet(p.kategorie, p.geraet);
  const preise = treffer ? pcPreise(p.kategorie, p.geraet) : undefined;
  if (!treffer || !preise) return null;
  const istMac = treffer.kategorie.slug === "apple-mac";
  return { ...treffer, preise, istMac, felder: pcFelderFuer(p.kategorie, p.geraet), meta: metaFuer(istMac) };
}

function faqFuer(geraet: PcGeraet, p: PcPreise, istMac: boolean, mitDisplay: boolean) {
  const n = geraet.name;
  const netz = pcPreisText(p.netzteil);
  const ssd = pcPreisText(p.ssd);
  return [
    {
      q: `Mein ${n} startet nicht mehr – was kostet die Reparatur?`,
      a: netz
        ? `Häufig ist das Netzteil schuld. Ein Netzteil-Tausch beim ${n} kostet ${netz.replace(" ", " ")}. Liegt es an einem anderen Teil, nennen wir Ihnen den Fixpreis, bevor wir reparieren.`
        : `Häufig ist das Netzteil schuld, manchmal auch Mainboard oder Speicher. Wir suchen den Fehler und nennen Ihnen den Fixpreis, bevor wir reparieren. Schreiben Sie uns vorab kurz, was passiert.`,
    },
    {
      q: `Lohnt sich eine SSD für meinen ${n}?`,
      a: ssd
        ? `Ja, wenn er langsam startet. Der SSD-Tausch bzw. das Upgrade kostet ${ssd.replace(" ", " ")}. Danach startet das System in Sekunden statt Minuten.`
        : `Ja, besonders wenn noch eine klassische Festplatte verbaut ist. Mit SSD startet ${istMac ? "macOS" : "Windows"} in Sekunden statt Minuten. Den Preis nennen wir Ihnen auf Anfrage.`,
    },
    {
      q: "Was muss ich mitbringen?",
      a: mitDisplay
        ? "Das Gerät mit Netzkabel. Tastatur und Maus brauchen wir in der Regel nicht."
        : "Den Rechner mit Netzkabel. Bildschirm, Tastatur und Maus brauchen wir in der Regel nicht – ausser das Problem betrifft genau diese.",
    },
    {
      q: "Bleiben meine Daten erhalten?",
      a: `Bei Hardware-Reparaturen wie Netzteil, Lüfter oder ${istMac ? "Anschlüssen" : "Grafikkarte"} bleibt die SSD unberührt, und wir greifen nicht auf Ihre Dateien zu. Vor einer Neuinstallation sichern wir auf Wunsch Ihre Daten.`,
    },
    {
      q: "Muss ich einen Termin vereinbaren?",
      a: "Nein, kommen Sie einfach vorbei: Montag bis Freitag 09:30–18:00, Samstag 10:00–17:00, Stationsweg 3 in Heimberg.",
    },
  ];
}

export async function generateMetadata({ params }: { params: Params }) {
  const data = laden(params);
  if (!data) return {};
  const { geraet, preise } = data;
  const d = pcPreisText(preise.display);
  const title = `${geraet.name} Reparatur Heimberg & Thun${d ? ` – Display ${d}` : ""} | B-repair&service`;
  const description = `${geraet.name} reparieren lassen in Heimberg bei Thun: Netzteil, ${data.istMac ? "Logic Board" : "Mainboard"}, SSD, Reinigung und Software. Fixpreis vorab, 6 Monate Garantie.`;
  return {
    title,
    description,
    keywords: `${geraet.name} Reparatur, ${geraet.name} startet nicht, PC Reparatur Thun, Computer Reparatur Heimberg`,
    openGraph: { title, description, type: "website", locale: "de_CH" },
  };
}

export default function PcGeraetSeite({ params }: { params: Params }) {
  const data = laden(params);
  if (!data) notFound();
  const { kategorie, geraet, preise, istMac, felder, meta } = data;

  const defekte = typischeDefekte(kategorie, geraet);
  const faq = faqFuer(geraet, preise, istMac, felder.includes("display"));
  const mitPreis = felder.filter((f) => preise[f] !== null);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: `${geraet.name} Reparatur`,
    provider: {
      "@type": "LocalBusiness",
      name: "B-repair&service",
      telephone: "+41764020306",
      email: "info@b-repair.ch",
      address: { "@type": "PostalAddress", streetAddress: "Stationsweg 3", postalCode: "3627", addressLocality: "Heimberg", addressCountry: "CH" },
    },
    areaServed: ["Heimberg", "Thun", "Steffisburg", "Kanton Bern"],
    offers: mitPreis.map((f) => {
      const p = preise[f]!;
      return typeof p === "number"
        ? { "@type": "Offer", name: `${geraet.name} ${meta[f].label}`, price: String(p), priceCurrency: "CHF" }
        : { "@type": "Offer", name: `${geraet.name} ${meta[f].label}`, priceSpecification: { "@type": "PriceSpecification", minPrice: p.ab, priceCurrency: "CHF" } };
    }),
  };

  const karte =
    "group flex flex-col gap-3 p-6 rounded-2xl bg-white border border-brand-border transition-all duration-200 hover:border-brand-accent hover:ring-1 hover:ring-brand-accent hover:shadow-md hover:-translate-y-0.5 motion-reduce:hover:translate-y-0";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="pt-28 pb-14 bg-grid relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-accent/6 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-brand-gray font-sans mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-accent transition-colors">Start</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/reparatur/macbook-laptop-pc" className="hover:text-brand-accent transition-colors">MacBook, Laptop &amp; PC</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/reparatur/pc" className="hover:text-brand-accent transition-colors">PC</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href={`/reparatur/pc#${kategorie.slug}`} className="hover:text-brand-accent transition-colors">{kategorie.name}</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-brand-primary font-bold">{geraet.name}</span>
          </nav>

          <div className="max-w-3xl">
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-3">
              {kategorie.name} Reparatur · Heimberg &amp; Thun
            </span>
            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl text-brand-primary mb-4 leading-none">
              {geraet.name} <span className="text-brand-accent">Reparatur</span>
            </h1>

            <div className="flex flex-wrap gap-2 mb-5">
              {[kategorie.name, geraet.info].map((t) => (
                <span key={t} className="inline-flex items-center px-3 py-1 rounded-lg bg-brand-surface border border-brand-border text-brand-gray text-xs font-sans font-bold">
                  {t}
                </span>
              ))}
            </div>

            <p className="font-sans text-brand-gray text-base leading-relaxed mb-7">
              Startet nicht, stürzt ab, ist laut oder zu langsam? Wir reparieren und warten Ihren {geraet.name} in
              unserer Werkstatt in Heimberg bei Thun – mit persönlicher Beratung, Fixpreis vor der Reparatur und
              6 Monaten Garantie. Unten sehen Sie die Preise für die häufigsten Reparaturen.
            </p>

            <div className="flex flex-wrap gap-3 mb-7">
              <a href="#preise" className="cta-btn gap-2 px-6 rounded-xl bg-brand-accent text-brand-primary font-sans font-bold text-sm hover:bg-brand-accent-dark transition-all glow-sm">
                Preise ansehen <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={wa(`Hallo, ich brauche eine Reparatur für meinen ${geraet.name}. Modell und Problem: `)}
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
        </div>
      </section>

      {/* ── Preise ───────────────────────────────────────────────── */}
      <section id="preise" className="py-14 bg-brand-surface border-y border-brand-border scroll-mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-2">Preise inkl. MwSt.</span>
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">{geraet.name} – Preise</h2>
            <p className="font-sans text-brand-gray text-sm mt-2">Inklusive Ersatzteil, Einbau, Funktionstest und 6 Monaten Garantie.</p>
          </div>

          {mitPreis.length === 0 && (
            <div className="flex items-start gap-3 p-4 mb-8 rounded-xl bg-white border border-brand-border max-w-2xl mx-auto">
              <Info className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
              <p className="font-sans text-xs text-brand-gray leading-relaxed">
                Bei PCs hängt der Preis stark von den verbauten Teilen ab. Schreiben Sie uns Modell und Problem per
                WhatsApp – Sie erhalten schnell einen Richtpreis und vor der Reparatur einen Fixpreis.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {felder.map((f) => {
              const { label, desc, Icon } = meta[f];
              const preis = pcPreisText(preise[f]);
              return (
                <a
                  key={f}
                  href={wa(
                    preis
                      ? `Hallo, ich brauche: ${label} für meinen ${geraet.name}. Modell: `
                      : `Hallo, was kostet ${label} für meinen ${geraet.name}? Modell: `,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={karte}
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-accent/10 flex items-center justify-center text-brand-accent flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-sans font-bold text-brand-primary text-sm mb-1">{label}</h3>
                    <p className="font-sans text-brand-gray text-xs leading-relaxed">{desc}</p>
                  </div>
                  <div className="flex items-end justify-between gap-2 pt-2 border-t border-brand-border">
                    {preis ? (
                      <span className="font-sans font-bold text-xl text-brand-accent">{preis}</span>
                    ) : (
                      <span className="font-sans font-bold text-base text-brand-primary">Auf Anfrage</span>
                    )}
                    <span className="font-sans text-xs font-bold text-brand-gray group-hover:text-brand-accent transition-colors inline-flex items-center gap-1">
                      {preis ? (
                        <>Anfragen <ArrowRight className="w-3 h-3" /></>
                      ) : (
                        <><MessageCircle className="w-3 h-3" /> Per WhatsApp</>
                      )}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>

          <p className="mt-5 text-center font-sans text-[11px] text-brand-gray/70">
            Alle Preise inkl. MwSt. · „ab“ = Preis je nach genauem Modell · Der Fixpreis wird vor der Reparatur bestätigt ·
            Anderer Defekt?{" "}
            <a href="tel:+41764020306" className="text-brand-accent hover:underline font-bold">076 402 03 06</a>
          </p>
        </div>
      </section>

      {/* ── Text & typische Defekte ──────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary mb-5">
                {geraet.name} reparieren lassen in Heimberg
              </h2>
              <p className="font-sans text-brand-gray text-base leading-relaxed mb-4">
                Beim {geraet.name} suchen wir zuerst gezielt die Ursache – Netzteil, Speicher, {istMac ? "Logic Board" : "Mainboard"}{" "}
                oder Software – statt auf Verdacht Teile zu tauschen. Nach der Reparatur testen wir das System unter
                Last, damit der Fehler nicht nach ein paar Tagen wiederkommt.
              </p>
              <p className="font-sans text-brand-gray text-base leading-relaxed mb-4">
                Bringen Sie den Rechner einfach an den Stationsweg 3 in Heimberg – nur wenige Minuten von Thun und
                Steffisburg. Nach der Prüfung kennen Sie Fixpreis und Dauer, erst nach Ihrer Freigabe legen wir los.
                Auch Arbeitsplatz-PCs von Firmen und KMU nehmen wir gern an.
              </p>
              <Link href={`/reparatur/pc#${kategorie.slug}`} className="inline-flex items-center gap-2 mt-5 font-sans text-sm font-bold text-brand-accent hover:underline">
                <ArrowLeft className="w-4 h-4" />
                Alle Geräte: {kategorie.name}
              </Link>
            </div>

            <aside className="lg:col-span-1">
              <div className="p-6 rounded-2xl bg-brand-surface border border-brand-border">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-4 h-4 text-brand-orange flex-shrink-0" />
                  <h3 className="font-sans font-bold text-brand-primary text-sm">Typische Defekte</h3>
                </div>
                <ul className="space-y-3">
                  {defekte.map((d) => (
                    <li key={d} className="flex gap-2.5 font-sans text-brand-gray text-sm leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-accent flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section className="py-16 bg-brand-surface border-y border-brand-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-2">Häufige Fragen</span>
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">{geraet.name} Reparatur FAQ</h2>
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
              <div key={text} className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-brand-border text-sm font-sans text-brand-gray">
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
          <h2 className="font-headline text-3xl sm:text-4xl text-white mb-3">{geraet.name} defekt? Wir helfen.</h2>
          <p className="font-sans text-sm mb-8" style={{ color: "#8899AA" }}>
            Stationsweg 3, 3627 Heimberg · Fixpreis vorab · 6 Monate Garantie
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href={wa(`Hallo, ich brauche eine Reparatur für meinen ${geraet.name}. Modell und Problem: `)}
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
