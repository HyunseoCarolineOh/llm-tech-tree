"use client";

import { Paper } from "@/data/papers";
import { CATS } from "@/data/categories";
import RadarChart from "./RadarChart";

interface Props {
  selectedNode: Paper | null;
}

export default function InfoPanel({ selectedNode }: Props) {
  if (!selectedNode) {
    return (
      <div
        style={{
          background: "#0a0703",
          borderTop: "2px solid var(--gold)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 160,
          color: "#8a7040",
          fontSize: 11,
          letterSpacing: "0.08em",
          fontFamily: "'Cinzel', serif",
        }}
      >
        노드를 클릭하면 논문 정보와 능력치가 표시됩니다
      </div>
    );
  }

  const n = selectedNode;
  const c = CATS[n.cat];

  const sections = [
    { label: "핵심 내용", text: n.summary, highlight: true },
    { label: "역사적 의미", text: n.significance, highlight: false },
    { label: "이후 영향 & 파생 연구", text: n.impact, highlight: false },
    { label: "학계·산업계 평가", text: n.reception, highlight: false },
  ];

  return (
    <div style={{ background: "#0a0703", borderTop: "2px solid var(--gold)" }}>
      {/* Top: Icon + Name + Tags */}
      <div
        style={{
          display: "flex",
          gap: 14,
          padding: "12px 16px 10px",
          borderBottom: "1px solid #1e1408",
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 4,
            border: `1px solid ${c.stroke}`,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 24,
            background: c.fill,
            color: c.text,
          }}
        >
          {c.icon}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: c.text,
              marginBottom: 3,
              lineHeight: 1.3,
              fontFamily: "'Cinzel', serif",
            }}
          >
            {n.title}
          </div>
          <div
            style={{
              fontSize: 10,
              color: c.stroke,
              letterSpacing: "0.04em",
              marginBottom: 5,
              fontFamily: "'Cinzel', serif",
            }}
          >
            {n.authors} · {n.year} · {c.label}
          </div>
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
            {n.tags.map((t) => (
              <span
                key={t}
                style={{
                  fontSize: 9,
                  padding: "2px 7px",
                  borderRadius: 2,
                  border: `1px solid ${c.stroke}`,
                  background: c.fill,
                  color: c.text,
                  letterSpacing: "0.03em",
                  fontFamily: "'Cinzel', serif",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main: Radar + Text Sections */}
      <div
        style={{
          display: "flex",
          gap: 0,
          borderBottom: "1px solid #1e1408",
        }}
      >
        <RadarChart paper={n} />
        <div
          style={{
            flex: 1,
            minWidth: 0,
            padding: "12px 14px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "8px 14px",
          }}
        >
          {sections.map((s) => (
            <div
              key={s.label}
              style={{ display: "flex", flexDirection: "column", gap: 3 }}
            >
              <div
                style={{
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  borderBottom: "1px solid #2a1f0e",
                  paddingBottom: 2,
                  marginBottom: 2,
                  textTransform: "uppercase",
                  color: c.stroke,
                  fontFamily: "'Cinzel', serif",
                }}
              >
                {s.label}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: s.highlight ? "#e8d090" : "#c8b080",
                  lineHeight: 1.58,
                  fontFamily: "Georgia, serif",
                }}
              >
                {s.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer: Link */}
      {n.link && (
        <div
          style={{
            padding: "8px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
          }}
        >
          <a
            href={n.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: 10,
              color: "#e8b84b",
              letterSpacing: "0.05em",
              border: "1px solid var(--gold)",
              padding: "4px 12px",
              borderRadius: 2,
              background: "transparent",
              textDecoration: "none",
              fontFamily: "'Cinzel', serif",
            }}
          >
            논문 원본 열람 →
          </a>
        </div>
      )}
    </div>
  );
}
