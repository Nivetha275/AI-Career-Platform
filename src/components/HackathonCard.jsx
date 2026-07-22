import GlassCard from "./GlassCard";
import {
  Trophy,
  Calendar,
  MapPin,
  ExternalLink,
  Building2,
} from "lucide-react";

function HackathonCard({ hackathon }) {
  return (
    <GlassCard>
      <div className="flex justify-between items-start">

        <div>

          <div className="flex items-center gap-3">

            <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center">
              <Trophy className="text-white" size={28} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white">
                {hackathon.title}
              </h2>

              <p className="text-cyan-400">
                {hackathon.organizer}
              </p>
            </div>

          </div>

          <div className="mt-5 space-y-3">

            <div className="flex items-center gap-2 text-gray-300">
              <MapPin size={18} />
              {hackathon.location}
            </div>

            <div className="flex items-center gap-2 text-gray-300">
              <Calendar size={18} />
              {hackathon.deadline}
            </div>

            <div className="flex items-center gap-2 text-gray-300">
              <Building2 size={18} />
              {hackathon.mode}
            </div>

            <div className="text-green-400 font-semibold">
              Prize: {hackathon.prize}
            </div>

          </div>

        </div>

        <a
          href={hackathon.url}
          target="_blank"
          rel="noreferrer"
          className="bg-gradient-to-r from-cyan-500 to-purple-600 px-5 py-3 rounded-xl text-white flex items-center gap-2 hover:scale-105 transition"
        >
          Register
          <ExternalLink size={18} />
        </a>

      </div>

      <div className="mt-6 flex flex-wrap gap-2">

        {hackathon.skills.map((skill, index) => (
          <span
            key={index}
            className="bg-cyan-500/20 text-cyan-300 px-3 py-2 rounded-full text-sm"
          >
            {skill}
          </span>
        ))}

      </div>
    </GlassCard>
  );
}

export default HackathonCard;