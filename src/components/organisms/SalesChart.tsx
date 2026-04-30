'use client';

import { useState } from "react";
import {
  BarChart, Bar,
  LineChart, Line,
  PieChart, Pie,
  XAxis, YAxis, Tooltip
} from "recharts";

const data = [
  { year: "2022", sales: 4000 },
  { year: "2023", sales: 7000 },
  { year: "2024", sales: 10000 },
];

export default function SalesChart() {
  const [type, setType] = useState("bar");

  return (
    <div style={{ padding: 20 }}>
      <h1>Sales Dashboard</h1>

      <div style={{ marginBottom: 10 }}>
        <button onClick={() => setType("bar")}>Bar</button>
        <button onClick={() => setType("line")}>Line</button>
        <button onClick={() => setType("pie")}>Pie</button>
      </div>

      {type === "bar" && (
        <BarChart width={400} height={300} data={data}>
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="sales" />
        </BarChart>
      )}

      {type === "line" && (
        <LineChart width={400} height={300} data={data}>
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Line dataKey="sales" />
        </LineChart>
      )}

      {type === "pie" && (
        <PieChart width={400} height={300}>
          <Pie data={data} dataKey="sales" nameKey="year" />
          <Tooltip />
        </PieChart>
      )}
    </div>
  );
}