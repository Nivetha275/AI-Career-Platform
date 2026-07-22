function InfoCard({ title, description }) {
  return (
    <div className="glass glow rounded-3xl p-6 hover:scale-105 transition-all duration-300">

      <h2 className="text-white text-xl font-bold">
        {title}
      </h2>

      <p className="text-gray-300 mt-4 leading-7">
        {description}
      </p>

    </div>
  );
}

export default InfoCard;