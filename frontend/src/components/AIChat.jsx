// src/components/AIChat.jsx
// AI Features Panel — Generate tasks, breakdown, suggestions, daily plan

import { useState } from "react";
import { aiAPI, tasksAPI } from "../services/api";
import {
  Sparkles,
  Wand2,
  ListTodo,
  Lightbulb,
  CalendarDays,
  X,
  Plus,
  ChevronDown,
  ChevronUp,
  Loader,
} from "lucide-react";
import toast from "react-hot-toast";

const AIChat = ({ tasks, onTasksAdded, onClose }) => {
  const [activeTab, setActiveTab] = useState("generate");
  const [loading, setLoading] = useState(false);
  const [projectInput, setProjectInput] = useState("");
  const [breakdownInput, setBreakdownInput] = useState("");
  const [generatedTasks, setGeneratedTasks] = useState([]);
  const [subtasks, setSubtasks] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [dailyPlan, setDailyPlan] = useState(null);
  const [selectedTasks, setSelectedTasks] = useState([]);

  // Generate tasks from project description
  const handleGenerateTasks = async () => {
    if (!projectInput.trim()) return toast.error("Enter a project description.");

    setLoading(true);
    try {
      const res = await aiAPI.generateTasks({ projectDescription: projectInput });
      setGeneratedTasks(res.data.tasks);
      setSelectedTasks(res.data.tasks.map((_, i) => i)); // Select all by default
      toast.success("Tasks generated!");
    } catch (error) {
      toast.error("Failed to generate tasks.");
    } finally {
      setLoading(false);
    }
  };

  // Add selected generated tasks to the user's task list
  const handleAddTasks = async () => {
    const tasksToAdd = generatedTasks.filter((_, i) => selectedTasks.includes(i));
    if (tasksToAdd.length === 0) return toast.error("Select at least one task.");

    setLoading(true);
    try {
      const promises = tasksToAdd.map((task) =>
        tasksAPI.create({
          title: task.title,
          description: task.description,
          priority: task.priority || "medium",
          category: task.category || "work",
        })
      );
      await Promise.all(promises);
      toast.success(`${tasksToAdd.length} tasks added!`);
      setGeneratedTasks([]);
      setProjectInput("");
      onTasksAdded();
    } catch (error) {
      toast.error("Failed to add tasks.");
    } finally {
      setLoading(false);
    }
  };

  // Break down a task into subtasks
  const handleBreakdown = async () => {
    if (!breakdownInput.trim()) return toast.error("Enter a task to break down.");

    setLoading(true);
    try {
      const res = await aiAPI.breakdown({ taskTitle: breakdownInput });
      setSubtasks(res.data.subtasks);
      toast.success("Task breakdown complete!");
    } catch (error) {
      toast.error("Failed to break down task.");
    } finally {
      setLoading(false);
    }
  };

  // Get AI productivity suggestions
  const handleSuggest = async () => {
    if (!tasks || tasks.length === 0) {
      return toast.error("Add some tasks first to get suggestions.");
    }
    setLoading(true);
    try {
      const res = await aiAPI.suggest({ tasks });
      setSuggestions(res.data.suggestions);
      toast.success("Suggestions ready!");
    } catch (error) {
      toast.error("Failed to get suggestions.");
    } finally {
      setLoading(false);
    }
  };

  // Get AI daily plan
  const handleDailyPlan = async () => {
    if (!tasks || tasks.length === 0) {
      return toast.error("Add some tasks first.");
    }
    setLoading(true);
    try {
      const res = await aiAPI.dailyPlan({ tasks });
      setDailyPlan(res.data.plan);
      toast.success("Daily plan created!");
    } catch (error) {
      toast.error("Failed to create daily plan.");
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: "generate", label: "Generate", icon: Wand2 },
    { id: "breakdown", label: "Breakdown", icon: ListTodo },
    { id: "suggest", label: "Suggest", icon: Lightbulb },
    { id: "plan", label: "Daily Plan", icon: CalendarDays },
  ];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">AI Assistant</h2>
              <p className="text-xs text-slate-500">Powered by Gemini</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-800 shrink-0 px-5 pt-3 gap-1">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-t-lg transition-colors border-b-2 ${
                activeTab === id
                  ? "text-indigo-400 border-indigo-500"
                  : "text-slate-500 border-transparent hover:text-slate-300"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {/* GENERATE TASKS TAB */}
          {activeTab === "generate" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Describe your project
                </label>
                <textarea
                  value={projectInput}
                  onChange={(e) => setProjectInput(e.target.value)}
                  placeholder='e.g. "Build a Hostel Management System", "Create a personal portfolio website"'
                  rows={3}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-white text-sm placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
              </div>
              <button
                onClick={handleGenerateTasks}
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-medium py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors"
              >
                {loading ? <Loader className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                {loading ? "Generating..." : "Generate Tasks"}
              </button>

              {/* Generated tasks */}
              {generatedTasks.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-medium text-white">
                      Generated {generatedTasks.length} tasks
                    </h3>
                    <button
                      onClick={() =>
                        setSelectedTasks(
                          selectedTasks.length === generatedTasks.length
                            ? []
                            : generatedTasks.map((_, i) => i)
                        )
                      }
                      className="text-xs text-indigo-400 hover:text-indigo-300"
                    >
                      {selectedTasks.length === generatedTasks.length ? "Deselect all" : "Select all"}
                    </button>
                  </div>
                  <div className="space-y-2">
                    {generatedTasks.map((task, idx) => (
                      <div
                        key={idx}
                        onClick={() =>
                          setSelectedTasks(
                            selectedTasks.includes(idx)
                              ? selectedTasks.filter((i) => i !== idx)
                              : [...selectedTasks, idx]
                          )
                        }
                        className={`p-3 rounded-xl border cursor-pointer transition-all ${
                          selectedTasks.includes(idx)
                            ? "border-indigo-500 bg-indigo-500/10"
                            : "border-slate-700 bg-slate-800 hover:border-slate-600"
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <div
                            className={`w-4 h-4 rounded border mt-0.5 shrink-0 flex items-center justify-center ${
                              selectedTasks.includes(idx)
                                ? "bg-indigo-500 border-indigo-500"
                                : "border-slate-600"
                            }`}
                          >
                            {selectedTasks.includes(idx) && (
                              <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 12 12">
                                <path d="M10 3L5 8.5 2 5.5l-1 1 4 4 6-7z" />
                              </svg>
                            )}
                          </div>
                          <div>
                            <p className="text-sm text-white font-medium">{task.title}</p>
                            {task.description && (
                              <p className="text-xs text-slate-500 mt-0.5">{task.description}</p>
                            )}
                            <div className="flex gap-2 mt-1.5">
                              <span className="text-xs px-1.5 py-0.5 bg-slate-700 text-slate-400 rounded">
                                {task.priority}
                              </span>
                              <span className="text-xs px-1.5 py-0.5 bg-slate-700 text-slate-400 rounded">
                                {task.category}
                              </span>
                              {task.estimatedHours && (
                                <span className="text-xs px-1.5 py-0.5 bg-slate-700 text-slate-400 rounded">
                                  ~{task.estimatedHours}h
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={handleAddTasks}
                    disabled={loading || selectedTasks.length === 0}
                    className="w-full mt-3 bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white font-medium py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add {selectedTasks.length} Selected Task{selectedTasks.length !== 1 ? "s" : ""}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* BREAKDOWN TAB */}
          {activeTab === "breakdown" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Task to break down
                </label>
                <input
                  type="text"
                  value={breakdownInput}
                  onChange={(e) => setBreakdownInput(e.target.value)}
                  placeholder='e.g. "Design database schema"'
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-white text-sm placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={handleBreakdown}
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-medium py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors"
              >
                {loading ? <Loader className="w-4 h-4 animate-spin" /> : <ListTodo className="w-4 h-4" />}
                {loading ? "Breaking down..." : "Break Down Task"}
              </button>

              {subtasks.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-white">Subtasks</h3>
                  {subtasks.map((subtask, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-slate-800 rounded-xl border border-slate-700">
                      <span className="w-5 h-5 bg-indigo-600 rounded-full text-xs text-white font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-sm text-slate-200">{subtask.title}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SUGGEST TAB */}
          {activeTab === "suggest" && (
            <div className="space-y-4">
              <p className="text-sm text-slate-400">
                Get personalized productivity suggestions based on your current tasks.
              </p>
              <button
                onClick={handleSuggest}
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-medium py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors"
              >
                {loading ? <Loader className="w-4 h-4 animate-spin" /> : <Lightbulb className="w-4 h-4" />}
                {loading ? "Analyzing tasks..." : "Get Suggestions"}
              </button>

              {suggestions.length > 0 && (
                <div className="space-y-3">
                  {suggestions.map((suggestion, idx) => (
                    <div key={idx} className="p-4 bg-slate-800 border border-slate-700 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <Lightbulb className="w-4 h-4 text-yellow-400" />
                        <h4 className="text-sm font-medium text-white">{suggestion.title}</h4>
                      </div>
                      <p className="text-xs text-slate-400">{suggestion.description}</p>
                      {suggestion.type && (
                        <span className="mt-2 inline-block text-xs px-2 py-0.5 bg-yellow-500/10 text-yellow-400 rounded-full">
                          {suggestion.type}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* DAILY PLAN TAB */}
          {activeTab === "plan" && (
            <div className="space-y-4">
              <p className="text-sm text-slate-400">
                Create an AI-powered schedule for your day based on pending tasks.
              </p>
              <button
                onClick={handleDailyPlan}
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-medium py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors"
              >
                {loading ? <Loader className="w-4 h-4 animate-spin" /> : <CalendarDays className="w-4 h-4" />}
                {loading ? "Planning your day..." : "Plan My Day"}
              </button>

              {dailyPlan && (
                <div className="space-y-3">
                  {dailyPlan.greeting && (
                    <div className="p-4 bg-indigo-600/20 border border-indigo-500/30 rounded-xl">
                      <p className="text-sm text-indigo-300 font-medium">{dailyPlan.greeting}</p>
                    </div>
                  )}
                  {dailyPlan.schedule?.map((item, idx) => (
                    <div key={idx} className="p-3 bg-slate-800 border border-slate-700 rounded-xl">
                      <div className="flex items-start gap-3">
                        <span className="text-xs font-mono text-indigo-400 shrink-0 mt-0.5">
                          {item.time}
                        </span>
                        <div>
                          <p className="text-sm text-white font-medium">{item.task}</p>
                          {item.tip && (
                            <p className="text-xs text-slate-500 mt-0.5">{item.tip}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  {dailyPlan.closingAdvice && (
                    <div className="p-3 bg-slate-800 border border-slate-700 rounded-xl">
                      <p className="text-xs text-slate-400">{dailyPlan.closingAdvice}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIChat;
