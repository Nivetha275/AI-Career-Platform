import GlassCard from "./GlassCard";

function StatCard({ title, value }) {
  return (
    <GlassCard>
      <h3>{title}</h3>
      <h1>{value}</h1>
    </GlassCard>
  );
}

export default StatCard;