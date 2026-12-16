/* ─── MacBook-Modelle ──────────────────────────────────────────────
   Liste für /reparatur/macbook, gruppiert nach Baureihe, neueste zuerst.
   Pro und Max teilen sich Gehäuse, Display und Akku – deshalb ein Eintrag.
   Preise stehen in data/macbook-preise.json. Mit MACBOOK_PREISSEITEN = false
   öffnet ein Klick auf ein Modell wieder eine WhatsApp-Anfrage. */

import preisDatei from "@/data/macbook-preise.json";

export const MACBOOK_PREISSEITEN = true;

export type MacbookModell = { name: string; slug: string };
export type MacbookGruppe = { label: string; modelle: MacbookModell[] };

const slug = (name: string): string =>
  name
    .toLowerCase()
    .replace(/["″()]/g, "")
    .replace(/\//g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const gruppe = (label: string, namen: string[]): MacbookGruppe => ({
  label,
  modelle: namen.map((name) => ({ name, slug: slug(name) })),
});

export const macbookGruppen: MacbookGruppe[] = [
  gruppe("MacBook Air", [
    "MacBook Air 15″ M4 (2025)",
    "MacBook Air 13″ M4 (2025)",
    "MacBook Air 15″ M3 (2024)",
    "MacBook Air 13″ M3 (2024)",
    "MacBook Air 15″ M2 (2023)",
    "MacBook Air 13″ M2 (2022)",
    "MacBook Air 13″ M1 (2020)",
    "MacBook Air 13″ Retina Intel (2020)",
    "MacBook Air 13″ Retina (2018–2019)",
    "MacBook Air 13″ (2013–2017)",
  ]),
  gruppe("MacBook Pro 14″", [
    "MacBook Pro 14″ M5 Pro/Max (2026)",
    "MacBook Pro 14″ M5 (2025)",
    "MacBook Pro 14″ M4 Pro/Max (2024)",
    "MacBook Pro 14″ M4 (2024)",
    "MacBook Pro 14″ M3 Pro/Max (2023)",
    "MacBook Pro 14″ M3 (2023)",
    "MacBook Pro 14″ M2 Pro/Max (2023)",
    "MacBook Pro 14″ M1 Pro/Max (2021)",
  ]),
  gruppe("MacBook Pro 16″", [
    "MacBook Pro 16″ M5 Pro/Max (2026)",
    "MacBook Pro 16″ M4 Pro/Max (2024)",
    "MacBook Pro 16″ M3 Pro/Max (2023)",
    "MacBook Pro 16″ M2 Pro/Max (2023)",
    "MacBook Pro 16″ M1 Pro/Max (2021)",
    "MacBook Pro 16″ Intel (2019)",
  ]),
  gruppe("MacBook Pro 13″", [
    "MacBook Pro 13″ M2 (2022)",
    "MacBook Pro 13″ M1 (2020)",
    "MacBook Pro 13″ Intel (2020)",
    "MacBook Pro 13″ (2019)",
    "MacBook Pro 13″ (2018)",
    "MacBook Pro 13″ (2016–2017)",
    "MacBook Pro 13″ Retina (2012–2015)",
  ]),
  gruppe("MacBook Pro 15″", [
    "MacBook Pro 15″ (2019)",
    "MacBook Pro 15″ (2018)",
    "MacBook Pro 15″ (2016–2017)",
    "MacBook Pro 15″ Retina (2012–2015)",
  ]),
  gruppe("MacBook 12″", ["MacBook 12″ Retina (2015–2017)"]),
];

export const macbookAnzahl = macbookGruppen.reduce((n, g) => n + g.modelle.length, 0);

export const alleMacbooks: MacbookModell[] = macbookGruppen.flatMap((g) => g.modelle);

/* ─── Preise ─────────────────────────────────────────────────────── */

export const macbookFelder = [
  "display", "akku", "tastatur", "trackpad", "ladeanschluss", "lautsprecher", "reinigung", "software",
] as const;
export type MacbookFeld = (typeof macbookFelder)[number];

/** Zahl = Fixpreis, { ab } = Startpreis, null = auf Anfrage. */
export type MacbookPreis = number | { ab: number } | null;
export type MacbookPreise = Record<MacbookFeld, MacbookPreis>;

const istPreis = (v: unknown): v is MacbookPreis =>
  v === null ||
  (typeof v === "number" && Number.isFinite(v) && v > 0) ||
  (typeof v === "object" && v !== null && typeof (v as { ab?: unknown }).ab === "number" && (v as { ab: number }).ab > 0);

/* Beim Bauen prüfen: jedes Modell braucht einen Eintrag mit allen Feldern,
   sonst bricht der Bau ab, statt eine kaputte Preisseite auszuliefern. */
const preisTabelle: Record<string, MacbookPreise> = {};
{
  const roh = (preisDatei as { modelle: Record<string, Record<string, unknown>> }).modelle;
  for (const m of alleMacbooks) {
    const eintrag = roh[m.slug];
    if (!eintrag) {
      throw new Error(`data/macbook-preise.json: Eintrag "${m.slug}" für ${m.name} fehlt.`);
    }
    for (const f of macbookFelder) {
      if (!(f in eintrag) || !istPreis(eintrag[f])) {
        throw new Error(
          `data/macbook-preise.json: ${m.name} → "${f}" ist ungültig (${JSON.stringify(eintrag[f])}). ` +
          `Erlaubt: Zahl, {"ab": Zahl} oder null.`,
        );
      }
    }
    preisTabelle[m.slug] = eintrag as unknown as MacbookPreise;
  }
}

export const macbookPreise = (slug: string): MacbookPreise | undefined => preisTabelle[slug];

export const findMacbook = (slug: string): MacbookModell | undefined =>
  alleMacbooks.find((m) => m.slug === slug);

/** "CHF 549.–" bzw. "ab CHF 129.–"; null bei „auf Anfrage“. */
export const preisText = (p: MacbookPreis): string | null =>
  p === null ? null : typeof p === "number" ? `CHF ${p}.–` : `ab CHF ${p.ab}.–`;

/** Günstigster Display-Preis eines Modells, für die Übersicht. */
export const displayAb = (slug: string): string | null => {
  const p = preisTabelle[slug]?.display;
  if (p === null || p === undefined) return null;
  return `CHF ${typeof p === "number" ? p : p.ab}.–`;
};
