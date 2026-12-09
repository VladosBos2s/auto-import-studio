import { CarFront, Lock } from "lucide-react";

export default function StudioCoverPage() {
  return (
    <main
      className="shell-wrap"
      style={{
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 40,
        paddingBottom: 40,
      }}
    >
      <div
        className="card-surface"
        style={{
          maxWidth: 520,
          width: "100%",
          padding: 36,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: "var(--yellow)",
              color: "var(--on-yellow)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            aria-hidden="true"
          >
            <CarFront size={20} />
          </span>
          <span style={{ fontWeight: 700, fontSize: "1.15rem", color: "var(--ink)" }}>
            Auto-Import Web Studio
          </span>
        </div>

        <h1 style={{ fontSize: "1.65rem", fontWeight: 700, lineHeight: 1.2 }}>
          Клієнтський стенд розробки сайтів для автоімпорту
        </h1>

        <p style={{ color: "var(--ink-body)", fontSize: "0.96rem", lineHeight: 1.6, margin: 0 }}>
          На цьому сервері розміщуються індивідуальні прототипи сайтів та калькуляторів розмитнення для наших клієнтів. Щоб переглянути макет вашої компанії, відкрийте персональне посилання, яке надіслав розробник.
        </p>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            paddingTop: 12,
            borderTop: "1px solid var(--border)",
            fontSize: "0.84rem",
            color: "var(--ink-muted)",
          }}
        >
          <Lock size={15} aria-hidden="true" />
          <span>Доступ до проектів за прямим посиланням клієнта</span>
        </div>
      </div>
    </main>
  );
}
