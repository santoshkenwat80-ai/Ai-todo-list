// src/pages/Tasks.jsx
import { useState, useEffect, useCallback } from "react";
import { tasksAPI } from "../services/api";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import AIChat from "../components/AIChat";
import {
  Plus,
  Search,
  Filter,
  Sparkles,
  SlidersHorizontal,
  ListTodo,
} from "lucide-react";
import toast from "react-hot-toast";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [showAI, setShowAI] = useState(false);

  // Filters
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("createdAt");

  const fetchTasks = useCallback(async () => {
    try {
      const params = {
        status: filterStatus,
        priority: filterPriority,
        category: filterCategory,
        search,
        sortBy,
        order: "desc",
      };
      const res = await tasksAPI.getAll(params);
      setTasks(res.data.tasks);
    } catch (error) {
      toast.error("Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  }, [search, filterStatus, filterPriority, filterCategory, sortBy]);

  useEffect(() => {
    const timer = setTimeout(fetchTasks, 300); // Debounce search
    return () => clearTimeout(timer);
  }, [fetchTasks]);

  // Create task
  const handleCreate = async (formData) => {
    setFormLoading(true);
    try {
      await tasksAPI.create(formData);
      toast.success("Task created!");
      setShowForm(false);
      fetchTasks();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create task.");
    } finally {
      setFormLoading(false);
    }
  };

  // Update task
  const handleUpdate = async (id, data) => {
    try {
      await tasksAPI.update(id, data);
      toast.success("Task updated!");
      setEditTask(null);
      setShowForm(false);
      fetchTasks();
    } catch (error) {
      toast.error("Failed to update task.");
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await tasksAPI.delete(id);
      toast.success("Task deleted.");
      fetchTasks();
    } catch (error) {
      toast.error("Failed to delete task.");
    }
  };

  // Open edit form
  const handleEdit = (task) => {
    setEditTask(task);
    setShowForm(true);
  };

  const selectClass =
    "bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent";

  return (
    <div className="max-w-5xl mx-auto space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">My Tasks</h1>
          <p className="text-slate-400 text-sm mt-0.5">
            {tasks.length} task{tasks.length !== 1 ? "s" : ""} found
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAI(true)}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 px-3 py-2 rounded-xl text-sm font-medium transition-colors"
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            AI
          </button>
          <button
            onClick={() => { setEditTask(null); setShowForm(true); }}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Task
          </button>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-white text-sm placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          {/* Filters */}
          <div className="flex gap-2 flex-wrap">
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className={selectClass}>
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className={selectClass}>
              <option value="all">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className={selectClass}>
              <option value="all">All Categories</option>
              <option value="work">Work</option>
              <option value="personal">Personal</option>
              <option value="health">Health</option>
              <option value="education">Education</option>
              <option value="finance">Finance</option>
              <option value="other">Other</option>
            </select>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={selectClass}>
              <option value="createdAt">Newest</option>
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
              <option value="title">Title</option>
            </select>
          </div>
        </div>
      </div>

      {/* Task List */}
      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : tasks.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">
          <ListTodo className="w-12 h-12 text-slate-700 mx-auto mb-3" />
          <p className="text-slate-400 font-medium">No tasks found</p>
          <p className="text-slate-600 text-sm mt-1">
            {search || filterStatus !== "all"
              ? "Try adjusting your filters."
              : "Create a task or use AI to generate tasks for your project."}
          </p>
          <button
            onClick={() => { setEditTask(null); setShowForm(true); }}
            className="mt-4 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors"
          >
            Create First Task
          </button>
        </div>
      ) : (
        <div className="grid gap-3">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}

      {/* Task Form Modal */}
      {showForm && (
        <TaskForm
          task={editTask}
          loading={formLoading}
          onSubmit={editTask
            ? (data) => handleUpdate(editTask._id, data)
            : handleCreate
          }
          onClose={() => { setShowForm(false); setEditTask(null); }}
        />
      )}

      {/* AI Panel */}
      {showAI && (
        <AIChat
          tasks={tasks}
          onTasksAdded={() => { fetchTasks(); setShowAI(false); }}
          onClose={() => setShowAI(false)}
        />
      )}
    </div>
  );
};

export default Tasks;
