import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  GraduationCap,
  Trophy,
  BookOpen,
  User,
} from "lucide-react";

function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-slate-900/80 backdrop-blur-xl border-r border-white/10 shadow-2xl">

      <h1 className="text-3xl font-extrabold text-center py-8 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
        Career AI
      </h1>

      <nav className="flex flex-col gap-2 px-4">

        <Link
          to="/dashboard"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-white hover:bg-purple-600/30 hover:text-cyan-300 transition duration-300"
        >
          <LayoutDashboard size={20} />
          Dashboard
        </Link>

        <Link
          to="/jobs"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-white hover:bg-purple-600/30 hover:text-cyan-300 transition duration-300"
        >
          <Briefcase size={20} />
          Jobs
        </Link>

        <Link
          to="/internships"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-white hover:bg-purple-600/30 hover:text-cyan-300 transition duration-300"
        >
          <GraduationCap size={20} />
          Internships
        </Link>

        <Link
          to="/hackathons"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-white hover:bg-purple-600/30 hover:text-cyan-300 transition duration-300"
        >
          <Trophy size={20} />
          Hackathons
        </Link>

        <Link
          to="/careerguide"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-white hover:bg-purple-600/30 hover:text-cyan-300 transition duration-300"
        >
          <BookOpen size={20} />
          Career Guide
        </Link>

        <Link
          to="/profile"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-white hover:bg-purple-600/30 hover:text-cyan-300 transition duration-300"
        >
          <User size={20} />
          Profile
        </Link>

      </nav>
    </div>
  );
}

export default Sidebar;