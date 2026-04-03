export interface CategoryInfo {
  label: string;
  fill: string;
  stroke: string;
  text: string;
  icon: string;
}

export const CATS: Record<string, CategoryInfo> = {
  foundation: { label: "기반 아키텍처", fill: "#1e1440", stroke: "#7f77dd", text: "#c8c0f8", icon: "⬡" },
  scale:      { label: "스케일링",     fill: "#0f2a1a", stroke: "#1d9e75", text: "#80e8b8", icon: "◈" },
  align:      { label: "정렬·RLHF",   fill: "#2a1a08", stroke: "#c9922a", text: "#f5d980", icon: "⚖" },
  agent:      { label: "에이전트",     fill: "#0a1a2a", stroke: "#378add", text: "#90c8f8", icon: "◎" },
  rag:        { label: "RAG·검색",    fill: "#2a0f0f", stroke: "#d85a30", text: "#f8a880", icon: "◉" },
  reasoning:  { label: "추론·프롬프팅", fill: "#0f2010", stroke: "#639922", text: "#b0d870", icon: "⟡" },
  multimodal: { label: "멀티모달",     fill: "#200a20", stroke: "#d4537e", text: "#f098c0", icon: "◈" },
};

export const STATS = [
  { key: "architecture", label: "아키텍처" },
  { key: "reasoning",    label: "추론력" },
  { key: "alignment",    label: "정렬 이해" },
  { key: "agents",       label: "에이전트" },
  { key: "efficiency",   label: "효율 최적화" },
  { key: "scalability",  label: "스케일링" },
] as const;

export const ERA_BANDS = [
  { rows: [0],       label: "고대 (2017–2019)", color: "#4a8a4a" },
  { rows: [1, 2, 3], label: "중세 (2020–2021)", color: "#4a4a9a" },
  { rows: [4, 5],    label: "르네상스 (2022)",   color: "#9a4a4a" },
  { rows: [6, 7, 8], label: "산업 혁명 (2023)",  color: "#9a9a3a" },
  { rows: [9, 10],   label: "현대 (2024–)",      color: "#8a4a8a" },
];

export const ERA_BADGES = [
  { label: "2017–19 고대",  bg: "#1a2a1a", border: "#4a8a4a", color: "#a8d8a8" },
  { label: "2020–21 중세",  bg: "#1a1a2a", border: "#4a4a8a", color: "#a8a8d8" },
  { label: "2022 르네상스",  bg: "#2a1a1a", border: "#8a4a4a", color: "#d8a8a8" },
  { label: "2023 산업",     bg: "#2a2a1a", border: "#8a8a4a", color: "#d8d8a8" },
  { label: "2024+ 현대",   bg: "#2a1a2a", border: "#8a4a8a", color: "#d8a8d8" },
];
