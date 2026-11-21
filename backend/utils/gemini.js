
// utils/gemini.js
// Groq AI integration helper
// Existing generateText() function preserved

const Groq = require("groq-sdk");

if (!process.env.GROQ_API_KEY) {
  throw new Error("GROQ_API_KEY is missing in .env file");
}

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const generateText = async (prompt) => {
  try {
    if (!prompt || typeof prompt !== "string") {
      throw new Error("Valid prompt is required");
    }

    const completion = await groq.chat.completions.create({
      model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_completion_tokens: 1024,
    });

    return completion.choices[0]?.message?.content || "";
  } catch (error) {
    console.error("Groq API Error:", error.message);
    throw new Error("AI service is unavailable. Please try again later.");
  }
};

module.exports = { generateText };
