const Groq = require("groq-sdk");
const SYSTEM_PROMPT = require("./prompt");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function generateReply(mummaMessage, memory = []) {
  const messages = [...memory, { role: "user", content: mummaMessage }];

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
    max_tokens: 150,
    temperature: 0.8,
  });

  return response.choices[0].message.content.trim();
}

module.exports = { generateReply };
