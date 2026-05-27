require("dotenv").config();
const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  },
});

client.on("qr", (qr) => {
  console.log("Scan this QR code with WhatsApp:");
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("Echo is online.");
});

client.on("message", async (msg) => {
  if (msg.from !== process.env.MOM_NUMBER) return;
  console.log(`Mumma said: ${msg.body}`);
});

client.initialize();

module.exports = client;
