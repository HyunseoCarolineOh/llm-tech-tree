"use client";

import { CATS } from "@/data/categories";

interface Props {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export default function FilterBar({ activeFilter, onFilterChange }: Props) {
  const filters: { key: string; label: string; stroke: string }[] = [
    { key: "all", label: "전체", stroke: "#c9922a" },
    ...Object.entries(CATS).map(([k, v]) => ({
      key: k,
      label: v.label,
      stroke: v.stroke,
    })),
  ];

  return (
    <div
      style={{
        display: "flex",
        gap: 4,
        flexWrap: "wrap",
        padding: "10px 20px",
        background: "#120d04",
        borderBottom: "1px solid #3d2d14",
      }}
    >
      {filters.map((f) => (
        <button
          key={f.key}
          onClick={() => onFilterChange(f.key)}
          style={{
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.06em",
            padding: "6px 14px",
            borderRadius: 3,
            border: `1px solid ${f.stroke}`,
            cursor: "pointer",
            transition: "all 0.2s",
            opacity: activeFilter === f.key ? 1 : 0.65,
            color: f.stroke,
            background: activeFilter === f.key ? "#2a1f0e" : "transparent",
            fontFamily: "'Cinzel', serif",
          }}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
