require("dotenv").config();
const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const { generateReply } = require("./ai");
const { loadMemory, saveMemory } = require("./memory");

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  },
});

const MOM_NUMBER = process.env.MOM_NUMBER;
let timers = {};
let echoReplying = false;

client.on("qr", (qr) => {
  console.log("Scan this QR code with WhatsApp:");
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("Echo is online.");
});

client.on("message", async (msg) => {
  if (msg.from !== MOM_NUMBER) return;
  if (msg.fromMe) return;

  const mummaMessage = msg.body;
  console.log(`Mumma said: ${mummaMessage}`);

  if (timers[MOM_NUMBER]) {
    clearTimeout(timers[MOM_NUMBER]);
  }

  timers[MOM_NUMBER] = setTimeout(async () => {
    try {
      echoReplying = true;
      const memory = loadMemory();
      const reply = await generateReply(mummaMessage, memory);
      await msg.reply(reply);
      saveMemory(mummaMessage, reply);
      console.log(`Echo replied: ${reply}`);
    } catch (err) {
      console.error("Reply failed:", err.message);
    } finally {
      echoReplying = false;
    }
  }, 5 * 1000);
});

client.on("message_create", async (msg) => {
  if (msg.to !== MOM_NUMBER) return;
  if (!msg.fromMe) return;
  if (echoReplying) return;

  if (timers[MOM_NUMBER]) {
    clearTimeout(timers[MOM_NUMBER]);
    console.log("Manual reply detected - Echo standing down.");
  }
});

client.initialize();
