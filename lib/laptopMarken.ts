/* ─── Laptop-Marken & Serien ───────────────────────────────────────
   Liste für /reparatur/laptop, nach Marke gegliedert. Pro Marke die
   gängigen Serien – einzelne Modellseiten folgen später. Solange
   LAPTOP_MODELLSEITEN false ist, öffnet ein Klick eine WhatsApp-Anfrage. */

export const LAPTOP_MODELLSEITEN = false;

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
