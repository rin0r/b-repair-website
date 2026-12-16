import type { MetadataRoute } from "next";
import { brandSlugs, modelPageParams } from "@/lib/repairData";
import { alleMacbooks, MACBOOK_PREISSEITEN } from "@/lib/macbookModels";
import { laptopSeiten, LAPTOP_MODELLSEITEN } from "@/lib/laptopMarken";
import { pcSeiten, PC_PREISSEITEN } from "@/lib/pcKategorien";

/* Produktiv-Domain. Bei einem Domainwechsel NEXT_PUBLIC_SITE_URL setzen. */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://b-repair.ch").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { path: "/", priority: 1.0 },
    { path: "/leistungen", priority: 0.8 },
    { path: "/preisliste", priority: 0.8 },
    { path: "/preisrechner", priority: 0.8 },
    { path: "/reparatur/macbook-laptop-pc", priority: 0.9 },
    { path: "/reparatur/macbook", priority: 0.9 },
    { path: "/reparatur/laptop", priority: 0.9 },
    { path: "/reparatur/pc", priority: 0.9 },
    { path: "/kontakt", priority: 0.7 },
    { path: "/impressum", priority: 0.3 },
    { path: "/datenschutz", priority: 0.3 },
  ];

  return [
    ...staticPages.map((p) => ({
      url: `${SITE_URL}${p.path}`,
      changeFrequency: "monthly" as const,
      priority: p.priority,
    })),
    ...brandSlugs.map((brand) => ({
      url: `${SITE_URL}/reparatur/${brand}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...modelPageParams().map(({ brand, model }) => ({
      url: `${SITE_URL}/reparatur/${brand}/${model}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...(MACBOOK_PREISSEITEN ? alleMacbooks : []).map((m) => ({
      url: `${SITE_URL}/reparatur/macbook/${m.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...(LAPTOP_MODELLSEITEN ? laptopSeiten : []).map(({ marke, serie }) => ({
      url: `${SITE_URL}/reparatur/laptop/${marke.slug}/${serie.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...(PC_PREISSEITEN ? pcSeiten : []).map(({ kategorie, geraet }) => ({
      url: `${SITE_URL}/reparatur/pc/${kategorie.slug}/${geraet.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
