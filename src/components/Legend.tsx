import { CATS } from "@/data/categories";

export default function Legend() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "6px 14px",
        padding: "8px 16px",
        background: "#0f0a04",
        borderTop: "1px solid #3d2d14",
      }}
    >
      {Object.entries(CATS).map(([k, v]) => (
        <div
          key={k}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            fontSize: 9,
            letterSpacing: "0.05em",
            fontFamily: "'Cinzel', serif",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 2,
              border: `1px solid ${v.stroke}`,
              background: v.fill,
              flexShrink: 0,
            }}
          />
          <span style={{ color: v.stroke }}>{v.label}</span>
        </div>
      ))}
    </div>
  );
}
