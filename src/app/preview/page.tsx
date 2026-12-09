import { AutoImportLanding } from "@/components/AutoImportLanding";
import {
  type AgencyBrandConfig,
  type DestCountry,
  type Lang,
  type SourceMarket,
} from "@/lib/importPresets";

interface PreviewPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function pickStr(val: string | string[] | undefined, fallback: string): string {
  if (Array.isArray(val)) return val[0] || fallback;
  return val || fallback;
}

export default async function PreviewPage({ searchParams }: PreviewPageProps) {
  const sp = await searchParams;
  const name = pickStr(sp.name, "Auto Import PL");
  const city = pickStr(sp.city, "Warszawa");
  const phone = pickStr(sp.phone, "+48 500 000 000");
  const wa = pickStr(sp.wa, phone.replace(/\D/g, "") || "48500000000");
  const tg = pickStr(sp.tg, "auto_import_pl");
  const ig = pickStr(sp.ig, "auto_import_pl");

  const rawOrigin = pickStr(sp.origin, "usa");
  const defaultOrigin: SourceMarket =
    rawOrigin === "eu" || rawOrigin === "kr" ? rawOrigin : "usa";

  const rawDest = pickStr(sp.dest, "pl");
  const defaultDest: DestCountry = rawDest === "ua" ? "ua" : "pl";

  const rawLang = pickStr(sp.lang, "ua");
  const defaultLang: Lang =
    rawLang === "ru" || rawLang === "pl" ? rawLang : "ua";

  const customBrand: AgencyBrandConfig = {
    slug: "preview",
    name,
    city,
    phone,
    whatsapp: wa,
    telegram: tg,
    instagram: ig,
    defaultOrigin,
    defaultDest,
    defaultLang,
    marketsTag: {
      ua:
        defaultOrigin === "eu"
          ? "Підбір та пригон перевірених авто з Європи під ключ"
          : "Пригон та підбір авто зі США, Європи та Кореї під ключ",
      ru:
        defaultOrigin === "eu"
          ? "Подбор и пригон проверенных авто из Европы под ключ"
          : "Пригон и подбор авто из США, Европы и Кореи под ключ",
      pl:
        defaultOrigin === "eu"
          ? "Dobór i import sprawdzonych aut z Europy pod klucz"
          : "Import oraz dobór aut z USA, Europy i Korei pod klucz",
    },
  };

  return <AutoImportLanding brand={customBrand} />;
}
