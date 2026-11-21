// src/pages/Profile.jsx
import { useAuth } from "../context/AuthContext";
import { User, Mail, Calendar, Shield, LogOut } from "lucide-react";

const Profile = () => {
  const { user, logout } = useAuth();

  const joinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "N/A";

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-white">Profile</h1>

      {/* Profile Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
        {/* Avatar */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg shadow-indigo-900/50">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <h2 className="text-xl font-bold text-white">{user?.name}</h2>
          <p className="text-slate-400 text-sm mt-1">{user?.email}</p>
        </div>

        {/* Info rows */}
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-slate-800 rounded-xl border border-slate-700">
            <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center">
              <User className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Full Name</p>
              <p className="text-sm font-medium text-white">{user?.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-slate-800 rounded-xl border border-slate-700">
            <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center">
              <Mail className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Email Address</p>
              <p className="text-sm font-medium text-white">{user?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-slate-800 rounded-xl border border-slate-700">
            <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center">
              <Calendar className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Member Since</p>
              <p className="text-sm font-medium text-white">{joinDate}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-slate-800 rounded-xl border border-slate-700">
            <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Account Security</p>
              <p className="text-sm font-medium text-white">Password protected with bcrypt</p>
            </div>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="w-full mt-6 flex items-center justify-center gap-2 py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 font-medium rounded-xl transition-colors text-sm"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
