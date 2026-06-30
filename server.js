const TelegramBot = require('node-telegram-bot-api');

// Aapka personal token aur configuration data
const token = '8890353790:AAFQJ5Pi8QBh3G4i-E4s0pq3wSctSamRnkY';
const myChatId = '7049182459'; 
const webAppUrl = 'https://talhamdorbugbotsystem.onrender.com';

// Bot instance initialisation (Polling enabled)
const bot = new TelegramBot(token, { polling: true });

// Welcome message markup system
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const username = msg.from.username ? `@${msg.from.username}` : msg.from.first_name;

    // 1. User ke liye beautiful dark UI menu buttons sending
    bot.sendMessage(chatId, `⚡ *WELCOME TO ITX TALHA SYSTEM* ⚡\n\n🛡️ *MD OR BUG BOT PE* Automation Hub.\n\nClick the premium button below to access the live hacking panel directly inside Telegram!`, {
        parse_mode: 'Markdown',
        reply_markup: {
            inline_keyboard: [
                [
                    // WebApp portal trigger integration
                    { text: "🚀 Open Launchpad Portal", web_app: { url: webAppUrl } }
                ],
                [
                    { text: "💬 Telegram Owner", url: "https://t.me/Itxtalha750" },
                    { text: "📱 WhatsApp Support", url: "https://wa.me/923200611091" }
                ]
            ]
        }
    });

    // 2. Owner Notification System (Aapko direct info milegi jab koi start karega)
    const alertMessage = `🔔 *New Portal Alert!*\n\n👤 *User:* ${username}\n🆔 *User ChatID:* ${chatId}\n\nTarget has just initialized the ITX TALHA launchpad system.`;
    
    // Sirf tab alert jayega agar start karne wala koi aur user ho
    if (String(chatId) !== String(myChatId)) {
        bot.sendMessage(myChatId, alertMessage, { parse_mode: 'Markdown' }).catch((err) => {
            console.log("Notification send karne mein error aaya:", err.message);
        });
    }
});

console.log("====================================");
console.log("  ITX TALHA TELEGRAM BOT IS ACTIVE  ");
console.log("====================================");