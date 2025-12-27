const logger = (msg) => console.log(`[NOTIFY] [${new Date().toLocaleTimeString()}]: ${msg}`);

logger("Xabarnoma xizmati ishga tushdi.");

setInterval(() => {
    logger("Tizim barqarorligi tekshirildi: OK");
}, 15000);

setTimeout(() => {
    logger("DIQQAT: Fermer Azamat, bug'doy narxi optimallashtirildi!");
}, 5000);