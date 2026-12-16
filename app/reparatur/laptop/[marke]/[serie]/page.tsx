import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ChevronRight, ArrowRight, ArrowLeft, CheckCircle2, Shield, Info,
  Monitor, BatteryFull, Keyboard, Plug, Laptop, Fan, HardDrive, Settings,
  AlertTriangle, MessageCircle,
} from "lucide-react";
import {
  laptopSeiten, findLaptopSerie, laptopPreise, laptopFelder, laptopPreisText,
  type LaptopFeld, type LaptopMarke, type LaptopSerie, type LaptopPreise,
} from "@/lib/laptopMarken";

export const dynamicParams = false;

export function generateStaticParams() {
  return laptopSeiten.map(({ marke, serie }) => ({ marke: marke.slug, serie: serie.slug }));
}

/* ─── Reparaturpositionen ──────────────────────────────────────── */
const meta: Record<LaptopFeld, { label: string; desc: string; Icon: typeof Monitor }> = {
  display:    { label: "Display-Reparatur",       desc: "Gesprungener Bildschirm, Streifen, Flecken, Touch reagiert nicht oder bleibt schwarz", Icon: Monitor },
  akku:       { label: "Akku-Austausch",          desc: "Hält nur noch kurz, lädt nicht mehr voll, schaltet sich ab oder ist aufgebläht",     Icon: BatteryFull },
  tastatur:   { label: "Tastatur",                desc: "Fehlende oder klemmende Tasten, Flüssigkeit, Beleuchtung defekt",                        Icon: Keyboard },
  ladebuchse: { label: "Ladebuchse",              desc: "Lädt nicht oder nur mit Wackeln am Stecker, Buchse locker oder abgebrochen",            Icon: Plug },
  scharnier:  { label: "Scharnier & Gehäuse",     desc: "Scharnier gebrochen, Deckel wackelt, Gehäuse gerissen oder aufgedrückt",                Icon: Laptop },
  reinigung:  { label: "Reinigung & Lüfter",      desc: "Wird heiss, Lüfter laut, Leistung bricht ein – Innenreinigung und Wärmeleitpaste",     Icon: Fan },
  ssd:        { label: "SSD & Arbeitsspeicher",   desc: "Langsam, startet ewig: SSD statt Festplatte, mehr RAM oder SSD-Tausch",                 Icon: HardDrive },
  software:   { label: "Windows & Software",      desc: "Startet nicht, Bluescreen, Viren – Windows-Neuinstallation und Datensicherung",         Icon: Settings },
};

function typischeDefekte(serie: LaptopSerie, marke: LaptopMarke): string[] {
  const info = serie.info.toLowerCase();
  if (marke.slug === "microsoft-surface") {
    return [
      "Display gesprungen – beim Surface ist das Glas fest verklebt, der Tausch braucht Spezialwerkzeug",
      "Akku hält nur noch kurz oder bläht sich auf",
      "Lädt nicht mehr über den Surface-Connect-Anschluss",
      "Windows startet nicht mehr oder hängt beim Logo",
    ];
  }
  if (info.includes("gaming")) {
    return [
      "Überhitzung und laute Lüfter – Staub und eingetrocknete Wärmeleitpaste",
      "Ladebuchse ausgeleiert durch das schwere Netzteilkabel",
      "Display-Defekt am schnellen Gaming-Panel",
      "Abgenutzte oder klemmende Tasten (WASD)",
    ];
  }
  if (info.includes("business") || info.includes("büro") || info.includes("kmu")) {
    return [
      "Abgenutzte Tastatur nach Jahren im Büroeinsatz",
      "Akku hält keinen Arbeitstag mehr durch",
      "Scharnier ausgeschlagen vom vielen Auf- und Zuklappen",
      "Langsam geworden – SSD und mehr RAM helfen oft",
    ];
  }
  if (info.includes("convertible") || info.includes("2-in-1")) {
    return [
      "Scharnier ausgeleiert oder gebrochen vom Umklappen",
      "Touch-Display gesprungen oder reagiert nicht",
      "Akku lässt nach",
      "Ladebuchse locker",
    ];
  }
  return [
    "Display gesprungen nach Sturz oder Druck auf den Deckel",
    "Akku hält nur noch kurz",
    "Langsam und laut – Reinigung, SSD oder mehr RAM helfen",
    "Ladebuchse locker oder Laptop lädt nicht mehr",
  ];
}

const wa = (text: string) => `https://wa.me/41764020306?text=${encodeURIComponent(text)}`;

const whatsappSvg = (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white flex-shrink-0">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

type Params = { marke: string; serie: string };

function laden(p: Params) {
  const treffer = findLaptopSerie(p.marke, p.serie);
  const preise = treffer ? laptopPreise(p.marke, p.serie) : undefined;
  if (!treffer || !preise) return null;
  return { ...treffer, preise };
}

function faqFuer(serie: LaptopSerie, p: LaptopPreise) {
  const d = laptopPreisText(p.display);
  const a = laptopPreisText(p.akku);
  const n = serie.name;
  return [
    {
      q: `Was kostet die Display-Reparatur beim ${n}?`,
      a: d
        ? `Beim ${n} beginnt die Display-Reparatur ${d.replace(" ", " ")} inklusive Einbau und 6 Monaten Garantie. Der genaue Preis hängt vom Modell und Panel ab (Grösse, Touch, Auflösung) – schicken Sie uns die Modellnummer, dann nennen wir Ihnen den Fixpreis.`
        : `Den Display-Preis für Ihr ${n} nennen wir Ihnen auf Anfrage – schicken Sie uns die Modellnummer per WhatsApp. Vor der Reparatur erhalten Sie einen Fixpreis.`,
    },
    {
      q: `Was kostet ein neuer Akku für das ${n}?`,
      a: a
        ? `Ein Akku-Austausch beim ${n} kostet ${a.replace(" ", " ")}, je nach Modell. Lohnend ist er, wenn der Laptop nur noch kurz durchhält oder sich bei Restladung abschaltet.`
        : `Den Akku-Preis für Ihr ${n} nennen wir Ihnen auf Anfrage per WhatsApp oder Telefon.`,
    },
    {
      q: `Wo finde ich die genaue Modellnummer meines ${n}?`,
      a: "Auf dem Aufkleber an der Unterseite des Laptops oder unter Windows in Einstellungen → System → Info. Ein Foto des Aufklebers per WhatsApp genügt – dann prüfen wir, ob das Ersatzteil an Lager ist.",
    },
    {
      q: "Bleiben meine Daten erhalten?",
      a: "Bei Display-, Akku-, Tastatur- oder Ladebuchsen-Reparaturen bleibt die SSD unberührt, und wir greifen nicht auf Ihre Dateien zu. Ein aktuelles Backup empfehlen wir trotzdem.",
    },
    {
      q: "Muss ich einen Termin vereinbaren?",
      a: "Nein, kommen Sie einfach vorbei: Montag bis Freitag 09:30–18:00, Samstag 10:00–17:00, Stationsweg 3 in Heimberg. Schreiben Sie uns vorab Modell und Defekt, legen wir das Teil bereit.",
    },
  ];
}

export async function generateMetadata({ params }: { params: Params }) {
  const data = laden(params);
  if (!data) return {};
  const { serie, preise } = data;
  const d = laptopPreisText(preise.display);
  const title = `${serie.name} Reparatur Heimberg & Thun${d ? ` – Display ${d}` : ""} | B-repair&service`;
  const description = `${serie.name} reparieren lassen in Heimberg bei Thun: Display, Akku, Tastatur, Ladebuchse, Lüfter und SSD. Fixpreis vorab, 6 Monate Garantie.`;
  return {
    title,
    description,
    keywords: `${serie.name} Reparatur, ${serie.name} Display, ${serie.name} Akku tauschen, Laptop Reparatur Thun, Laptop Reparatur Heimberg`,
    openGraph: { title, description, type: "website", locale: "de_CH" },
  };
}

export default function LaptopSerieSeite({ params }: { params: Params }) {
  const data = laden(params);
  if (!data) notFound();
  const { marke, serie, preise } = data;

  const defekte = typischeDefekte(serie, marke);
  const faq = faqFuer(serie, preise);
  const mitPreis = laptopFelder.filter((f) => preise[f] !== null);
  const markenName = marke.slug === "weitere-marken" ? "Weitere Marken" : marke.name;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: `${serie.name} Reparatur`,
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
        ? { "@type": "Offer", name: `${serie.name} ${meta[f].label}`, price: String(p), priceCurrency: "CHF" }
        : { "@type": "Offer", name: `${serie.name} ${meta[f].label}`, priceSpecification: { "@type": "PriceSpecification", minPrice: p.ab, priceCurrency: "CHF" } };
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
            <Link href="/reparatur/laptop" className="hover:text-brand-accent transition-colors">Laptop</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href={`/reparatur/laptop#${marke.slug}`} className="hover:text-brand-accent transition-colors">{markenName}</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-brand-primary font-bold">{serie.name}</span>
          </nav>

          <div className="max-w-3xl">
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-3">
              Laptop-Reparatur · Heimberg &amp; Thun
            </span>
            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl text-brand-primary mb-4 leading-none">
              {serie.name} <span className="text-brand-accent">Reparatur</span>
            </h1>

            <div className="flex flex-wrap gap-2 mb-5">
              {[markenName, serie.info, "Alle Modelle der Serie"].map((t) => (
                <span key={t} className="inline-flex items-center px-3 py-1 rounded-lg bg-brand-surface border border-brand-border text-brand-gray text-xs font-sans font-bold">
                  {t}
                </span>
              ))}
            </div>

            <p className="font-sans text-brand-gray text-base leading-relaxed mb-7">
              Bildschirm gesprungen, Akku schwach oder Ladebuchse locker? Wir reparieren Ihr {serie.name} in
              unserer Werkstatt in Heimberg bei Thun – mit persönlicher Beratung, Fixpreis vor der Reparatur und
              6 Monaten Garantie. Unten sehen Sie die Preise für die häufigsten Reparaturen.
            </p>

            <div className="flex flex-wrap gap-3 mb-7">
              <a href="#preise" className="cta-btn gap-2 px-6 rounded-xl bg-brand-accent text-brand-primary font-sans font-bold text-sm hover:bg-brand-accent-dark transition-all glow-sm">
                Preise ansehen <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={wa(`Hallo, ich brauche eine Reparatur für meinen ${serie.name}. Modell: `)}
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
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">{serie.name} – Preise</h2>
            <p className="font-sans text-brand-gray text-sm mt-2">
              Inklusive Ersatzteil, Einbau, Funktionstest und 6 Monaten Garantie.
            </p>
          </div>

          <div className="flex items-start gap-3 p-4 mb-8 rounded-xl bg-white border border-brand-border max-w-2xl mx-auto">
            <Info className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
            <p className="font-sans text-xs text-brand-gray leading-relaxed">
              Eine Serie umfasst viele Modelle mit unterschiedlichen Teilen. Die Preise sind deshalb Startpreise –
              mit der Modellnummer vom Aufkleber auf der Unterseite nennen wir Ihnen den genauen Fixpreis.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {laptopFelder.map((f) => {
              const { label, desc, Icon } = meta[f];
              const preis = laptopPreisText(preise[f]);
              return (
                <a
                  key={f}
                  href={wa(
                    preis
                      ? `Hallo, ich brauche eine ${label} für meinen ${serie.name}. Modell: `
                      : `Hallo, was kostet die ${label} für meinen ${serie.name}? Modell: `,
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
                {serie.name} reparieren lassen in Heimberg
              </h2>
              <p className="font-sans text-brand-gray text-base leading-relaxed mb-4">
                Die {serie.name}-Reihe ({serie.info}) umfasst viele Generationen und Grössen. Darum klären wir
                anhand der Modellnummer zuerst, welches Ersatzteil genau passt – vom Display über den Akku bis zur
                Tastatur. Nach dem Einbau testen wir Bild, Laden, Tastatur, Touchpad und WLAN.
              </p>
              <p className="font-sans text-brand-gray text-base leading-relaxed mb-4">
                Statt den Laptop tagelang einzuschicken, bringen Sie ihn einfach an den Stationsweg 3 in Heimberg –
                nur wenige Minuten von Thun und Steffisburg. Nach der Prüfung kennen Sie Fixpreis und Dauer. Erst
                wenn Sie zustimmen, legen wir los. Auch Firmengeräte nehmen wir gern an.
              </p>
              <Link href={`/reparatur/laptop#${marke.slug}`} className="inline-flex items-center gap-2 mt-5 font-sans text-sm font-bold text-brand-accent hover:underline">
                <ArrowLeft className="w-4 h-4" />
                {marke.slug === "weitere-marken" ? "Alle Laptop-Marken" : `Alle ${marke.name}-Serien`}
              </Link>
            </div>

            <aside className="lg:col-span-1">
              <div className="p-6 rounded-2xl bg-brand-surface border border-brand-border">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-4 h-4 text-brand-orange flex-shrink-0" />
                  <h3 className="font-sans font-bold text-brand-primary text-sm">Typische Defekte beim {serie.name}</h3>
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
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">{serie.name} Reparatur FAQ</h2>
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
          <h2 className="font-headline text-3xl sm:text-4xl text-white mb-3">{serie.name} defekt? Wir helfen.</h2>
          <p className="font-sans text-sm mb-8" style={{ color: "#8899AA" }}>
            Stationsweg 3, 3627 Heimberg · Fixpreis vorab · 6 Monate Garantie
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href={wa(`Hallo, ich brauche eine Reparatur für meinen ${serie.name}. Modell: `)}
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
