import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";
import JobCard from "../components/JobCard";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    const filtered = jobs.filter((job) => {
      const title = job.title?.toLowerCase() || "";
      const company = job.company?.toLowerCase() || "";
      const skills = Array.isArray(job.skills)
        ? job.skills.join(" ").toLowerCase()
        : "";

      return (
        title.includes(search.toLowerCase()) ||
        company.includes(search.toLowerCase()) ||
        skills.includes(search.toLowerCase())
      );
    });

    setFilteredJobs(filtered);
  }, [search, jobs]);

  const fetchJobs = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/jobs"
      );

      setJobs(response.data);
      setFilteredJobs(response.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load jobs.");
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
            Jobs
          </h1>

          <p className="text-gray-400 mt-2">
            Discover AI, Software, ML and Python opportunities.
          </p>
        </div>

        <div className="mt-8">
          <input
            type="text"
            placeholder="Search by job, company or skill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl bg-white/10 border border-white/20 px-5 py-4 text-white placeholder-gray-400 outline-none focus:border-cyan-400"
          />
        </div>

        <div className="mt-8">
          {loading ? (
            <div className="text-center text-cyan-400 text-xl mt-20">
              Loading jobs...
            </div>
          ) : error ? (
            <div className="text-center text-red-400 text-xl mt-20">
              {error}
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="text-center text-gray-400 text-xl mt-20">
              No jobs found.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-6">
              {filteredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Jobs;