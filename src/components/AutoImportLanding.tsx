"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  CarFront,
  CheckCircle2,
  FileCheck2,
  FileText,
  Gauge,
  Gavel,
  KeyRound,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  Scale,
  Send,
  ShieldCheck,
  Sun,
  Truck,
  Wrench,
} from "lucide-react";
import {
  type AgencyBrandConfig,
  CASE_VEHICLES,
  COPY,
  type DestCountry,
  type EngineCategory,
  type Lang,
  type SourceMarket,
  calculateTurnkeyImport,
} from "@/lib/importPresets";
import "./AutoImportLanding.css";

interface AutoImportLandingProps {
  brand: AgencyBrandConfig;
}

const QUICK_PRICES = [8000, 12500, 18000, 26000, 38000] as const;
const LANGS: Lang[] = ["ua", "ru", "pl"];
const STEP_ICONS = [FileText, ShieldCheck, Gavel, Truck, Scale, KeyRound] as const;

const HERO_PILLARS: Record<Lang, { val: string; label: string }[]> = {
  ua: [
    { val: "100%", label: "перевірка Carfax та ЛФП до викупу" },
    { val: "~22%", label: "середня вигода відносно Otomoto" },
    { val: "Договір", label: "фіксація бюджету під ключ" },
  ],
  ru: [
    { val: "100%", label: "проверка Carfax и ЛКП до выкупа" },
    { val: "~22%", label: "средняя выгода относительно Otomoto" },
    { val: "Договор", label: "фиксация бюджета под ключ" },
  ],
  pl: [
    { val: "100%", label: "raport Carfax i pomiar lakieru" },
    { val: "~22%", label: "średnia korzyść względem Otomoto" },
    { val: "Umowa", label: "gwarancja budżetu pod klucz" },
  ],
};

const BAR_LEGEND: Record<Lang, { car: string; ship: string; tax: string }> = {
  ua: { car: "Авто", ship: "Логістика", tax: "Митниця й акциз" },
  ru: { car: "Авто", ship: "Логистика", tax: "Таможня и акциз" },
  pl: { car: "Auto", ship: "Transport", tax: "Cło i akcyza" },
};

function formatMoney(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function useAnimatedNumber(target: number, duration = 320): number {
  const [display, setDisplay] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    const start = currentRef.current;
    const diff = target - start;
    if (diff === 0) return;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(start + diff * eased);
      currentRef.current = next;
      setDisplay(next);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return display;
}

function RevealBlock({
  children,
  delayMs = 0,
}: {
  children: ReactNode;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<"ready" | "pending" | "in">("ready");

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const rect = node.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.95) {
      setPhase("in");
      return;
    }

    setPhase("pending");
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPhase("in");
          obs.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const cls =
    phase === "pending"
      ? "ai-reveal-pending"
      : phase === "in"
        ? "ai-reveal-in"
        : "ai-reveal";

  return (
    <div
      ref={ref}
      className={cls}
      style={delayMs && phase === "in" ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export function AutoImportLanding({ brand }: AutoImportLandingProps) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [lang, setLang] = useState<Lang>(brand.defaultLang);
  const [origin, setOrigin] = useState<SourceMarket>(brand.defaultOrigin);
  const [currency, setCurrency] = useState<"usd" | "eur">(
    brand.defaultOrigin === "eu" ? "eur" : "usd"
  );
  const [dest, setDest] = useState<DestCountry>(brand.defaultDest);
  const [engine, setEngine] = useState<EngineCategory>("under2");
  const [lotPriceStr, setLotPriceStr] = useState<string>("12500");

  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [desiredModel, setDesiredModel] = useState("");
  const [budget, setBudget] = useState<string>("22000");
 
  const [isLeadReady, setIsLeadReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("auto_import_theme");
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("auto_import_theme", next);
  };

  const parsedLotPrice = Number(lotPriceStr.replace(/\D/g, "")) || 0;

  const c = COPY[lang];
  const pillars = HERO_PILLARS[lang];
  const legend = BAR_LEGEND[lang];
  const calc = calculateTurnkeyImport({
    inputPrice: parsedLotPrice,
    currency,
    origin,
    dest,
    engine,
  });

  const animatedTotal = useAnimatedNumber(calc.totalDisplay);
  const animatedPln = useAnimatedNumber(calc.totalPln);
  const animatedSaving = useAnimatedNumber(calc.estimatedMarketSavingDisplay);

  const totalBase = Math.max(1, calc.totalDisplay);
  const carPct = Math.round(((calc.vehicleEur + calc.auctionFeeEur) / totalBase) * 100);
  const shipPct = Math.round(((calc.logisticsEur + calc.agencyFeeEur) / totalBase) * 100);
  const taxPct = Math.max(4, 100 - carPct - shipPct);

  const handleOriginChange = (nextOrigin: SourceMarket) => {
    setOrigin(nextOrigin);
    setCurrency(nextOrigin === "eu" ? "eur" : "usd");
  };

  const handleTransferCalcToLead = () => {
    setBudget(String(calc.totalEur));
    const el = document.getElementById("lead-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLeadReady(true);
  };

  const sym = calc.currencySymbol;

  const composedMessage = encodeURIComponent(
    `[${brand.name}] Запит на підбір авто:\n` +
      `Ім'я: ${clientName || "-"}\n` +
      `Контакт: ${clientPhone || "-"}\n` +
      `Модель: ${desiredModel || "-"}\n` +
      `Бюджет під ключ: €${budget}\n` +
      `Напрямок: ${origin.toUpperCase()} -> ${dest.toUpperCase()}`
  );

  const whatsappUrl = `https://wa.me/${brand.whatsapp.replace(/\D/g, "")}?text=${composedMessage}`;
  const telegramUrl = `https://t.me/${brand.telegram.replace(/^@/, "")}`;

  return (
    <div className="ai-page">
      {/* Sticky Header with Language + Light/Dark Switcher (Zero 01..04 prefixes!) */}
      <header className="ai-header">
        <div className="shell-wrap ai-header-inner">
          <a href="#top" className="ai-brand">
            <span className="ai-brand-mark" aria-hidden="true">
              <CarFront size={19} />
            </span>
            <span className="ai-brand-name">{brand.name}</span>
            <span className="ai-brand-city">{brand.city}</span>
          </a>

          <nav className="ai-nav" aria-label="Primary">
            <a href="#calculator" className="ai-nav-link">
              {c.navCalc}
            </a>
            <a href="#cases" className="ai-nav-link">
              {c.navCases}
            </a>
            <a href="#steps" className="ai-nav-link">
              {c.navSteps}
            </a>
            <a href="#inspection" className="ai-nav-link">
              {c.navInspect}
            </a>
          </nav>

          <div className="ai-header-controls">
            <div className="ai-lang-group" role="group" aria-label="Language">
              {LANGS.map((l) => (
                <button
                  key={l}
                  type="button"
                  aria-pressed={lang === l}
                  className={`ai-lang-btn num-tabular ${
                    lang === l ? "ai-lang-btn-active" : ""
                  }`}
                  onClick={() => setLang(l)}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="ai-theme-btn"
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Світла тема" : "Темна тема"}
            >
              {theme === "dark" ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>

            <a href="#lead-form" className="btn-signal ai-header-cta">
              <span>{c.navCta}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="ai-hero">
          <div className="shell-wrap ai-hero-grid">
            <div className="ai-hero-copy">
              <span className="ai-market-tag">{brand.marketsTag[lang]}</span>
              <h1 className="ai-hero-title">{c.heroTitle}</h1>
              <p className="ai-hero-sub">{c.heroSubtitle}</p>

              <div className="ai-hero-actions">
                <a href="#calculator" className="btn-signal">
                  <span>{c.heroPrimary}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a href="#cases" className="btn-secondary">
                  <span>{c.heroSecondary}</span>
                </a>
              </div>

              <div className="ai-hero-pillars">
                {pillars.map((p) => (
                  <div key={p.label} className="ai-pillar">
                    <span className="ai-pillar-val num-tabular">{p.val}</span>
                    <span className="ai-pillar-label">{p.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="ai-hero-visual-stage">
              <div className="ai-hero-glow" aria-hidden="true" />
              <div className="ai-hero-visual-wrap">
                <div className="ai-hero-photo">
                  <img
                    src="/images/hero-audi.jpg"
                    alt="Imported US-specification coupe delivered for European registration"
                    className="ai-hero-img"
                  />
                </div>
                <div className="ai-hero-caption-bar">
                  <span className="ai-hero-caption-title">
                    {brand.city}, {brand.phone}
                  </span>
                  <span className="ai-hero-caption-save num-tabular">
                    {c.savedLabel} ~22%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Rounded Warm-Yellow Calculator Showcase Island */}
        <section id="calculator" className="ai-section">
          <div className="shell-wrap">
            <RevealBlock>
              <div className="ai-yellow-island">
                <div className="ai-yellow-head">
                  <h2 className="ai-yellow-title">{c.calcHeading}</h2>
                  <p className="ai-yellow-sub">{c.calcSub}</p>
                </div>

                <div className="ai-workbench">
                  <div className="ai-calc-controls">
                    {/* Direct Numeric Vehicle Price Input + USD/EUR Switch */}
                    <div className="ai-control-group">
                      <label htmlFor="lot-price-input" className="ai-label">
                        {c.lotPriceLabel}
                      </label>

                      <div className="ai-price-input-row">
                        <div className="ai-price-input-wrap">
                          <span className="ai-currency-prefix num-tabular" aria-hidden="true">
                            {sym}
                          </span>
                          <input
                            id="lot-price-input"
                            type="text"
                            inputMode="numeric"
                            value={lotPriceStr}
                            onChange={(e) => {
                              const digits = e.target.value.replace(/\D/g, "").slice(0, 6);
                              setLotPriceStr(digits);
                            }}
                            placeholder="12500"
                            className="ai-price-input num-tabular"
                          />
                        </div>

                        <div className="ai-curr-switch" role="group" aria-label="Currency">
                          <button
                            type="button"
                            aria-pressed={currency === "usd"}
                            className={`ai-curr-btn num-tabular ${
                              currency === "usd" ? "ai-curr-btn-active" : ""
                            }`}
                            onClick={() => setCurrency("usd")}
                          >
                            USD $
                          </button>
                          <button
                            type="button"
                            aria-pressed={currency === "eur"}
                            className={`ai-curr-btn num-tabular ${
                              currency === "eur" ? "ai-curr-btn-active" : ""
                            }`}
                            onClick={() => setCurrency("eur")}
                          >
                            EUR €
                          </button>
                        </div>
                      </div>

                      <p className="ai-price-hint">{c.lotPriceHint}</p>

                      <div className="ai-chip-row">
                        {QUICK_PRICES.map((p) => (
                          <button
                            key={p}
                            type="button"
                            className={`ai-chip num-tabular ${
                              parsedLotPrice === p ? "ai-chip-active" : ""
                            }`}
                            onClick={() => setLotPriceStr(String(p))}
                          >
                            {sym}
                            {formatMoney(p)}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Origin Market */}
                    <div className="ai-control-group">
                      <span className="ai-label">{c.originLabel}</span>
                      <div className="ai-seg-three" role="group" aria-label={c.originLabel}>
                        {(
                          [
                            { id: "usa", label: c.originUsa },
                            { id: "eu", label: c.originEu },
                            { id: "kr", label: c.originKr },
                          ] as const
                        ).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            aria-pressed={origin === item.id}
                            className={`ai-seg-btn ${
                              origin === item.id ? "ai-seg-btn-active" : ""
                            }`}
                            onClick={() => handleOriginChange(item.id)}
                          >
                            <span>{item.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Destination Country */}
                    <div className="ai-control-group">
                      <span className="ai-label">{c.destLabel}</span>
                      <div className="ai-seg-two" role="group" aria-label={c.destLabel}>
                        {(
                          [
                            { id: "pl", label: c.destPl },
                            { id: "ua", label: c.destUa },
                          ] as const
                        ).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            aria-pressed={dest === item.id}
                            className={`ai-seg-btn ${
                              dest === item.id ? "ai-seg-btn-active" : ""
                            }`}
                            onClick={() => setDest(item.id)}
                          >
                            <span>{item.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Engine Category */}
                    <div className="ai-control-group">
                      <span className="ai-label">{c.engineLabel}</span>
                      <div className="ai-seg-two" role="group" aria-label={c.engineLabel}>
                        {(
                          [
                            { id: "under2", label: c.engUnder2 },
                            { id: "over2", label: c.engOver2 },
                            { id: "hybrid", label: c.engHybrid },
                            { id: "ev", label: c.engEv },
                          ] as const
                        ).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            aria-pressed={engine === item.id}
                            className={`ai-seg-btn ${
                              engine === item.id ? "ai-seg-btn-active" : ""
                            }`}
                            onClick={() => setEngine(item.id)}
                          >
                            <span>{item.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Animated Cost Breakdown Receipt */}
                  <div className="ai-calc-ledger">
                    <div className="ai-cost-bar-wrap">
                      <div className="ai-cost-bar" aria-hidden="true">
                        <div className="ai-cost-seg-car" style={{ width: `${carPct}%` }} />
                        <div className="ai-cost-seg-ship" style={{ width: `${shipPct}%` }} />
                        <div className="ai-cost-seg-tax" style={{ width: `${taxPct}%` }} />
                      </div>
                      <div className="ai-cost-legend num-tabular">
                        <span className="ai-legend-item">
                          <span
                            className="ai-legend-swatch"
                            style={{ backgroundColor: "var(--yellow)" }}
                          />
                          {legend.car} {carPct}%
                        </span>
                        <span className="ai-legend-item">
                          <span
                            className="ai-legend-swatch"
                            style={{ backgroundColor: "#6396f2" }}
                          />
                          {legend.ship} {shipPct}%
                        </span>
                        <span className="ai-legend-item">
                          <span
                            className="ai-legend-swatch"
                            style={{ backgroundColor: "#4cc382" }}
                          />
                          {legend.tax} {taxPct}%
                        </span>
                      </div>
                    </div>

                    <div className="ai-ledger-rows">
                      <div className="ai-ledger-row">
                        <span className="ai-ledger-key">{c.rowLot}</span>
                        <span className="ai-ledger-val num-tabular">
                          {sym}
                          {formatMoney(calc.vehicleEur)}
                        </span>
                      </div>
                      <div className="ai-ledger-row">
                        <span className="ai-ledger-key">{c.rowAuction}</span>
                        <span className="ai-ledger-val num-tabular">
                          {sym}
                          {formatMoney(calc.auctionFeeEur)}
                        </span>
                      </div>
                      <div className="ai-ledger-row">
                        <span className="ai-ledger-key">{c.rowLogistics}</span>
                        <span className="ai-ledger-val num-tabular">
                          {sym}
                          {formatMoney(calc.logisticsEur)}
                        </span>
                      </div>
                      <div className="ai-ledger-row">
                        <span className="ai-ledger-key">{c.rowCustoms}</span>
                        <span className="ai-ledger-val num-tabular">
                          {sym}
                          {formatMoney(calc.customsDutyVatEur)}
                        </span>
                      </div>
                      <div className="ai-ledger-row">
                        <span className="ai-ledger-key">
                          {c.rowExcise} ({calc.exciseRateLabel})
                        </span>
                        <span className="ai-ledger-val num-tabular">
                          {sym}
                          {formatMoney(calc.exciseTaxEur)}
                        </span>
                      </div>
                      <div className="ai-ledger-row">
                        <span className="ai-ledger-key">{c.rowAgency}</span>
                        <span className="ai-ledger-val num-tabular">
                          {sym}
                          {formatMoney(calc.agencyFeeEur)}
                        </span>
                      </div>
                    </div>

                    <div className="ai-total-block">
                      <span className="ai-total-label">{c.totalTurnkey}</span>
                      <div className="ai-total-eur num-tabular">
                        {sym}
                        {formatMoney(animatedTotal)}
                      </div>
                      <div className="ai-total-pln num-tabular">
                        {dest === 'pl' ?  `≈ ${formatMoney(animatedPln)} PLN `:  ``}
                      </div>
                    </div>

                    <div className="ai-saving-banner num-tabular">
                      <CheckCircle2 size={17} aria-hidden="true" />
                      <span>
                        {c.savingBadge} {sym}
                        {formatMoney(animatedSaving)}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="btn-signal"
                      onClick={handleTransferCalcToLead}
                    >
                      <span>{c.sendCalcBtn}</span>
                      <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </RevealBlock>
          </div>
        </section>

        {/* Imported Car Cases & Otomoto Price Comparison */}
        <section id="cases" className="ai-section">
          <div className="shell-wrap">
            <RevealBlock>
              <div className="ai-section-head">
                <h2 className="ai-section-title">{c.casesHeading}</h2>
                <p className="ai-section-sub">{c.casesSub}</p>
              </div>
            </RevealBlock>

            <div className="ai-cases-grid">
              {CASE_VEHICLES.map((car, idx) => {
                const savedEur = car.marketPlEur - car.turnkeyEur;
                return (
                  <RevealBlock key={car.id} delayMs={idx * 70}>
                    <article className="ai-case-card">
                      <div className="ai-case-photo">
                        <img
                          src={car.image}
                          alt={`${car.model} ${car.year}`}
                          className="ai-case-img"
                          loading="lazy"
                        />
                        <span className="ai-origin-tag num-tabular">
                          {car.originCode} / {car.year}
                        </span>
                      </div>

                      <div className="ai-case-body">
                        <div className="ai-case-head">
                          <h3 className="ai-case-title">{car.model}</h3>
                          <span className="ai-case-engine num-tabular">{car.engine}</span>
                        </div>

                        <p className="ai-case-spec">{car.spec[lang]}</p>

                        <div className="ai-price-compare">
                          <div className="ai-price-col">
                            <span className="ai-price-caption">{c.turnkeyLabel}</span>
                            <span className="ai-price-turnkey num-tabular">
                              €{formatMoney(car.turnkeyEur)}
                            </span>
                          </div>
                          <div className="ai-price-col">
                            <span className="ai-price-caption">{dest === 'pl' ? c.marketLabel : c.UkrmarketLabel}</span>
                            <span className="ai-price-market num-tabular">
                              €{formatMoney(car.marketPlEur)}
                            </span>
                          </div>
                          <div className="ai-price-col">
                            <span className="ai-price-caption">{c.savedLabel}</span>
                            <span className="ai-price-saved num-tabular">
                              -€{formatMoney(savedEur)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  </RevealBlock>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6-Step Turnkey Process (Clean Icon Badges, Zero 01..06 Numbers!) */}
        <section id="steps" className="ai-section-alt">
          <div className="shell-wrap">
            <RevealBlock>
              <div className="ai-section-head">
                <h2 className="ai-section-title">{c.stepsHeading}</h2>
              </div>
            </RevealBlock>

            <div className="ai-steps-grid">
              {c.steps.map((step, idx) => {
                const StepIcon = STEP_ICONS[idx] ?? FileText;
                return (
                  <RevealBlock key={step.title} delayMs={idx * 60}>
                    <article className="ai-step-card">
                      <span className="ai-step-icon" aria-hidden="true">
                        <StepIcon size={20} />
                      </span>
                      <h3 className="ai-step-title">{step.title}</h3>
                      <p className="ai-step-text">{step.text}</p>
                    </article>
                  </RevealBlock>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3-Stage Diagnostic Verification */}
        <section id="inspection" className="ai-section">
          <div className="shell-wrap ai-inspect-split">
            <RevealBlock>
              <div className="ai-inspect-photo">
                <img
                  src="/images/inspection.jpg"
                  alt="Mechanical engine inspection before vehicle purchase"
                  className="ai-inspect-img"
                  loading="lazy"
                />
              </div>
            </RevealBlock>

            <RevealBlock delayMs={90}>
              <div>
                <div className="ai-section-head">
                  <h2 className="ai-section-title">{c.inspectHeading}</h2>
                </div>

                <div className="ai-inspect-list">
                  {c.inspectPoints.map((pt, idx) => {
                    const Icon = idx === 0 ? FileCheck2 : idx === 1 ? Gauge : Wrench;
                    return (
                      <div key={pt.title} className="ai-inspect-card">
                        <span className="ai-inspect-icon" aria-hidden="true">
                          <Icon size={19} />
                        </span>
                        <div>
                          <h3 className="ai-inspect-row-title">{pt.title}</h3>
                          <p className="ai-inspect-row-text">{pt.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </RevealBlock>
          </div>
        </section>

        {/* Pre-Qualified Lead Form -> Instant WhatsApp / Telegram */}
        <section id="lead-form" className="ai-section-alt">
          <div className="shell-wrap ai-lead-grid">
            <RevealBlock>
              <div>
                <h2 className="ai-section-title">{c.leadHeading}</h2>
                <p className="ai-section-sub" style={{ marginTop: 12 }}>
                  {c.leadSub}
                </p>

                <div className="ai-contact-list">
                  <a
                    href={`tel:${brand.phone.replace(/\s+/g, "")}`}
                    className="ai-contact-line"
                  >
                    <Phone size={18} aria-hidden="true" />
                    <span className="num-tabular">{brand.phone}</span>
                  </a>
                  <span className="ai-contact-line">
                    <MapPin size={18} aria-hidden="true" />
                    <span>{brand.city}</span>
                  </span>
                
                </div>
              </div>
            </RevealBlock>
         
        
            <RevealBlock delayMs={90}>
              <div className="ai-form-panel">
                {!isLeadReady ? (
                  <form onSubmit={handleLeadSubmit} className="ai-sent-panel">
                    <div className="ai-form-two">
                      <div className="ai-field-wrap">
                        <label htmlFor="lead-name" className="ai-field-label">
                          {c.fieldName}
                        </label>
                        <input
                          id="lead-name"
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          className="input-field"
                        />
                      </div>

                      <div className="ai-field-wrap">
                        <label htmlFor="lead-phone" className="ai-field-label">
                          {c.fieldPhone}
                        </label>
                        <input
                          id="lead-phone"
                          type="tel"
                          required
                          placeholder={dest === 'pl' ? '+48 ...' : '+ 38 ...'} // СЮДА
                          value={clientPhone}
                          maxLength={13}
                          onChange={(e) => setClientPhone(e.target.value)}
                          className="input-field num-tabular"
                        />
                      </div>
                    </div>

                    <div className="ai-field-wrap">
                      <label htmlFor="lead-model" className="ai-field-label">
                        {c.fieldModel}
                      </label>
                      <input
                        id="lead-model"
                        type="text"
                        placeholder={c.fieldModelPh}
                        value={desiredModel}
                        onChange={(e) => setDesiredModel(e.target.value)}
                        className="input-field"
                      />
                    </div>

                    <div className="ai-field-wrap">
                      <label htmlFor="lead-budget" className="ai-field-label">
                        {currency === "eur" ? c.fieldBudget : c.fieldBudgetUSD}
                      </label>
                      <input
                        id="lead-budget"
                        type="number"
                        min={4000}
                        max={2000000}
                        step={500}
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="input-field num-tabular"
                      />
                    </div>

                    <button type="submit" className="btn-signal">
                      <span>{c.submitLead}</span>
                      <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  </form>
                ) : (
                  <div className="ai-sent-panel">
                    <h3 className="ai-case-title">{c.sentTitle}</h3>
                    <p className="ai-section-sub">{c.sentSub}</p>

                    <div className="ai-messenger-row">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-signal"
                      >
                        <MessageCircle size={17} aria-hidden="true" />
                        <span>{c.openWa}</span>
                      </a>
                      <a
                        href={telegramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                      >
                        <Send size={16} aria-hidden="true" />
                        <span>{c.openTg}</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </RevealBlock>
          </div>
        </section>
      </main>

      <footer className="ai-footer">
        <div className="shell-wrap ai-footer-inner">
          <span className="ai-brand-name">{brand.name}</span>
          <span className="ai-footer-note">{c.footerCredits}</span>
        </div>
      </footer>
    </div>
  );
}
