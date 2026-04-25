const TelegramBot = require('node-telegram-bot-api');
const admin = require('firebase-admin');

// 1. CONFIGURACIÓN DE TU LLAVE MAESTRA (Archivo .json)
// Asegúrate de que el archivo que subiste a Replit se llame exactamente así
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://telegram-b1a65-default-rtdb.firebaseio.com/"
});

const db = admin.database();

// 2. TOKEN DE TU BOT (Configurado)
const token = '8667270730:AAHChyhkLdfOkSvrSq03MWdxFzT9IhuPdv0'; 
const bot = new TelegramBot(token, {polling: true});

console.log("--- SISTEMA FRXNK BOT ONLINE ---");
console.log("Esperando comandos en Telegram...");

// 3. COMANDO: /whitelist [TOKEN]
bot.onText(/\/whitelist (.+)/, (msg, match) => {
    const chatId = msg.chat.id;
    const userToken = match[1].trim(); 

    // Referencia a la carpeta 'users' en tu Firebase
    const userRef = db.ref('users/' + userToken);

    userRef.set({
        access: true,
        dateCreated: new Date().toLocaleString(),
        status: "Active"
    }).then(() => {
        bot.sendMessage(chatId, `✅ **TOKEN ACTIVADO**\n\nEl token: \`${userToken}\` ya tiene acceso al menú en Roblox.\n\nPrueba ingresando este código en el juego.`);
    }).catch((error) => {
        bot.sendMessage(chatId, `❌ **ERROR DE BASE DE DATOS**\nVerifica que subiste el archivo serviceAccountKey.json correctamente.\nError: ${error}`);
    });
});

// MENSAJE DE BIENVENIDA
bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, "👋 Hola Admin.\n\nPara dar acceso a alguien, usa:\n`/whitelist NOMBRE_DEL_TOKEN`", {parse_mode: "Markdown"});
});
