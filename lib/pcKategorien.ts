/* ─── PC-Kategorien ────────────────────────────────────────────────
   Liste für /reparatur/pc, nach Bauart gegliedert (bei PCs zählt die
   Bauart mehr als die Marke). Preisseiten folgen später: solange
   PC_PREISSEITEN false ist, öffnet ein Klick eine WhatsApp-Anfrage. */

export const PC_PREISSEITEN = false;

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
