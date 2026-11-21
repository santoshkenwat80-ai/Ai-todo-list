// src/components/TaskCard.jsx
import { useState } from "react";
import {
  CheckCircle,
  Circle,
  Trash2,
  Edit2,
  ChevronDown,
  ChevronUp,
  Calendar,
  Tag,
  AlertCircle,
} from "lucide-react";

// Priority badge colors
const priorityColors = {
  high: "bg-red-500/20 text-red-400 border-red-500/30",
  medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  low: "bg-green-500/20 text-green-400 border-green-500/30",
};

// Status badge colors
const statusColors = {
  pending: "bg-slate-500/20 text-slate-400",
  "in-progress": "bg-blue-500/20 text-blue-400",
  completed: "bg-green-500/20 text-green-400",
};

// Category badge colors
const categoryColors = {
  work: "bg-purple-500/20 text-purple-400",
  personal: "bg-pink-500/20 text-pink-400",
  health: "bg-emerald-500/20 text-emerald-400",
  education: "bg-cyan-500/20 text-cyan-400",
  finance: "bg-amber-500/20 text-amber-400",
  other: "bg-slate-500/20 text-slate-400",
};

const TaskCard = ({ task, onUpdate, onDelete, onEdit }) => {
  const [showSubtasks, setShowSubtasks] = useState(false);

  // Toggle task completion
  const handleToggleComplete = () => {
    const newStatus = task.status === "completed" ? "pending" : "completed";
    onUpdate(task._id, { status: newStatus });
  };

  // Format due date
  const formatDate = (date) => {
    if (!date) return null;
    const d = new Date(date);
    const today = new Date();
    const isOverdue = d < today && task.status !== "completed";
    return {
      text: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      overdue: isOverdue,
    };
  };

  const dueDate = formatDate(task.dueDate);
  const isCompleted = task.status === "completed";

  return (
    <div
      className={`bg-slate-900 border rounded-xl p-4 transition-all duration-200 hover:border-slate-700 ${
        isCompleted ? "border-slate-800 opacity-60" : "border-slate-800"
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Completion toggle */}
        <button
          onClick={handleToggleComplete}
          className={`mt-0.5 shrink-0 transition-colors ${
            isCompleted ? "text-green-500 hover:text-slate-500" : "text-slate-600 hover:text-indigo-400"
          }`}
        >
          {isCompleted ? (
            <CheckCircle className="w-5 h-5" />
          ) : (
            <Circle className="w-5 h-5" />
          )}
        </button>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={`font-medium text-sm leading-snug ${
                isCompleted ? "line-through text-slate-500" : "text-white"
              }`}
            >
              {task.title}
            </h3>

            {/* Action buttons */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => onEdit(task)}
                className="p-1.5 text-slate-600 hover:text-indigo-400 hover:bg-slate-800 rounded-lg transition-colors"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onDelete(task._id)}
                className="p-1.5 text-slate-600 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Description */}
          {task.description && (
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">
              {task.description}
            </p>
          )}

          {/* Badges row */}
          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            {/* Priority */}
            <span
              className={`text-xs px-2 py-0.5 rounded-full border font-medium ${priorityColors[task.priority]}`}
            >
              {task.priority}
            </span>

            {/* Status */}
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[task.status]}`}>
              {task.status}
            </span>

            {/* Category */}
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColors[task.category]}`}>
              {task.category}
            </span>

            {/* Due date */}
            {dueDate && (
              <span
                className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${
                  dueDate.overdue
                    ? "bg-red-500/20 text-red-400"
                    : "bg-slate-700 text-slate-400"
                }`}
              >
                {dueDate.overdue && <AlertCircle className="w-3 h-3" />}
                <Calendar className="w-3 h-3" />
                {dueDate.text}
              </span>
            )}
          </div>

          {/* Subtasks */}
          {task.subtasks && task.subtasks.length > 0 && (
            <div className="mt-3">
              <button
                onClick={() => setShowSubtasks(!showSubtasks)}
                className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 transition-colors"
              >
                {showSubtasks ? (
                  <ChevronUp className="w-3 h-3" />
                ) : (
                  <ChevronDown className="w-3 h-3" />
                )}
                {task.subtasks.length} subtasks
              </button>

              {showSubtasks && (
                <div className="mt-2 space-y-1.5 pl-2 border-l-2 border-slate-800">
                  {task.subtasks.map((subtask, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-xs text-slate-400"
                    >
                      <div
                        className={`w-3 h-3 rounded-full border ${
                          subtask.completed
                            ? "bg-green-500 border-green-500"
                            : "border-slate-600"
                        }`}
                      />
                      <span className={subtask.completed ? "line-through text-slate-600" : ""}>
                        {subtask.title}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
