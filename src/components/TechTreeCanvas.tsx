"use client";

import { useRef, useEffect, useCallback } from "react";
import { Paper } from "@/data/papers";
import { CATS, ERA_BANDS } from "@/data/categories";
import { edges } from "@/data/edges";

const COLS = 10;
const NW = 148;
const NH = 66;
const HGAP = 32;
const VGAP = 48;
const ROWS = 11;
const W = COLS * (NW + HGAP) + 80;
const H = ROWS * (NH + VGAP) + 100;

function hexToRgb(h: string): [number, number, number] {
  return [
    parseInt(h.slice(1, 3), 16),
    parseInt(h.slice(3, 5), 16),
    parseInt(h.slice(5, 7), 16),
  ];
}

interface Props {
  papers: Paper[];
  activeFilter: string;
  selectedNode: Paper | null;
  onSelectNode: (node: Paper) => void;
}

export default function TechTreeCanvas({
  papers,
  activeFilter,
  selectedNode,
  onSelectNode,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodeMapRef = useRef<Record<string, Paper>>({});

  // Compute positions once
  useEffect(() => {
    const map: Record<string, Paper> = {};
    papers.forEach((n) => {
      n.cx = 40 + n.col * (NW + HGAP) + NW / 2;
      n.cy = 70 + n.row * (NH + VGAP) + NH / 2;
      map[n.id] = n;
    });
    nodeMapRef.current = map;
  }, [papers]);

  const draw = useCallback(() => {
    const can = canvasRef.current;
    if (!can) return;
    const ctx = can.getContext("2d");
    if (!ctx) return;
    const nodeMap = nodeMapRef.current;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#1a1208";
    ctx.fillRect(0, 0, W, H);

    // Hex grid background
    for (let c = 0; c < COLS; c++) {
      for (let r = 0; r < ROWS; r++) {
        const x = 40 + c * (NW + HGAP) + NW / 2;
        const y = 70 + r * (NH + VGAP) + NH / 2;
        ctx.save();
        ctx.globalAlpha = 0.04;
        ctx.strokeStyle = "#c9922a";
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI / 180) * (60 * i - 30);
          const r2 = 28;
          i === 0
            ? ctx.moveTo(x + r2 * Math.cos(a), y + r2 * Math.sin(a))
            : ctx.lineTo(x + r2 * Math.cos(a), y + r2 * Math.sin(a));
        }
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      }
    }

    // Era bands
    ERA_BANDS.forEach((band) => {
      const y1 = 70 + band.rows[0] * (NH + VGAP) - 12;
      const y2 =
        70 + band.rows[band.rows.length - 1] * (NH + VGAP) + NH + 12;
      ctx.save();
      ctx.globalAlpha = 0.06;
      ctx.fillStyle = band.color;
      ctx.fillRect(0, y1, W, y2 - y1);
      ctx.restore();
      ctx.save();
      ctx.fillStyle = band.color;
      ctx.globalAlpha = 0.35;
      ctx.font = "bold 11px 'Cinzel', serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(band.label, 4, y1 + 2);
      ctx.restore();
    });

    // Edges
    edges.forEach(([sid, tid]) => {
      const s = nodeMap[sid];
      const t = nodeMap[tid];
      if (!s || !t) return;
      const visS = activeFilter === "all" || s.cat === activeFilter;
      const visT = activeFilter === "all" || t.cat === activeFilter;
      drawEdge(ctx, s, t, !(visS && visT));
    });

    // Nodes
    papers.forEach((n) => {
      const vis = activeFilter === "all" || n.cat === activeFilter;
      drawNode(ctx, n, !vis, selectedNode);
    });
  }, [papers, activeFilter, selectedNode]);

  useEffect(() => {
    draw();
  }, [draw]);

  function drawNode(
    ctx: CanvasRenderingContext2D,
    n: Paper,
    dimmed: boolean,
    sel: Paper | null
  ) {
    const c = CATS[n.cat];
    const x = (n.cx ?? 0) - NW / 2;
    const y = (n.cy ?? 0) - NH / 2;
    const isSelected = sel?.id === n.id;

    ctx.save();
    ctx.globalAlpha = dimmed ? 0.18 : 1;
    ctx.fillStyle = c.fill;
    ctx.strokeStyle = isSelected ? "#f5d980" : c.stroke;
    ctx.lineWidth = isSelected ? 2.5 : 1.5;

    const rx = 5;
    ctx.beginPath();
    ctx.moveTo(x + rx, y);
    ctx.lineTo(x + NW - rx, y);
    ctx.quadraticCurveTo(x + NW, y, x + NW, y + rx);
    ctx.lineTo(x + NW, y + NH - rx);
    ctx.quadraticCurveTo(x + NW, y + NH, x + NW - rx, y + NH);
    ctx.lineTo(x + rx, y + NH);
    ctx.quadraticCurveTo(x, y + NH, x, y + NH - rx);
    ctx.lineTo(x, y + rx);
    ctx.quadraticCurveTo(x, y, x + rx, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const [sr, sg, sb] = hexToRgb(c.stroke);
    ctx.strokeStyle = `rgba(${sr},${sg},${sb},0.25)`;
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(x + rx, y + 2);
    ctx.lineTo(x + NW - rx, y + 2);
    ctx.stroke();

    ctx.fillStyle = c.text;
    ctx.font = "bold 13px 'Cinzel', serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const short =
      n.short.length > 16 ? n.short.slice(0, 15) + "\u2026" : n.short;
    ctx.fillText(short, n.cx ?? 0, (n.cy ?? 0) - 9);

    ctx.fillStyle = `rgba(${sr},${sg},${sb},0.75)`;
    ctx.font = "11px 'Cinzel', serif";
    ctx.fillText(String(n.year), n.cx ?? 0, (n.cy ?? 0) + 12);
    ctx.restore();
  }

  function drawEdge(
    ctx: CanvasRenderingContext2D,
    s: Paper,
    t: Paper,
    dimmed: boolean
  ) {
    const c = CATS[s.cat];
    ctx.save();
    ctx.globalAlpha = dimmed ? 0.04 : 0.35;
    ctx.strokeStyle = c.stroke;
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 3]);

    const my = ((s.cy ?? 0) + NH / 2 + (t.cy ?? 0) - NH / 2) / 2;
    ctx.beginPath();
    ctx.moveTo(s.cx ?? 0, (s.cy ?? 0) + NH / 2);
    ctx.bezierCurveTo(
      s.cx ?? 0,
      my,
      t.cx ?? 0,
      my,
      t.cx ?? 0,
      (t.cy ?? 0) - NH / 2
    );
    ctx.stroke();
    ctx.setLineDash([]);

    const arrowX = t.cx ?? 0;
    const arrowY = (t.cy ?? 0) - NH / 2;
    const angle = Math.atan2(arrowY - my, arrowX - (t.cx ?? 0));
    ctx.fillStyle = c.stroke;
    ctx.globalAlpha = dimmed ? 0.06 : 0.6;
    ctx.beginPath();
    ctx.moveTo(arrowX, arrowY);
    ctx.lineTo(
      arrowX - 7 * Math.cos(angle - 0.4),
      arrowY - 7 * Math.sin(angle - 0.4)
    );
    ctx.lineTo(
      arrowX - 7 * Math.cos(angle + 0.4),
      arrowY - 7 * Math.sin(angle + 0.4)
    );
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function getNodeAt(x: number, y: number): Paper | null {
    for (const n of papers) {
      if (
        Math.abs(x - (n.cx ?? 0)) < NW / 2 &&
        Math.abs(y - (n.cy ?? 0)) < NH / 2
      )
        return n;
    }
    return null;
  }

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const can = canvasRef.current;
    if (!can) return;
    const rect = can.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (W / rect.width);
    const y = (e.clientY - rect.top) * (H / rect.height);
    const n = getNodeAt(x, y);
    if (n) onSelectNode(n);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const can = canvasRef.current;
    if (!can) return;
    const rect = can.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (W / rect.width);
    const y = (e.clientY - rect.top) * (H / rect.height);
    can.style.cursor = getNodeAt(x, y) ? "pointer" : "grab";
  };

  return (
    <div
      style={{
        overflowX: "auto",
        overflowY: "auto",
        maxHeight: "50vh",
        background: `repeating-linear-gradient(0deg,transparent,transparent 39px,#2a1f0e22 39px,#2a1f0e22 40px),repeating-linear-gradient(90deg,transparent,transparent 39px,#2a1f0e22 39px,#2a1f0e22 40px),#1a1208`,
        cursor: "grab",
      }}
    >
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        onClick={handleClick}
        onMouseMove={handleMouseMove}
        style={{ display: "block" }}
      />
    </div>
  );
}
