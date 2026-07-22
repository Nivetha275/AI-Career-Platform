import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";

function CareerGuide() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-black">
      <Sidebar />

      <div className="flex-1 p-8">
        <DashboardHeader />

        <div className="mt-8">
          <h1 className="text-4xl font-bold text-white">
            Career Guide
          </h1>

          <p className="text-gray-400 mt-2">
            Your AI-powered career roadmap will appear here after your resume is analyzed.
          </p>
        </div>
      </div>
    </div>
  );
}

export default CareerGuide;