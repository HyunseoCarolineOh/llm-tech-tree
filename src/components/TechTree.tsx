"use client";

import { useState } from "react";
import { papers } from "@/data/papers";
import { Paper } from "@/data/papers";
import Header from "./Header";
import FilterBar from "./FilterBar";
import TechTreeCanvas from "./TechTreeCanvas";
import InfoPanel from "./InfoPanel";
import Legend from "./Legend";

export default function TechTree() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedNode, setSelectedNode] = useState<Paper | null>(null);

  return (
    <div
      style={{
        background: "#1a1208",
        borderRadius: 12,
        overflow: "hidden",
        fontFamily: "'Cinzel', 'Georgia', serif",
        maxWidth: 1460,
        margin: "0 auto",
      }}
    >
      <Header />
      <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} />
      <TechTreeCanvas
        papers={papers}
        activeFilter={activeFilter}
        selectedNode={selectedNode}
        onSelectNode={setSelectedNode}
      />
      <InfoPanel selectedNode={selectedNode} />
      <Legend />
    </div>
  );
}
