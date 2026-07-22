function GlassCard({ children }) {
  return (
    <div
      className="
        bg-white/10
        backdrop-blur-xl
        border border-white/20
        rounded-3xl
        shadow-2xl
        p-6
        transition-all
        duration-300
        hover:scale-105
        hover:shadow-cyan-500/30
      "
    >
      {children}
    </div>
  );
}

export default GlassCard;