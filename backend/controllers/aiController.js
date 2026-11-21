// controllers/aiController.js
// Handles all AI-powered features using Google Gemini

const { generateText } = require("../utils/gemini");

// @desc    Generate task list from a project description
// @route   POST /api/ai/generate-tasks
// @access  Private
const generateTasks = async (req, res) => {
  try {
    const { projectDescription } = req.body;

    if (!projectDescription) {
      return res.status(400).json({
        success: false,
        message: "Project description is required.",
      });
    }

    const prompt = `
You are an expert project manager. A user wants to build: "${projectDescription}"

Generate a structured list of 6-10 specific, actionable tasks to complete this project.

Respond ONLY with a valid JSON array. No explanation, no markdown, just JSON.

Format:
[
  {
    "title": "Task title here",
    "description": "Brief description of what to do",
    "priority": "high" | "medium" | "low",
    "category": "work" | "personal" | "education" | "other",
    "estimatedHours": number
  }
]
`;

    const aiResponse = await generateText(prompt);

    // Clean the response and parse JSON
    const cleanedResponse = aiResponse
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    const tasks = JSON.parse(cleanedResponse);

    res.status(200).json({
      success: true,
      message: "Tasks generated successfully!",
      tasks,
    });
  } catch (error) {
    console.error("Generate Tasks Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to generate tasks. Please try again.",
    });
  }
};

// @desc    Break down a single task into subtasks
// @route   POST /api/ai/breakdown
// @access  Private
const breakdownTask = async (req, res) => {
  try {
    const { taskTitle, taskDescription } = req.body;

    if (!taskTitle) {
      return res.status(400).json({
        success: false,
        message: "Task title is required.",
      });
    }

    const prompt = `
You are an expert productivity coach. Break down this task into small, actionable subtasks:

Task: "${taskTitle}"
Description: "${taskDescription || "No description provided"}"

Respond ONLY with a valid JSON array of 4-7 subtasks. No explanation, no markdown, just JSON.

Format:
[
  { "title": "Subtask 1", "completed": false },
  { "title": "Subtask 2", "completed": false }
]
`;

    const aiResponse = await generateText(prompt);

    const cleanedResponse = aiResponse
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    const subtasks = JSON.parse(cleanedResponse);

    res.status(200).json({
      success: true,
      message: "Task breakdown complete!",
      subtasks,
    });
  } catch (error) {
    console.error("Breakdown Task Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to break down task. Please try again.",
    });
  }
};

// @desc    Get AI productivity suggestions based on tasks
// @route   POST /api/ai/suggest
// @access  Private
const getSuggestions = async (req, res) => {
  try {
    const { tasks } = req.body;

    if (!tasks || tasks.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Tasks are required for suggestions.",
      });
    }

    // Create a summary of tasks to send to AI
    const taskSummary = tasks
      .slice(0, 10) // Limit to 10 tasks to avoid huge prompts
      .map(
        (t) =>
          `- ${t.title} (Priority: ${t.priority}, Status: ${t.status}, Category: ${t.category})`
      )
      .join("\n");

    const prompt = `
You are an expert productivity coach. Analyze these tasks and provide 4 specific, actionable productivity suggestions:

Current Tasks:
${taskSummary}

Respond ONLY with a valid JSON array. No explanation, no markdown, just JSON.

Format:
[
  {
    "title": "Suggestion title",
    "description": "Detailed actionable advice",
    "type": "focus" | "schedule" | "priority" | "wellness"
  }
]
`;

    const aiResponse = await generateText(prompt);

    const cleanedResponse = aiResponse
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    const suggestions = JSON.parse(cleanedResponse);

    res.status(200).json({
      success: true,
      message: "Suggestions generated!",
      suggestions,
    });
  } catch (error) {
    console.error("Suggestions Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to get suggestions. Please try again.",
    });
  }
};

// @desc    Create an AI daily plan
// @route   POST /api/ai/daily-plan
// @access  Private
const getDailyPlan = async (req, res) => {
  try {
    const { tasks, workHours = 8 } = req.body;

    if (!tasks || tasks.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Tasks are required to create a plan.",
      });
    }

    // Filter only pending and in-progress tasks
    const pendingTasks = tasks
      .filter((t) => t.status !== "completed")
      .slice(0, 15);

    const taskList = pendingTasks
      .map(
        (t) =>
          `- ${t.title} (Priority: ${t.priority}, Category: ${t.category})`
      )
      .join("\n");

    const prompt = `
You are an expert productivity coach. Create a structured daily plan for someone with ${workHours} working hours today.

Their pending tasks:
${taskList}

Create a time-blocked daily schedule. Respond ONLY with valid JSON. No explanation, no markdown.

Format:
{
  "greeting": "Motivational morning message",
  "schedule": [
    {
      "time": "9:00 AM - 10:30 AM",
      "task": "Task name",
      "tip": "Quick productivity tip for this task"
    }
  ],
  "closingAdvice": "End of day advice"
}
`;

    const aiResponse = await generateText(prompt);

    const cleanedResponse = aiResponse
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    const plan = JSON.parse(cleanedResponse);

    res.status(200).json({
      success: true,
      message: "Daily plan created!",
      plan,
    });
  } catch (error) {
    console.error("Daily Plan Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create daily plan. Please try again.",
    });
  }
};

module.exports = { generateTasks, breakdownTask, getSuggestions, getDailyPlan };
