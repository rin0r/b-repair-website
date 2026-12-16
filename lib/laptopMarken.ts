/* ─── Laptop-Marken & Serien ───────────────────────────────────────
   Liste für /reparatur/laptop, nach Marke gegliedert. Jede Serie hat eine
   Preisseite unter /reparatur/laptop/<marke>/<serie>; Preise stehen in
   data/laptop-preise.json. Mit LAPTOP_MODELLSEITEN = false öffnet ein Klick
   wieder eine WhatsApp-Anfrage. „Andere Marke“ führt immer zu WhatsApp. */

import preisDatei from "@/data/laptop-preise.json";

export const LAPTOP_MODELLSEITEN = true;

export type LaptopSerie = { name: string; info: string; slug: string };
export type LaptopMarke = { name: string; slug: string; text: string; serien: LaptopSerie[] };

const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const marke = (name: string, text: string, serien: [string, string][]): LaptopMarke => ({
  name,
  slug: slug(name),
  text,
  serien: serien.map(([n, info]) => ({ name: n, info, slug: slug(n) })),
});

export const laptopMarken: LaptopMarke[] = [
  marke("HP", "Vom Büro-Notebook bis zum Gaming-Laptop.", [
    ["HP Pavilion", "Alltag & Studium"],
    ["HP Envy", "Premium & Multimedia"],
    ["HP Spectre", "Ultrabook & Convertible"],
    ["HP EliteBook", "Business"],
    ["HP ProBook", "Business"],
    ["HP Victus", "Gaming"],
    ["HP Omen", "Gaming"],
    ["HP Laptop / Chromebook", "Einsteiger"],
  ]),
  marke("Lenovo", "ThinkPad im Büro, IdeaPad zu Hause, Legion zum Gamen.", [
    ["Lenovo ThinkPad", "Business"],
    ["Lenovo ThinkBook", "KMU & Büro"],
    ["Lenovo IdeaPad", "Alltag & Studium"],
    ["Lenovo Yoga", "Convertible & Premium"],
    ["Lenovo Legion", "Gaming"],
    ["Lenovo LOQ", "Gaming"],
  ]),
  marke("Dell", "Robuste Business-Geräte und starke Gaming-Laptops.", [
    ["Dell XPS", "Premium"],
    ["Dell Inspiron", "Alltag & Studium"],
    ["Dell Latitude", "Business"],
    ["Dell Vostro", "KMU & Büro"],
    ["Dell G-Serie", "Gaming"],
    ["Alienware", "Gaming"],
  ]),
  marke("ASUS", "Schlanke ZenBooks und leistungsstarke ROG-Gaming-Laptops.", [
    ["ASUS ZenBook", "Premium & Ultrabook"],
    ["ASUS VivoBook", "Alltag & Studium"],
    ["ASUS ExpertBook", "Business"],
    ["ASUS ROG", "Gaming"],
    ["ASUS TUF Gaming", "Gaming"],
  ]),
  marke("Acer", "Preiswerte Allrounder und Gaming-Notebooks.", [
    ["Acer Aspire", "Alltag & Studium"],
    ["Acer Swift", "Ultrabook"],
    ["Acer TravelMate", "Business"],
    ["Acer Nitro", "Gaming"],
    ["Acer Predator", "Gaming"],
    ["Acer Chromebook", "Einsteiger"],
  ]),
  marke("MSI", "Gaming- und Creator-Laptops mit viel Leistung.", [
    ["MSI Katana / Cyborg", "Gaming"],
    ["MSI Stealth", "Gaming"],
    ["MSI Raider / Titan", "Gaming"],
    ["MSI Prestige", "Creator & Business"],
    ["MSI Modern", "Alltag & Büro"],
  ]),
  marke("Microsoft Surface", "Surface Laptop, Book und Pro.", [
    ["Surface Laptop", "Notebook"],
    ["Surface Laptop Go", "Kompakt"],
    ["Surface Laptop Studio", "Creator"],
    ["Surface Book", "2-in-1"],
    ["Surface Pro", "2-in-1 mit Tastatur"],
  ]),
  marke("Weitere Marken", "Ihre Marke fehlt? Wir reparieren auch diese Geräte.", [
    ["Samsung Galaxy Book", "Notebook"],
    ["Huawei MateBook", "Notebook"],
    ["Medion", "Notebook"],
    ["Dynabook / Toshiba", "Notebook"],
    ["Fujitsu", "Business"],
    ["Andere Marke", "Einfach anfragen"],
  ]),
];

export const laptopSerienAnzahl = laptopMarken.reduce((n, m) => n + m.serien.length, 0);

/** „Andere Marke“ ist keine Serie, sondern nur der Anfrage-Knopf. */
export const hatPreisseite = (s: LaptopSerie): boolean => s.slug !== "andere-marke";

/** Alle Serien mit eigener Preisseite. */
export const laptopSeiten = laptopMarken.flatMap((marke) =>
  marke.serien.filter(hatPreisseite).map((serie) => ({ marke, serie })),
);

export const findLaptopSerie = (markeSlug: string, serieSlug: string) =>
  laptopSeiten.find((s) => s.marke.slug === markeSlug && s.serie.slug === serieSlug);

/* ─── Preise ─────────────────────────────────────────────────────── */

export const laptopFelder = [
  "display", "akku", "tastatur", "ladebuchse", "scharnier", "reinigung", "ssd", "software",
] as const;
export type LaptopFeld = (typeof laptopFelder)[number];

/** Zahl = Fixpreis, { ab } = Startpreis, null = auf Anfrage. */
export type LaptopPreis = number | { ab: number } | null;
export type LaptopPreise = Record<LaptopFeld, LaptopPreis>;

const istPreis = (v: unknown): v is LaptopPreis =>
  v === null ||
  (typeof v === "number" && Number.isFinite(v) && v > 0) ||
  (typeof v === "object" && v !== null && typeof (v as { ab?: unknown }).ab === "number" && (v as { ab: number }).ab > 0);

/* Beim Bauen prüfen: Standard vollständig, nur gültige Werte und keine
   Einträge für Serien, die es nicht gibt (Tippfehler im Schlüssel). */
const preisTabelle: Record<string, LaptopPreise> = {};
{
  const datei = preisDatei as { standard: Record<string, unknown>; serien: Record<string, Record<string, unknown>> };
  for (const f of laptopFelder) {
    if (!(f in datei.standard) || !istPreis(datei.standard[f])) {
      throw new Error(`data/laptop-preise.json: standard → "${f}" fehlt oder ist ungültig.`);
    }
  }
  const bekannt = new Set(laptopSeiten.map(({ marke, serie }) => `${marke.slug}/${serie.slug}`));
  for (const [key, werte] of Object.entries(datei.serien)) {
    if (!bekannt.has(key)) throw new Error(`data/laptop-preise.json: Serie "${key}" gibt es nicht.`);
    for (const [f, v] of Object.entries(werte)) {
      if (!(laptopFelder as readonly string[]).includes(f) || !istPreis(v)) {
        throw new Error(`data/laptop-preise.json: ${key} → "${f}" ist ungültig (${JSON.stringify(v)}).`);
      }
    }
  }
  for (const key of Array.from(bekannt)) {
    preisTabelle[key] = { ...datei.standard, ...(datei.serien[key] ?? {}) } as LaptopPreise;
  }
}

export const laptopPreise = (markeSlug: string, serieSlug: string): LaptopPreise | undefined =>
  preisTabelle[`${markeSlug}/${serieSlug}`];

/** "CHF 249.–" bzw. "ab CHF 139.–"; null bei „auf Anfrage“. */
export const laptopPreisText = (p: LaptopPreis): string | null =>
  p === null ? null : typeof p === "number" ? `CHF ${p}.–` : `ab CHF ${p.ab}.–`;
