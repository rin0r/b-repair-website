/* ─── MacBook-Modelle ──────────────────────────────────────────────
   Liste für /reparatur/macbook, gruppiert nach Baureihe, neueste zuerst.
   Pro und Max teilen sich Gehäuse, Display und Akku – deshalb ein Eintrag.
   Preise gibt es noch keine: Solange MACBOOK_PREISSEITEN false ist, öffnet
   ein Klick auf ein Modell eine WhatsApp-Anfrage statt der Preisseite. */

export const MACBOOK_PREISSEITEN = false;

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
