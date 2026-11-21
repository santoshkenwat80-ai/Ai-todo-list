// src/pages/Dashboard.jsx
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { tasksAPI } from "../services/api";
import {
  CheckCircle,
  Clock,
  AlertCircle,
  ListTodo,
  TrendingUp,
  Sparkles,
  Zap,
} from "lucide-react";
import toast from "react-hot-toast";
import AIChat from "../components/AIChat";

// Stat card component
const StatCard = ({ title, value, icon: Icon, color, bg }) => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
    <div className="flex items-center justify-between mb-4">
      <p className="text-sm font-medium text-slate-400">{title}</p>
      <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center`}>
        <Icon className={`w-5 h-5 ${color}`} />
      </div>
    </div>
    <p className="text-3xl font-bold text-white">{value}</p>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAI, setShowAI] = useState(false);

  const fetchData = async () => {
    try {
      const [statsRes, tasksRes] = await Promise.all([
        tasksAPI.getStats(),
        tasksAPI.getAll({ sortBy: "createdAt", order: "desc" }),
      ]);
      setStats(statsRes.data.stats);
      setRecentTasks(tasksRes.data.tasks.slice(0, 5));
    } catch (error) {
      toast.error("Failed to load dashboard.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Tasks",
      value: stats?.total || 0,
      icon: ListTodo,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      title: "Completed",
      value: stats?.completed || 0,
      icon: CheckCircle,
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
    {
      title: "Pending",
      value: stats?.pending || 0,
      icon: Clock,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
    },
    {
      title: "High Priority",
      value: stats?.highPriority || 0,
      icon: AlertCircle,
      color: "text-red-400",
      bg: "bg-red-500/10",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Good {new Date().getHours() < 12 ? "morning" : new Date().getHours() < 17 ? "afternoon" : "evening"},{" "}
            <span className="text-indigo-400">{user?.name?.split(" ")[0]}</span> 👋
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Here's an overview of your productivity today.
          </p>
        </div>

        {/* AI Button */}
        <button
          onClick={() => setShowAI(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-lg shadow-indigo-900/40"
        >
          <Sparkles className="w-4 h-4" />
          AI Assistant
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <StatCard key={card.title} {...card} />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-indigo-400" />
            <span className="text-sm font-medium text-white">Overall Progress</span>
          </div>
          <span className="text-2xl font-bold text-indigo-400">
            {stats?.completionRate || 0}%
          </span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-indigo-600 to-purple-500 h-3 rounded-full transition-all duration-700"
            style={{ width: `${stats?.completionRate || 0}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-slate-500">
          <span>{stats?.completed || 0} completed</span>
          <span>{stats?.total || 0} total</span>
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-4 h-4 text-yellow-400" />
          <h2 className="text-base font-semibold text-white">Recent Tasks</h2>
        </div>

        {recentTasks.length === 0 ? (
          <div className="text-center py-8">
            <ListTodo className="w-10 h-10 text-slate-700 mx-auto mb-2" />
            <p className="text-slate-500 text-sm">No tasks yet.</p>
            <p className="text-slate-600 text-xs">Use AI to generate your first tasks!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {recentTasks.map((task) => (
              <div
                key={task._id}
                className="flex items-center gap-3 p-3 bg-slate-800 rounded-xl border border-slate-700"
              >
                <div
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    task.status === "completed"
                      ? "bg-green-500"
                      : task.priority === "high"
                      ? "bg-red-500"
                      : "bg-indigo-500"
                  }`}
                />
                <span
                  className={`text-sm flex-1 truncate ${
                    task.status === "completed"
                      ? "line-through text-slate-500"
                      : "text-slate-200"
                  }`}
                >
                  {task.title}
                </span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${
                    task.status === "completed"
                      ? "bg-green-500/20 text-green-400"
                      : task.status === "in-progress"
                      ? "bg-blue-500/20 text-blue-400"
                      : "bg-slate-700 text-slate-400"
                  }`}
                >
                  {task.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* AI Assistant Modal */}
      {showAI && (
        <AIChat
          tasks={recentTasks}
          onTasksAdded={() => { fetchData(); setShowAI(false); }}
          onClose={() => setShowAI(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
