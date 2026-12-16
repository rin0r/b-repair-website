import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ChevronRight, ArrowRight, ArrowLeft, CheckCircle2, Shield, Info,
  Monitor, BatteryFull, Keyboard, MousePointerClick, Plug, Volume2, Fan, Settings, Search,
  AlertTriangle, MessageCircle,
} from "lucide-react";
import {
  alleMacbooks, findMacbook, macbookPreise, macbookFelder, preisText, displayAb,
  type MacbookFeld, type MacbookModell, type MacbookPreise,
} from "@/lib/macbookModels";

export const dynamicParams = false;

export function generateStaticParams() {
  return alleMacbooks.map((m) => ({ model: m.slug }));
}

/* ─── Reparaturpositionen ──────────────────────────────────────── */
const meta: Record<MacbookFeld, { label: string; desc: string; Icon: typeof Monitor }> = {
  display:       { label: "Display-Reparatur",        desc: "Gesprungenes Glas, Streifen, Flecken oder schwarzes Bild – Tausch der Display-Einheit", Icon: Monitor },
  akku:          { label: "Akku-Austausch",           desc: "„Service empfohlen“, kurze Laufzeit, Abschalten bei Restladung oder aufgeblähter Akku", Icon: BatteryFull },
  tastatur:      { label: "Tastatur & Topcase",       desc: "Klemmende, doppelte oder fehlende Tasten, Flüssigkeit auf der Tastatur",                 Icon: Keyboard },
  trackpad:      { label: "Trackpad-Reparatur",       desc: "Klick geht nicht mehr, Zeiger springt, Gesten reagieren nicht",                          Icon: MousePointerClick },
  ladeanschluss: { label: "Ladeanschluss",            desc: "Lädt nicht oder nur in einer Position, Wackelkontakt an MagSafe oder USB-C",             Icon: Plug },
  lautsprecher:  { label: "Lautsprecher",             desc: "Kein Ton, kratzt, scheppert oder nur eine Seite funktioniert",                           Icon: Volume2 },
  reinigung:     { label: "Reinigung & Lüfter",       desc: "Wird heiss, Lüfter laut, drosselt – Innenreinigung und neue Wärmeleitpaste",             Icon: Fan },
  software:      { label: "macOS & Software",         desc: "Startet nicht, hängt beim Apfel, macOS-Neuinstallation oder Datensicherung",             Icon: Settings },
};

/* ─── Eckdaten aus dem Modellnamen ─────────────────────────────── */
type Eckdaten = {
  reihe: "MacBook Air" | "MacBook Pro" | "MacBook";
  zoll: string;
  chip: string;               // "Apple M3", "Intel"
  appleSilicon: boolean;
  anschluss: "MagSafe 3" | "MagSafe 2" | "USB-C";
  butterfly: boolean;         // Butterfly-Tastatur (2015–2019)
  flexgate: boolean;          // Displaykabel-Problem Pro 13″/15″ 2016–2017
  beschichtung: boolean;      // Antireflex-Beschichtung löst sich (Retina 2012–2017)
  jahre: string;
};

function eckdaten(m: MacbookModell): Eckdaten {
  const n = m.name;
  const reihe = n.startsWith("MacBook Air") ? "MacBook Air" : n.startsWith("MacBook Pro") ? "MacBook Pro" : "MacBook";
  const zoll = n.match(/(\d+)″/)?.[1] ?? "";
  const chipM = n.match(/\b(M\d)( Pro\/Max)?\b/);
  const appleSilicon = Boolean(chipM);
  const chip = chipM ? `Apple ${chipM[1]}${chipM[2] ? " Pro/Max" : ""}` : "Intel";
  const jahre = n.match(/\(([^)]+)\)/)?.[1] ?? "";
  const erstesJahr = parseInt(jahre, 10);

  let anschluss: Eckdaten["anschluss"] = "USB-C";
  if (appleSilicon && !(reihe === "MacBook Air" && chip === "Apple M1") && !(reihe === "MacBook Pro" && zoll === "13")) {
    anschluss = "MagSafe 3";
  } else if (!appleSilicon && (n.includes("Retina (2012–2015)") || n.includes("(2013–2017)"))) {
    anschluss = "MagSafe 2";
  }

  const butterfly =
    reihe === "MacBook" ||
    (reihe === "MacBook Pro" && (zoll === "13" || zoll === "15") && erstesJahr >= 2016 && erstesJahr <= 2019 && !n.includes("Intel (2020)")) ||
    (reihe === "MacBook Air" && n.includes("Retina (2018–2019)"));
  const flexgate = reihe === "MacBook Pro" && (zoll === "13" || zoll === "15") && n.includes("(2016–2017)");
  const beschichtung = reihe === "MacBook" || n.includes("Retina (2012–2015)");

  return { reihe, zoll, chip, appleSilicon, anschluss, butterfly, flexgate, beschichtung, jahre };
}

function typischeDefekte(e: Eckdaten): string[] {
  const liste: string[] = [];
  if (e.appleSilicon) liste.push("Displaybruch beim Zuklappen – ein Krümel oder Kabel auf der Tastatur reicht");
  else liste.push("Displaybruch nach Sturz oder Druck auf den geschlossenen Deckel");
  if (e.butterfly) liste.push("Butterfly-Tastatur: Tasten klemmen, reagieren doppelt oder gar nicht");
  if (e.flexgate) liste.push("Displaykabel verschleisst – Lichtvorhang am unteren Rand oder Bild fällt ab einem Winkel aus");
  if (e.beschichtung) liste.push("Antireflex-Beschichtung löst sich – fleckiges Display");
  liste.push("Akku hält nur noch kurz, macOS meldet „Service empfohlen“");
  if (!e.appleSilicon) liste.push("Lüfter laut, Gerät wird heiss und langsam – Staub und alte Wärmeleitpaste");
  liste.push("Flüssigkeit auf der Tastatur – möglichst sofort ausschalten und vorbeibringen");
  return liste.slice(0, 5);
}

const wa = (text: string) => `https://wa.me/41764020306?text=${encodeURIComponent(text)}`;

const whatsappSvg = (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white flex-shrink-0">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

function laden(slug: string) {
  const modell = findMacbook(slug);
  const preise = modell ? macbookPreise(slug) : undefined;
  if (!modell || !preise) return null;
  return { modell, preise, e: eckdaten(modell) };
}

function faqFuer(m: MacbookModell, p: MacbookPreise, e: Eckdaten) {
  const d = preisText(p.display);
  const a = preisText(p.akku);
  return [
    {
      q: `Was kostet die Display-Reparatur beim ${m.name}?`,
      a: d
        ? `Die Display-Reparatur für das ${m.name} kostet bei uns ${d.replace(" ", " ")} inklusive Ersatzteil, Einbau und 6 Monaten Garantie. Den verbindlichen Preis bestätigen wir nach der kostenlosen Diagnose.`
        : `Den Preis für das Display des ${m.name} nennen wir Ihnen auf Anfrage – schreiben Sie uns kurz per WhatsApp. Die Diagnose ist kostenlos, und Sie erhalten vor der Reparatur einen Fixpreis.`,
    },
    {
      q: `Was kostet ein neuer Akku für das ${m.name}?`,
      a: a
        ? `Der Akku-Austausch beim ${m.name} kostet ${a.replace(" ", " ")}. Lohnend ist er, wenn macOS „Service empfohlen“ meldet oder das Gerät nur noch kurz durchhält – danach läuft es wieder einen ganzen Arbeitstag.`
        : `Den Akku-Preis für das ${m.name} nennen wir Ihnen auf Anfrage per WhatsApp oder Telefon. Die Diagnose ist kostenlos.`,
    },
    {
      q: `Bleiben meine Daten bei der Reparatur des ${m.name} erhalten?`,
      a: "Bei Display-, Akku-, Tastatur- oder Trackpad-Reparaturen bleibt die SSD unberührt und wir greifen nicht auf Ihre Dateien zu. Ein aktuelles Time-Machine-Backup empfehlen wir trotzdem vor jeder Reparatur.",
    },
    {
      q: `Welchen Ladeanschluss hat das ${m.name}?`,
      a: `Das ${m.name} lädt über ${e.anschluss}. Lädt es nicht mehr, prüfen wir zuerst Netzteil und Kabel – oft liegt es daran. Ist der Anschluss selbst defekt, tauschen wir ihn.`,
    },
    {
      q: "Muss ich einen Termin vereinbaren?",
      a: "Nein, kommen Sie einfach während der Öffnungszeiten vorbei: Montag bis Freitag 09:30–18:00, Samstag 10:00–17:00, Stationsweg 3 in Heimberg. Schreiben Sie uns vorab Modell und Defekt, legen wir das Ersatzteil bereit.",
    },
  ];
}

export async function generateMetadata({ params }: { params: { model: string } }) {
  const data = laden(params.model);
  if (!data) return {};
  const { modell } = data;
  const ab = displayAb(modell.slug);
  const title = `${modell.name} Reparatur Heimberg & Thun${ab ? ` – Display ab ${ab}` : ""} | B-repair&service`;
  const description = `${modell.name} reparieren lassen in Heimberg bei Thun: Display, Akku, Tastatur, Trackpad und Ladeanschluss zum Fixpreis. Kostenlose Diagnose, 6 Monate Garantie.`;
  return {
    title,
    description,
    keywords: `${modell.name} Reparatur, ${modell.name} Display, ${modell.name} Akku tauschen, MacBook Reparatur Thun, MacBook Reparatur Heimberg`,
    openGraph: { title, description, type: "website", locale: "de_CH" },
  };
}

export default function MacbookModellSeite({ params }: { params: { model: string } }) {
  const data = laden(params.model);
  if (!data) notFound();
  const { modell, preise, e } = data;

  const defekte = typischeDefekte(e);
  const faq = faqFuer(modell, preise, e);
  // MacBook Air mit M-Chip haben keinen Lüfter – dort keine Lüfter-Karte.
  const felder = macbookFelder.filter((f) => !(f === "reinigung" && e.reihe === "MacBook Air" && e.appleSilicon));
  const mitPreis = felder.filter((f) => preise[f] !== null);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: `${modell.name} Reparatur`,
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
        ? { "@type": "Offer", name: `${modell.name} ${meta[f].label}`, price: String(p), priceCurrency: "CHF" }
        : {
            "@type": "Offer",
            name: `${modell.name} ${meta[f].label}`,
            priceSpecification: { "@type": "PriceSpecification", minPrice: p.ab, priceCurrency: "CHF" },
          };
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
            <Link href="/reparatur/macbook" className="hover:text-brand-accent transition-colors">MacBook</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-brand-primary font-bold">{modell.name}</span>
          </nav>

          <div className="max-w-3xl">
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-3">
              {e.reihe} Reparatur · Heimberg &amp; Thun
            </span>
            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl text-brand-primary mb-4 leading-none">
              {modell.name} <span className="text-brand-accent">Reparatur</span>
            </h1>

            <div className="flex flex-wrap gap-2 mb-5">
              {[e.chip, `${e.zoll}″ Display`, e.anschluss, e.jahre].map((t) => (
                <span key={t} className="inline-flex items-center px-3 py-1 rounded-lg bg-brand-surface border border-brand-border text-brand-gray text-xs font-sans font-bold">
                  {t}
                </span>
              ))}
            </div>

            <p className="font-sans text-brand-gray text-base leading-relaxed mb-7">
              Display gesprungen, Akku schwach oder Tastatur defekt? Wir reparieren Ihr {modell.name} in
              unserer Werkstatt in Heimberg bei Thun – mit kostenloser Diagnose, Fixpreis vor der Reparatur
              und 6 Monaten Garantie. Unten sehen Sie alle Preise auf einen Blick.
            </p>

            <div className="flex flex-wrap gap-3 mb-7">
              <a href="#preise" className="cta-btn gap-2 px-6 rounded-xl bg-brand-accent text-brand-primary font-sans font-bold text-sm hover:bg-brand-accent-dark transition-all glow-sm">
                Preise ansehen <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={wa(`Hallo, ich brauche eine Reparatur für mein ${modell.name}.`)}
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
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-2">
              Fixpreise inkl. MwSt.
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">{modell.name} – Preise</h2>
            <p className="font-sans text-brand-gray text-sm mt-2">
              Inklusive Ersatzteil, Einbau, Funktionstest und 6 Monaten Garantie.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Diagnose – immer gratis */}
            <div className="flex flex-col gap-3 p-6 rounded-2xl bg-brand-accent/5 border border-brand-accent/40">
              <div className="w-11 h-11 rounded-xl bg-brand-accent/15 flex items-center justify-center text-brand-accent flex-shrink-0">
                <Search className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h3 className="font-sans font-bold text-brand-primary text-sm mb-1">Diagnose</h3>
                <p className="font-sans text-brand-gray text-xs leading-relaxed">
                  Wir finden den Fehler und nennen Ihnen den Fixpreis, bevor wir etwas machen.
                </p>
              </div>
              <div className="flex items-end justify-between gap-2 pt-2 border-t border-brand-accent/20">
                <span className="font-sans font-bold text-xl text-brand-accent">Gratis</span>
              </div>
            </div>

            {felder.map((f) => {
              const { label, desc, Icon } = meta[f];
              const preis = preisText(preise[f]);
              return (
                <a
                  key={f}
                  href={wa(
                    preis
                      ? `Hallo, ich brauche eine ${label} für mein ${modell.name}.`
                      : `Hallo, was kostet die ${label} für mein ${modell.name}?`,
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
            Alle Preise inkl. MwSt. · „ab“ = Preis je nach genauem Modell · Der Fixpreis wird nach der Diagnose bestätigt ·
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
                {modell.name} reparieren lassen in Heimberg
              </h2>
              <p className="font-sans text-brand-gray text-base leading-relaxed mb-4">
                Das {modell.name} ist mit {e.chip === "Intel" ? "Intel-Prozessor" : `dem ${e.chip}-Chip`} und{" "}
                {e.anschluss}-Anschluss ausgestattet. Für die Reparatur verwenden wir passende Ersatzteile für
                genau dieses Modell und testen nach dem Einbau Display, Tastatur, Trackpad, Laden und Ton.
              </p>
              <p className="font-sans text-brand-gray text-base leading-relaxed mb-4">
                Statt das {e.reihe} tagelang einzuschicken, bringen Sie es einfach zu uns an den Stationsweg 3 in
                Heimberg – nur wenige Minuten von Thun und Steffisburg. Nach der kostenlosen Diagnose kennen Sie
                Fixpreis und Dauer. Erst wenn Sie zustimmen, legen wir los.
              </p>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-brand-surface border border-brand-border mt-6">
                <Info className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
                <p className="font-sans text-xs text-brand-gray leading-relaxed">
                  Nicht sicher, ob das Ihr Modell ist? Apple-Menü → „Über diesen Mac“ zeigt Grösse, Chip und Jahr.
                </p>
              </div>
              <Link href="/reparatur/macbook" className="inline-flex items-center gap-2 mt-7 font-sans text-sm font-bold text-brand-accent hover:underline">
                <ArrowLeft className="w-4 h-4" />
                Alle MacBook-Modelle
              </Link>
            </div>

            <aside className="lg:col-span-1">
              <div className="p-6 rounded-2xl bg-brand-surface border border-brand-border">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-4 h-4 text-brand-orange flex-shrink-0" />
                  <h3 className="font-sans font-bold text-brand-primary text-sm">Typische Defekte beim {modell.name}</h3>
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
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">{modell.name} Reparatur FAQ</h2>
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
          <h2 className="font-headline text-3xl sm:text-4xl text-white mb-3">{modell.name} defekt? Wir helfen.</h2>
          <p className="font-sans text-sm mb-8" style={{ color: "#8899AA" }}>
            Stationsweg 3, 3627 Heimberg · Kostenlose Diagnose · 6 Monate Garantie
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href={wa(`Hallo, ich brauche eine Reparatur für mein ${modell.name}.`)}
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
