import { Telegraf } from "telegraf";
import db from "./db.js";
import { leadText } from "./helpers.js";
import dotenv from "dotenv";
dotenv.config();
const bot = new Telegraf(process.env.BOT_TOKEN);
const admin = Number(process.env.ADMIN_ID);
bot.start((ctx) => ctx.reply("Добро пожаловать 👋"));
bot.command("ping", (ctx) => ctx.reply("✅ Бот активен"));
bot.command("leads", (ctx) => {
 if (ctx.from.id !== admin) return;
 const rows = db.prepare("SELECT * FROM leads ORDER BY id DESC").all();
 rows.length
   ? rows.forEach((l) => ctx.replyWithMarkdown(leadText(l)))
   : ctx.reply("📭 Заявок нет");
});
bot.command("export", async (ctx) => {
 if (ctx.from.id !== admin) return;
 const rows = db.prepare("SELECT * FROM leads").all();
 const csv =
   "id,name,phone,message,status,created_at\n" +
   rows.map(r => `${r.id},${r.name},${r.phone},${r.message},${r.status},${r.created_at}`).join("\n");
 await ctx.replyWithDocument({ source: Buffer.from(csv), filename: "leads.csv" });
});
export default bot;