// src/components/Navbar.jsx
import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Bell, Sparkles } from "lucide-react";

const pageTitles = {
  "/": "Dashboard",
  "/tasks": "My Tasks",
  "/profile": "Profile",
};

const Navbar = () => {
  const { user } = useAuth();
  const location = useLocation();
  const title = pageTitles[location.pathname] || "AI Task Manager";

  return (
    <header className="h-16 bg-slate-900/50 backdrop-blur border-b border-slate-800 flex items-center justify-between px-6 shrink-0">
      {/* Page Title */}
      <div>
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        <p className="text-xs text-slate-500">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* AI Badge */}
        <div className="hidden sm:flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/30 rounded-full px-3 py-1">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          <span className="text-indigo-300 text-xs font-medium">AI Powered</span>
        </div>

        {/* User Avatar */}
        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
