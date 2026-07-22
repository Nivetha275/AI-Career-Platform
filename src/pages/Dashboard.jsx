import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";
import ResumeUpload from "../components/ResumeUpload";
import StatCard from "../components/StatCard";
import ChartSection from "../components/ChartSection";

function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-black">
      
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-8">

        {/* Header */}
        <DashboardHeader />

        {/* Resume Upload */}
        <div className="mt-8">
          <ResumeUpload />
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

          <StatCard
            title="ATS Score"
            value="--"
          />

          <StatCard
            title="Jobs Found"
            value="0"
          />

          <StatCard
            title="Internships"
            value="0"
          />

          <StatCard
            title="Hackathons"
            value="0"
          />

        </div>

        {/* Analytics */}
        <div className="mt-8">
          <ChartSection />
        </div>

      </div>

    </div>
  );
}

export default Dashboard;