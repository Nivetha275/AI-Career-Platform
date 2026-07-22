import { Bell, Search } from "lucide-react";

function DashboardHeader() {
  return (
    <div className="glass glow rounded-3xl p-6 flex justify-between items-center">

      <div>

        <h1 className="text-4xl font-bold text-white">
          Welcome Back 👋
        </h1>

        <p className="text-gray-300">
          Find your dream career with AI
        </p>

      </div>

      <div className="flex gap-4 items-center">

        <Search className="text-white"/>

        <Bell className="text-white"/>

        <img
          src="https://i.pravatar.cc/100"
          className="w-12 h-12 rounded-full border-2 border-cyan-400"
        />

      </div>

    </div>
  );
}

export default DashboardHeader;