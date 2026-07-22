import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", score: 45 },
  { month: "Feb", score: 55 },
  { month: "Mar", score: 62 },
  { month: "Apr", score: 70 },
  { month: "May", score: 78 },
  { month: "Jun", score: 85 },
  { month: "Jul", score: 92 },
];

function ChartSection() {
  return (
    <div className="glass glow rounded-3xl p-6 h-[350px]">
      <h2 className="text-white text-2xl font-bold mb-6">
        Resume Analytics
      </h2>

      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />

          <XAxis dataKey="month" stroke="#ffffff" />

          <YAxis stroke="#ffffff" />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="score"
            stroke="#22d3ee"
            strokeWidth={4}
            dot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ChartSection;