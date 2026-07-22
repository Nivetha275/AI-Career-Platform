import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Briefcase } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    navigate("/dashboard");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950 to-black flex items-center justify-center">

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 w-[450px] h-[450px] bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

      {/* Login Card */}
      <div className="relative z-10 w-[430px] rounded-3xl border border-white/10 bg-white/10 backdrop-blur-2xl shadow-[0_0_60px_rgba(124,58,237,0.35)] p-10">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center shadow-xl">
            <Briefcase className="text-white" size={38} />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-5xl font-extrabold text-center bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
          Career AI
        </h1>

        <p className="text-center text-gray-300 mt-3 mb-8 text-lg">
          Your AI Career Assistant
        </p>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">

          <div className="relative">
            <Mail
              className="absolute left-4 top-4 text-gray-300"
              size={20}
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 outline-none focus:border-cyan-400 transition"
            />
          </div>

          <div className="relative">
            <Lock
              className="absolute left-4 top-4 text-gray-300"
              size={20}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 outline-none focus:border-purple-400 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white text-xl font-bold hover:scale-105 transition-all duration-300 shadow-[0_0_35px_rgba(59,130,246,0.5)]"
          >
            Login
          </button>

        </form>

        {/* Register */}
        <div className="text-center mt-8">

          <p className="text-gray-300">
            Don't have an account?
          </p>

          <button className="mt-2 text-cyan-400 font-semibold hover:text-cyan-300 transition">
            Register
          </button>

        </div>

      </div>

    </div>
  );
}

export default Login;