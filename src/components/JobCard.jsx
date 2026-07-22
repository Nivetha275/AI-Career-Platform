import GlassCard from "./GlassCard";
import {
  MapPin,
  IndianRupee,
  Briefcase,
  ExternalLink,
  Building2,
} from "lucide-react";

function JobCard({ job }) {
  return (
    <GlassCard>
      <div className="flex justify-between items-start">

        <div>

          <div className="flex items-center gap-3">

            <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center">
              <Building2 className="text-white" size={28} />
            </div>

            <div>

              <h2 className="text-2xl font-bold text-white">
                {job.title}
              </h2>

              <p className="text-cyan-400 font-medium">
                {job.company}
              </p>

            </div>

          </div>

          <div className="mt-6 space-y-3">

            <div className="flex items-center gap-2 text-gray-300">
              <MapPin size={18} />
              <span>{job.location}</span>
            </div>

            <div className="flex items-center gap-2 text-gray-300">
              <IndianRupee size={18} />
              <span>{job.salary}</span>
            </div>

            <div className="flex items-center gap-2 text-gray-300">
              <Briefcase size={18} />
              <span>{job.experience}</span>
            </div>

          </div>

        </div>

        <a
          href={job.url}
          target="_blank"
          rel="noreferrer"
          className="bg-gradient-to-r from-cyan-500 to-purple-600 px-5 py-3 rounded-xl text-white flex items-center gap-2 hover:scale-105 transition"
        >
          Apply
          <ExternalLink size={18} />
        </a>

      </div>

      <div className="mt-6">

        <div className="flex flex-wrap gap-3">

          {job.skills.map((skill, index) => (
            <span
              key={index}
              className="bg-cyan-500/20 text-cyan-300 px-4 py-2 rounded-full text-sm"
            >
              {skill}
            </span>
          ))}

        </div>

      </div>
    </GlassCard>
  );
}

export default JobCard;