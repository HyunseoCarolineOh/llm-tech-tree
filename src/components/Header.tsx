import { ERA_BADGES } from "@/data/categories";

export default function Header() {
  return (
    <div
      style={{
        background: "#0f0a04",
        borderBottom: "2px solid var(--gold)",
        padding: "14px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 8,
      }}
    >
      <div
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: "var(--gold3)",
          letterSpacing: "0.12em",
          fontFamily: "'Cinzel', serif",
          textShadow: "0 0 12px #c9922a88",
        }}
      >
        LLM &amp; Agent — Tech Tree
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {ERA_BADGES.map((era) => (
          <div
            key={era.label}
            style={{
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.08em",
              padding: "5px 12px",
              borderRadius: 3,
              border: `1px solid ${era.border}`,
              background: era.bg,
              color: era.color,
              fontFamily: "'Cinzel', serif",
            }}
          >
            {era.label}
          </div>
        ))}
      </div>
    </div>
  );
}
