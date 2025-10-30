import express from "express";
import bodyParser from "body-parser";
import bot from "./bot.js";
import db from "./db.js";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(bodyParser.json());
app.post("/webhook", (req, res) => {
 bot.handleUpdate(req.body);
 res.sendStatus(200);
});
app.post("/api/send", (req, res) => {
 const { name, phone, message } = req.body;
 db.prepare(`INSERT INTO leads (name, phone, message) VALUES (?, ?, ?)`)
   .run(name, phone, message);
 bot.telegram.sendMessage(
   process.env.ADMIN_ID,
   `🔥 *Новая заявка*
👤 ${name}
📱 ${phone}
💬 ${message}`,
   { parse_mode: "Markdown" }
 );
 res.json({ ok: true });
});
app.listen(3000, async () => {
 console.log("✅ Server started");
 await bot.telegram.setWebhook(`${process.env.WEBHOOK_URL}`);
});