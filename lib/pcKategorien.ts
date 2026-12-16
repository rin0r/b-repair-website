/* ─── PC-Kategorien ────────────────────────────────────────────────
   Liste für /reparatur/pc, nach Bauart gegliedert (bei PCs zählt die
   Bauart mehr als die Marke). Jedes Gerät hat eine Preisseite unter
   /reparatur/pc/<kategorie>/<geraet>; Preise in data/pc-preise.json.
   Mit PC_PREISSEITEN = false öffnet ein Klick wieder WhatsApp. */

import preisDatei from "@/data/pc-preise.json";

export const PC_PREISSEITEN = true;

export type PcGeraet = { name: string; info: string; slug: string };
export type PcKategorie = { name: string; slug: string; text: string; geraete: PcGeraet[] };

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const kategorie = (name: string, text: string, geraete: [string, string][]): PcKategorie => ({
  name,
  slug: slug(name),
  text,
  geraete: geraete.map(([n, info]) => ({ name: n, info, slug: slug(n) })),
});

export const pcKategorien: PcKategorie[] = [
  kategorie("Desktop & Büro-PC", "Tower- und Mini-PCs für Zuhause, Büro und KMU.", [
    ["HP Pavilion / ProDesk / EliteDesk", "HP"],
    ["Lenovo IdeaCentre / ThinkCentre", "Lenovo"],
    ["Dell Inspiron / OptiPlex / Vostro", "Dell"],
    ["Acer Aspire / Veriton", "Acer"],
    ["Medion / Fujitsu", "Weitere Hersteller"],
    ["Mini-PC (Intel NUC u. a.)", "Kompakt"],
  ]),
  kategorie("Gaming-PC", "Selbst gebaut oder Fertig-PC – wir finden den Fehler.", [
    ["Selbstbau-Gaming-PC", "Individuell"],
    ["HP Omen / Victus", "Fertig-PC"],
    ["Lenovo Legion Tower", "Fertig-PC"],
    ["Alienware Aurora", "Fertig-PC"],
    ["ASUS ROG / MSI", "Fertig-PC"],
    ["Workstation / Streaming-PC", "Profi"],
  ]),
  kategorie("All-in-One-PC", "Bildschirm und Computer in einem Gehäuse.", [
    ["HP All-in-One", "HP"],
    ["Lenovo IdeaCentre AIO", "Lenovo"],
    ["Dell Inspiron AIO", "Dell"],
    ["Microsoft Surface Studio", "Microsoft"],
    ["Anderer All-in-One", "Einfach anfragen"],
  ]),
  kategorie("Apple Mac", "iMac, Mac mini, Mac Studio und Mac Pro.", [
    ["iMac 24″ (M1–M4)", "Apple Silicon"],
    ["iMac 21.5″ / 27″ (Intel)", "Intel"],
    ["Mac mini", "Kompakt"],
    ["Mac Studio", "Profi"],
    ["Mac Pro", "Profi"],
  ]),
];

export const pcGeraeteAnzahl = pcKategorien.reduce((n, k) => n + k.geraete.length, 0);

/** „Anderer All-in-One“ ist kein Gerät, sondern nur der Anfrage-Knopf. */
export const hatPcPreisseite = (g: PcGeraet): boolean => !g.slug.startsWith("anderer-");

export const pcSeiten = pcKategorien.flatMap((kategorie) =>
  kategorie.geraete.filter(hatPcPreisseite).map((geraet) => ({ kategorie, geraet })),
);

export const findPcGeraet = (katSlug: string, geraetSlug: string) =>
  pcSeiten.find((s) => s.kategorie.slug === katSlug && s.geraet.slug === geraetSlug);

/* ─── Preise ─────────────────────────────────────────────────────── */

export const pcFelder = [
  "display", "netzteil", "grafikkarte", "mainboard", "ssd", "aufruesten",
  "reinigung", "anschluesse", "software", "datenrettung",
] as const;
export type PcFeld = (typeof pcFelder)[number];

/** Welche Reparaturen ein Gerät zeigt – je nach Bauart. */
export function pcFelderFuer(katSlug: string, geraetSlug: string): PcFeld[] {
  if (katSlug === "desktop-buero-pc" || katSlug === "gaming-pc") {
    return ["netzteil", "grafikkarte", "mainboard", "ssd", "aufruesten", "reinigung", "software", "datenrettung"];
  }
  const mitDisplay = katSlug === "all-in-one-pc" || geraetSlug.startsWith("imac");
  return [
    ...(mitDisplay ? (["display"] as PcFeld[]) : []),
    "netzteil", "mainboard", "ssd", "reinigung", "anschluesse", "software", "datenrettung",
  ];
}

/** Zahl = Fixpreis, { ab } = Startpreis, null = auf Anfrage. */
export type PcPreis = number | { ab: number } | null;
export type PcPreise = Record<PcFeld, PcPreis>;

const istPreis = (v: unknown): v is PcPreis =>
  v === null ||
  (typeof v === "number" && Number.isFinite(v) && v > 0) ||
  (typeof v === "object" && v !== null && typeof (v as { ab?: unknown }).ab === "number" && (v as { ab: number }).ab > 0);

/* Beim Bauen prüfen – wie bei MacBook und Laptop. */
const preisTabelle: Record<string, PcPreise> = {};
{
  const datei = preisDatei as { standard: Record<string, unknown>; geraete: Record<string, Record<string, unknown>> };
  for (const f of pcFelder) {
    if (!(f in datei.standard) || !istPreis(datei.standard[f])) {
      throw new Error(`data/pc-preise.json: standard → "${f}" fehlt oder ist ungültig.`);
    }
  }
  const bekannt = new Set(pcSeiten.map(({ kategorie, geraet }) => `${kategorie.slug}/${geraet.slug}`));
  for (const [key, werte] of Object.entries(datei.geraete)) {
    if (!bekannt.has(key)) throw new Error(`data/pc-preise.json: Gerät "${key}" gibt es nicht.`);
    for (const [f, v] of Object.entries(werte)) {
      if (!(pcFelder as readonly string[]).includes(f) || !istPreis(v)) {
        throw new Error(`data/pc-preise.json: ${key} → "${f}" ist ungültig (${JSON.stringify(v)}).`);
      }
    }
  }
  for (const key of Array.from(bekannt)) {
    preisTabelle[key] = { ...datei.standard, ...(datei.geraete[key] ?? {}) } as PcPreise;
  }
}

export const pcPreise = (katSlug: string, geraetSlug: string): PcPreise | undefined =>
  preisTabelle[`${katSlug}/${geraetSlug}`];

/** "CHF 199.–" bzw. "ab CHF 549.–"; null bei „auf Anfrage“. */
export const pcPreisText = (p: PcPreis): string | null =>
  p === null ? null : typeof p === "number" ? `CHF ${p}.–` : `ab CHF ${p.ab}.–`;
