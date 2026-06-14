"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function HourlyCallsChart({
  data,
  horaCorte,
}: {
  data: { hora: number; total: number }[];
  horaCorte: number;
}) {
  const chartData = data.map((d) => ({
    ...d,
    label: `${d.hora.toString().padStart(2, "0")}h`,
    fueraHorario: d.hora >= horaCorte,
  }));

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#2A2E40" vertical={false} />
        <XAxis dataKey="label" stroke="#8A8FA3" fontSize={12} interval={1} />
        <YAxis stroke="#8A8FA3" fontSize={12} allowDecimals={false} />
        <Tooltip
          contentStyle={{ background: "#1E212F", border: "1px solid #2A2E40", borderRadius: 8 }}
          labelStyle={{ color: "#fff" }}
        />
        <Bar dataKey="total" radius={[4, 4, 0, 0]}>
          {chartData.map((entry, index) => (
            <Cell key={index} fill={entry.fueraHorario ? "#F5A623" : "#6C5CE7"} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
