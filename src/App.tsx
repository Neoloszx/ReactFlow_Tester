import React from "react";
import ReactFlow, {
  Background,
  Controls,
  ReactFlowProvider
} from "reactflow";
import type { Node, Edge } from "reactflow";
import "reactflow/dist/style.css";

// ✅ JSON ก้อนเดียว ใส่ตรงนี้ได้เลย
const graphData = {
  nodes: [
    {
      id: "siem",
      position: { x: 450, y: 100 },
      data: {
        label: "SIEM",
        subLabel: "SIEM LINK",
        type: "server",
        icon: "server",
        url: "https://google.com/"
      }
    },
    {
      id: "triage",
      position: { x: 50, y: 100 },
      data: {
        label: "ALERT TRIAGE SIM",
        description:
          "Analyzing security alerts and correlating events for triage...",
        type: "attacker",
        icon: "shield"
      }
    },
    {
      id: "burp",
      position: { x: 800, y: 20 },
      data: {
        label: "BURP SUITE",
        subLabel: "v1.0.1",
        type: "internet",
        icon: "zap"
      }
    },
    {
      id: "malware",
      position: { x: 800, y: 200 },
      data: {
        label: "MALWARE SERVER",
        type: "firewall",
        icon: "skull"
      }
    }
  ],
  edges: [
    {
      id: "e1",
      source: "triage",
      target: "siem",
      color: "orange"
    },
    {
      id: "e2",
      source: "siem",
      target: "burp",
      color: "blue"
    },
    {
      id: "e3",
      source: "siem",
      target: "malware",
      color: "blue"
    }
  ]
};

// ✅ แปลง edges ให้รองรับสี
const edges: Edge[] = graphData.edges.map((e) => ({
  ...e,
  animated: true,
  style: { stroke: e.color }
}));

// ✅ nodes ใช้ตรง ๆ
const nodes: Node[] = graphData.nodes;

// ✅ แยก component เพื่อให้ hook ไม่พัง
function Flow() {
  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      fitView
      onNodeClick={(_, node) => {
        if (node.data?.url) {
          window.open(node.data.url, "_blank");
        }
      }}
    >
      <Background />
      <Controls />
    </ReactFlow>
  );
}

// ✅ App หลัก
export default function App() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <ReactFlowProvider>
        <Flow />
      </ReactFlowProvider>
    </div>
  );
}
