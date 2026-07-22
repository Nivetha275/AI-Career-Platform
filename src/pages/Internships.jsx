import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";
import InternshipCard from "../components/InternshipCard";

function Internships() {
  const [internships, setInternships] = useState([]);
  const [filteredInternships, setFilteredInternships] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchInternships();
  }, []);

  useEffect(() => {
    const filtered = internships.filter((internship) => {
      const title = internship.title?.toLowerCase() || "";
      const company = internship.company?.toLowerCase() || "";
      const skills = Array.isArray(internship.skills)
        ? internship.skills.join(" ").toLowerCase()
        : "";

      return (
        title.includes(search.toLowerCase()) ||
        company.includes(search.toLowerCase()) ||
        skills.includes(search.toLowerCase())
      );
    });

    setFilteredInternships(filtered);
  }, [search, internships]);

  const fetchInternships = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/internships"
      );

      setInternships(response.data);
      setFilteredInternships(response.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load internships.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-black">
      <Sidebar />

      <div className="flex-1 p-8">
        <DashboardHeader />

        <div className="mt-8">
          <h1 className="text-4xl font-bold text-white">
            Internships
          </h1>

          <p className="text-gray-400 mt-2">
            Find internship opportunities matching your skills.
          </p>
        </div>

        <div className="mt-8">
          <input
            type="text"
            placeholder="Search internships..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl bg-white/10 border border-white/20 px-5 py-4 text-white placeholder-gray-400 outline-none focus:border-cyan-400"
          />
        </div>

        <div className="mt-8">
          {loading ? (
            <div className="text-center text-cyan-400 text-xl mt-20">
              Loading internships...
            </div>
          ) : error ? (
            <div className="text-center text-red-400 text-xl mt-20">
              {error}
            </div>
          ) : filteredInternships.length === 0 ? (
            <div className="text-center text-gray-400 text-xl mt-20">
              No internships found.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filteredInternships.map((internship) => (
                <InternshipCard
                  key={internship.id}
                  internship={internship}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Internships;