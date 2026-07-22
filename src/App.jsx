import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import Internships from "./pages/Internships";
import Hackathons from "./pages/Hackathons";
import CareerGuide from "./pages/CareerGuide";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Jobs */}
        <Route path="/jobs" element={<Jobs />} />

        {/* Internships */}
        <Route path="/internships" element={<Internships />} />

        {/* Hackathons */}
        <Route path="/hackathons" element={<Hackathons />} />

        {/* Career Guide */}
        <Route path="/careerguide" element={<CareerGuide />} />

        {/* Profile */}
        <Route path="/profile" element={<Profile />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;