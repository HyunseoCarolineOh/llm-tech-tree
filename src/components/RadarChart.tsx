"use client";

import { useRef, useEffect } from "react";
import { Paper } from "@/data/papers";
import { CATS, STATS } from "@/data/categories";

interface Props {
  paper: Paper;
}

export default function RadarChart({ paper }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const c = CATS[paper.cat];

  useEffect(() => {
    const rc = canvasRef.current;
    if (!rc) return;
    const rctx = rc.getContext("2d");
    if (!rctx) return;

    const W2 = 260, H2 = 260, cx = 130, cy = 134, R = 95;
    rctx.clearRect(0, 0, W2, H2);

    const vals = STATS.map((s) => paper.stats[s.key as keyof typeof paper.stats] / 100);
    const N = 6;
    const angles = vals.map((_, i) => Math.PI / 2 + i * ((2 * Math.PI) / N) * -1);

    // Grid rings
    [0.25, 0.5, 0.75, 1].forEach((r) => {
      rctx.beginPath();
      angles.forEach((a, i) => {
        const x = cx + Math.cos(a) * R * r;
        const y = cy - Math.sin(a) * R * r;
        i === 0 ? rctx.moveTo(x, y) : rctx.lineTo(x, y);
      });
      rctx.closePath();
      rctx.strokeStyle = r === 1 ? "#3d2d14" : "#2a1f0e";
      rctx.lineWidth = r === 1 ? 1 : 0.5;
      rctx.stroke();
    });

    // Spokes
    angles.forEach((a) => {
      rctx.beginPath();
      rctx.moveTo(cx, cy);
      rctx.lineTo(cx + Math.cos(a) * R, cy - Math.sin(a) * R);
      rctx.strokeStyle = "#2a1f0e";
      rctx.lineWidth = 0.5;
      rctx.stroke();
    });

    // Filled area
    const [sr, sg, sb] = [
      parseInt(c.stroke.slice(1, 3), 16),
      parseInt(c.stroke.slice(3, 5), 16),
      parseInt(c.stroke.slice(5, 7), 16),
    ];
    rctx.beginPath();
    angles.forEach((a, i) => {
      const x = cx + Math.cos(a) * R * vals[i];
      const y = cy - Math.sin(a) * R * vals[i];
      i === 0 ? rctx.moveTo(x, y) : rctx.lineTo(x, y);
    });
    rctx.closePath();
    rctx.fillStyle = `rgba(${sr},${sg},${sb},0.22)`;
    rctx.fill();
    rctx.strokeStyle = c.stroke;
    rctx.lineWidth = 1.5;
    rctx.stroke();

    // Dots
    angles.forEach((a, i) => {
      const x = cx + Math.cos(a) * R * vals[i];
      const y = cy - Math.sin(a) * R * vals[i];
      rctx.beginPath();
      rctx.arc(x, y, 4, 0, Math.PI * 2);
      rctx.fillStyle = c.text;
      rctx.fill();
    });

    // Labels
    rctx.font = "bold 11px 'Cinzel', serif";
    rctx.fillStyle = c.text;
    rctx.textAlign = "center";
    rctx.textBaseline = "middle";
    angles.forEach((a, i) => {
      const lR = R + 18;
      const x = cx + Math.cos(a) * lR;
      const y = cy - Math.sin(a) * lR;
      rctx.fillText(STATS[i].label, x, y);
    });
  }, [paper, c]);

  return (
    <div
      style={{
        width: 280,
        flexShrink: 0,
        borderRight: "1px solid #1e1408",
        padding: 16,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
      }}
    >
      <div
        style={{
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.12em",
          color: "var(--gold)",
          textAlign: "center",
          fontFamily: "'Cinzel', serif",
        }}
      >
        획득 능력치
      </div>
      <canvas ref={canvasRef} width={260} height={260} style={{ display: "block" }} />
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 5, marginTop: 4 }}>
        {STATS.map((s) => {
          const v = paper.stats[s.key as keyof typeof paper.stats];
          return (
            <div key={s.key} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, letterSpacing: "0.04em" }}>
              <span style={{ color: "#8a7040", width: 80, flexShrink: 0, fontFamily: "'Cinzel', serif" }}>{s.label}</span>
              <div style={{ flex: 1, height: 7, background: "#1e1408", borderRadius: 3, overflow: "hidden" }}>
                <div style={{ width: `${v}%`, height: "100%", background: c.stroke, borderRadius: 3, transition: "width 0.4s ease" }} />
              </div>
              <span style={{ color: "#e8b84b", width: 24, textAlign: "right", fontSize: 12, fontFamily: "'Cinzel', serif" }}>{v}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
