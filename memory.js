const fs = require("fs");
const MEMORY_FILE = "./data/memory.json";
const MAX_MEMORY = 20;

function loadMemory() {
  if (!fs.existsSync(MEMORY_FILE)) return [];
  const data = JSON.parse(fs.readFileSync(MEMORY_FILE, "utf8"));
  return data.slice(-MAX_MEMORY);
}

function saveMemory(mummaMessage, reply) {
  const memory = loadMemory();
  memory.push({ role: "user", content: mummaMessage });
  memory.push({ role: "assistant", content: reply });
  if (!fs.existsSync("./data")) fs.mkdirSync("./data");
  fs.writeFileSync(MEMORY_FILE, JSON.stringify(memory, null, 2));
}

module.exports = { loadMemory, saveMemory };
