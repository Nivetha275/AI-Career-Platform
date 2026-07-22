import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";
import HackathonCard from "../components/HackathonCard";

function Hackathons() {
  const [hackathons, setHackathons] = useState([]);
  const [filteredHackathons, setFilteredHackathons] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchHackathons();
  }, []);

  useEffect(() => {
    const filtered = hackathons.filter((hackathon) =>
      hackathon.title.toLowerCase().includes(search.toLowerCase()) ||
      hackathon.organizer.toLowerCase().includes(search.toLowerCase()) ||
      hackathon.skills.join(" ").toLowerCase().includes(search.toLowerCase())
    );

    setFilteredHackathons(filtered);
  }, [search, hackathons]);

  const fetchHackathons = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/hackathons"
      );

      setHackathons(response.data);
      setFilteredHackathons(response.data);
    } catch (err) {
      setError("Unable to load hackathons.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const total = hackathons.length;
  const online = hackathons.filter((h) => h.mode === "Online").length;
  const hybrid = hackathons.filter((h) => h.mode === "Hybrid").length;
  const offline = hackathons.filter((h) => h.mode === "Offline").length;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-black">

      <Sidebar />

      <div className="flex-1 p-8">

        <DashboardHeader />

        <div className="mt-8">
          <h1 className="text-4xl font-bold text-white">
            Hackathons
          </h1>

          <p className="text-gray-400 mt-2">
            Discover live hackathons and coding competitions.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8">

          <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-5 text-center">
            <h2 className="text-3xl font-bold text-cyan-400">{total}</h2>
            <p className="text-gray-300">Total</p>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-5 text-center">
            <h2 className="text-3xl font-bold text-green-400">{online}</h2>
            <p className="text-gray-300">Online</p>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-5 text-center">
            <h2 className="text-3xl font-bold text-yellow-400">{hybrid}</h2>
            <p className="text-gray-300">Hybrid</p>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-5 text-center">
            <h2 className="text-3xl font-bold text-pink-400">{offline}</h2>
            <p className="text-gray-300">Offline</p>
          </div>

        </div>

        <div className="mt-8">
          <input
            type="text"
            placeholder="Search hackathons..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl bg-white/10 border border-white/20 px-5 py-4 text-white placeholder-gray-400 outline-none"
          />
        </div>

        <div className="mt-8">

          {loading ? (
            <div className="text-center text-cyan-400 text-xl">
              Loading hackathons...
            </div>
          ) : error ? (
            <div className="text-center text-red-400 text-xl">
              {error}
            </div>
          ) : filteredHackathons.length === 0 ? (
            <div className="text-center text-gray-400 text-xl">
              No hackathons found.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">

              {filteredHackathons.map((hackathon) => (
                <HackathonCard
                  key={hackathon.id}
                  hackathon={hackathon}
                />
              ))}

            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default Hackathons;