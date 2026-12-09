"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import type { DestCountry, Lang, SourceMarket } from "@/lib/importPresets";

export default function GeneratorHomePage() {
  const [name, setName] = useState("VSM Auto");
  const [city, setCity] = useState("Kraków");
  const [phone, setPhone] = useState("+48 696 216 359");
  const [tg, setTg] = useState("vsm_auto");
  const [origin, setOrigin] = useState<SourceMarket>("usa");
  const [dest, setDest] = useState<DestCountry>("pl");
  const [lang, setLang] = useState<Lang>("ua");
  const [copied, setCopied] = useState(false);

  const query = new URLSearchParams({
    name,
    city,
    phone,
    wa: phone.replace(/\D/g, ""),
    tg: tg.replace(/^@/, ""),
    origin,
    dest,
    lang,
  }).toString();

  const relativePreviewUrl = `/preview?${query}`;

  const handleCopy = async () => {
    const fullUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}${relativePreviewUrl}`
        : relativePreviewUrl;
    await navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="shell-wrap" style={{ paddingTop: 48, paddingBottom: 72 }}>
      <div style={{ maxWidth: 760, margin: "0 auto", display: "flex", flexDirection: "column", gap: 32 }}>
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 8, color: "var(--ink)" }}>
            Auto-Import Demo Generator
          </h1>
          <p style={{ color: "var(--ink-body)" }}>
            Готові персональні демо під автопідбір і пригон авто (США / ЄС / Корея) з калькулятором акцизу Польщі та митниці України.
          </p>
        </div>

        {/* Ready Presets */}
        <section className="card-surface" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 14 }}>
          <h2 style={{ fontSize: "1.12rem", fontWeight: 600, color: "var(--ink)" }}>Готові сторінки для відправки</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
            <Link href="/vsm-auto" className="btn-secondary" style={{ justifyContent: "space-between" }}>
              <span>VSM Auto (Kraków, UA)</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/das-auto" className="btn-secondary" style={{ justifyContent: "space-between" }}>
              <span>DAS Auto Group (EU, RU)</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 10-Second Custom URL Builder */}
        <section className="card-surface" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 18 }}>
          <h2 style={{ fontSize: "1.12rem", fontWeight: 600, color: "var(--ink)" }}>Згенерувати посилання під нового клієнта за 10 секунд</h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="gen-name" style={{ fontSize: "0.86rem", color: "var(--ink)" }}>Назва компанії</label>
              <input id="gen-name" className="input-field" value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="gen-city" style={{ fontSize: "0.86rem", color: "var(--ink)" }}>Місто</label>
              <input id="gen-city" className="input-field" value={city} onChange={(e) => setCity(e.target.value)} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="gen-phone" style={{ fontSize: "0.86rem", color: "var(--ink)" }}>Телефон / WhatsApp</label>
              <input id="gen-phone" className="input-field num-tabular" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="gen-tg" style={{ fontSize: "0.86rem", color: "var(--ink)" }}>Нік у Telegram</label>
              <input id="gen-tg" className="input-field" value={tg} onChange={(e) => setTg(e.target.value)} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="gen-origin" style={{ fontSize: "0.86rem", color: "var(--ink)" }}>Основний напрямок</label>
              <select
                id="gen-origin"
                className="input-field"
                value={origin}
                onChange={(e) => setOrigin(e.target.value as SourceMarket)}
              >
                <option value="usa">США (Copart / IAAI)</option>
                <option value="eu">Європа (DE / NL)</option>
                <option value="kr">Корея (Encar)</option>
              </select>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="gen-dest" style={{ fontSize: "0.86rem", color: "var(--ink)" }}>Країна доставки за замовчуванням</label>
              <select
                id="gen-dest"
                className="input-field"
                value={dest}
                onChange={(e) => setDest(e.target.value as DestCountry)}
              >
                <option value="pl">Польща (Акциз PL)</option>
                <option value="ua">Україна (Мито + ПДВ)</option>
              </select>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="gen-lang" style={{ fontSize: "0.86rem", color: "var(--ink)" }}>Стартова мова</label>
              <select
                id="gen-lang"
                className="input-field"
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
              >
                <option value="ua">Українська (UA)</option>
                <option value="ru">Русский (RU)</option>
                <option value="pl">Polski (PL)</option>
              </select>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 6 }}>
            <button type="button" onClick={handleCopy} className="btn-signal">
              {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
              <span>{copied ? "Посилання скопійовано" : "Скопіювати посилання клієнту"}</span>
            </button>

            <Link href={relativePreviewUrl} className="btn-secondary">
              <span>Відкрити прев&apos;ю</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
