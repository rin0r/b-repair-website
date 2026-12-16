import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight, CheckCircle2, Shield, Info } from "lucide-react";
import { laptopMarken, LAPTOP_MODELLSEITEN, hatPreisseite, laptopPreise, laptopPreisText } from "@/lib/laptopMarken";

export const metadata: Metadata = {
  title: "Laptop Reparatur Heimberg & Thun – HP, Lenovo, Dell, ASUS | B-repair&service",
  description:
    "Laptop Reparatur in Heimberg bei Thun für HP, Lenovo, Dell, ASUS, Acer, MSI und Microsoft Surface: Display, Akku, Tastatur, Ladebuchse, Lüfter und SSD. Fixpreis vorab, 6 Monate Garantie.",
  keywords:
    "Laptop Reparatur Thun, Laptop Reparatur Heimberg, Notebook Reparatur Thun, Laptop Display Reparatur, Laptop Akku tauschen, HP Laptop Reparatur, Lenovo Laptop Reparatur, Dell Laptop Reparatur, ASUS Laptop Reparatur, Surface Reparatur",
  openGraph: {
    title: "Laptop Reparatur in Heimberg bei Thun",
    description: "HP, Lenovo, Dell, ASUS, Acer, MSI und Surface: Marke wählen, Reparatur anfragen. Fixpreis vorab und 6 Monate Garantie.",
    locale: "de_CH",
    type: "website",
  },
};

const waHref = (geraet: string) =>
  `https://wa.me/41764020306?text=${encodeURIComponent(
    geraet === "Andere Marke"
      ? "Hallo, ich brauche eine Reparatur für meinen Laptop. Marke und Modell: "
      : `Hallo, ich brauche eine Reparatur für meinen ${geraet}. Modell: `,
  )}`;

const steps = [
  { num: "01", title: "Marke wählen", desc: "Suchen Sie oben Ihre Laptop-Marke und Serie aus und schreiben Sie uns kurz, was defekt ist." },
  { num: "02", title: "Prüfung & Fixpreis", desc: "Wir prüfen Ihren Laptop in Heimberg und nennen Fixpreis und Dauer, bevor wir starten." },
  { num: "03", title: "Reparatur", desc: "Nach Ihrer Freigabe reparieren wir. Fehlt ein Teil, bestellen wir es und sagen Ihnen, wann es da ist." },
  { num: "04", title: "Abholen", desc: "Sie holen Ihren Laptop getestet ab – mit 6 Monaten Garantie auf die Reparatur." },
];

const faq = [
  {
    q: "Welche Laptop-Marken reparieren Sie?",
    a: "Wir reparieren Notebooks von HP, Lenovo, Dell, ASUS, Acer, MSI und Microsoft Surface, dazu Samsung Galaxy Book, Huawei MateBook, Medion, Dynabook/Toshiba und Fujitsu. Für MacBooks gibt es eine eigene Seite mit allen Modellen und Preisen.",
  },
  {
    q: "Wie finde ich die genaue Modellbezeichnung meines Laptops?",
    a: "Die Modellnummer steht fast immer auf einem Aufkleber auf der Unterseite, z. B. „HP 15-fd0xxx“ oder „Lenovo IdeaPad 5 14ALC05“. Unter Windows finden Sie sie auch unter Einstellungen → System → Info. Schicken Sie uns gern ein Foto des Aufklebers per WhatsApp.",
  },
  {
    q: "Was kostet eine Laptop-Reparatur?",
    a: "Das hängt stark von Marke, Modell und Defekt ab – ein Akku für ein Büro-Notebook kostet deutlich weniger als ein 4K-Display für einen Gaming-Laptop. Schreiben Sie uns Modell und Problem, dann nennen wir Ihnen einen Richtpreis. Den verbindlichen Fixpreis erhalten Sie vor der Reparatur.",
  },
  {
    q: "Lohnt sich die Reparatur oder ein neuer Laptop?",
    a: "Oft lohnt sich die Reparatur: Ein neuer Akku, eine SSD statt der alten Festplatte oder ein neues Display machen viele Laptops wieder fit – viel günstiger als ein Neugerät. Lohnt es sich nicht, sagen wir Ihnen das ehrlich.",
  },
  {
    q: "Bleiben meine Daten erhalten?",
    a: "Bei Display-, Akku-, Tastatur- oder Ladebuchsen-Reparaturen bleibt die Festplatte bzw. SSD unberührt, und wir greifen nicht auf Ihre Dateien zu. Ein aktuelles Backup empfehlen wir trotzdem vor jeder Reparatur.",
  },
];

const whatsappSvg = (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white flex-shrink-0">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function LaptopPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Laptop Reparatur",
    name: "Laptop Reparatur in Heimberg",
    provider: {
      "@type": "LocalBusiness",
      name: "B-repair&service",
      telephone: "+41764020306",
      email: "info@b-repair.ch",
      address: { "@type": "PostalAddress", streetAddress: "Stationsweg 3", postalCode: "3627", addressLocality: "Heimberg", addressCountry: "CH" },
    },
    areaServed: ["Heimberg", "Thun", "Steffisburg", "Kanton Bern"],
    brand: laptopMarken.filter((m) => m.slug !== "weitere-marken").map((m) => ({ "@type": "Brand", name: m.name })),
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
            <span className="text-brand-primary font-bold">Laptop</span>
          </nav>

          <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-3">
            Notebook-Reparatur · Heimberg &amp; Thun
          </span>
          <h1 className="font-headline text-5xl sm:text-6xl lg:text-7xl text-brand-primary mb-5 leading-none">
            Laptop <span className="text-brand-accent">Reparatur</span>
          </h1>
          <p className="font-sans text-brand-gray text-base leading-relaxed max-w-2xl mb-8">
            Bildschirm gesprungen, Akku leer, Ladebuchse locker oder der Lüfter dreht laut? Wir reparieren
            Laptops von HP, Lenovo, Dell, ASUS, Acer, MSI und Microsoft Surface in unserer Werkstatt in
            Heimberg bei Thun – mit Fixpreis vor der Reparatur und 6 Monaten Garantie.
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <a href="#marken" className="cta-btn gap-2 px-6 rounded-xl bg-brand-accent text-brand-primary font-sans font-bold text-sm hover:bg-brand-accent-dark transition-all glow-sm">
              Marke wählen <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={waHref("Laptop")}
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

      {/* ── Marken ───────────────────────────────────────────────── */}
      <section id="marken" className="py-14 bg-brand-surface border-y border-brand-border scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-2">
              {laptopMarken.length - 1} Marken &amp; mehr
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">Welche Marke hat Ihr Laptop?</h2>
            <p className="font-sans text-brand-gray text-sm mt-2">
              Marke und Serie wählen – Sie sehen sofort die Reparaturpreise. MacBook?{" "}
              <Link href="/reparatur/macbook" className="text-brand-accent hover:underline font-bold">Zu den MacBook-Preisen.</Link>
            </p>
          </div>

          {/* Sprungleiste */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {laptopMarken.map((m) => (
              <a
                key={m.slug}
                href={`#${m.slug}`}
                className="px-4 py-2 rounded-full bg-white border border-brand-border font-sans text-xs font-bold text-brand-gray hover:border-brand-accent hover:text-brand-accent transition-colors"
              >
                {m.name}
              </a>
            ))}
          </div>

          <div className="flex items-start gap-3 p-4 mb-10 rounded-xl bg-white border border-brand-border max-w-2xl mx-auto">
            <Info className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
            <p className="font-sans text-xs text-brand-gray leading-relaxed">
              <strong className="text-brand-primary">Modell unbekannt?</strong> Die genaue Bezeichnung steht
              auf dem Aufkleber an der Unterseite. Ein Foto davon per WhatsApp genügt.
            </p>
          </div>

          <div className="space-y-10">
            {laptopMarken.map((m) => (
              <div key={m.slug} id={m.slug} className="scroll-mt-24">
                <div className="flex items-baseline gap-3 mb-1">
                  <h3 className="font-headline text-2xl text-brand-primary">
                    {m.slug === "weitere-marken" ? m.name : `${m.name} Laptop Reparatur`}
                  </h3>
                  <span className="h-px flex-1 bg-brand-border" />
                </div>
                <p className="font-sans text-sm text-brand-gray mb-4">{m.text}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {m.serien.map((s) => {
                    const seite = LAPTOP_MODELLSEITEN && hatPreisseite(s);
                    const display = seite ? laptopPreisText(laptopPreise(m.slug, s.slug)?.display ?? null) : null;
                    const inhalt = (
                      <>
                        <span className="min-w-0">
                          <span className="block font-sans font-bold text-brand-primary text-sm">{s.name}</span>
                          <span className="block font-sans text-xs text-brand-gray mt-0.5">
                            {s.info} ·{" "}
                            {!seite ? (
                              "Preis anfragen"
                            ) : display ? (
                              <>Display <span className="text-brand-accent font-bold">{display}</span></>
                            ) : (
                              "Preise ansehen"
                            )}
                          </span>
                        </span>
                        <ChevronRight className="w-4 h-4 text-brand-gray group-hover:text-brand-accent group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                      </>
                    );
                    return seite ? (
                      <Link key={s.slug} href={`/reparatur/laptop/${m.slug}/${s.slug}`} className={kartenKlasse}>
                        {inhalt}
                      </Link>
                    ) : (
                      <a key={s.slug} href={waHref(s.name)} target="_blank" rel="noopener noreferrer" className={kartenKlasse}>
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
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-2">Einfach &amp; transparent</span>
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">So läuft Ihre Laptop-Reparatur ab</h2>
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
      <section className="py-16 lg:py-20 bg-brand-surface border-y border-brand-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="font-sans text-brand-accent text-xs font-bold uppercase tracking-[0.15em] block mb-2">Häufige Fragen</span>
            <h2 className="font-headline text-3xl sm:text-4xl text-brand-primary">Laptop Reparatur FAQ</h2>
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
          <h2 className="font-headline text-3xl sm:text-4xl text-white mb-3">Laptop defekt? Wir helfen.</h2>
          <p className="font-sans text-sm mb-8" style={{ color: "#8899AA" }}>
            Persönlich vor Ort · Fixpreis vorab · 6 Monate Garantie
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href={waHref("Laptop")}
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
