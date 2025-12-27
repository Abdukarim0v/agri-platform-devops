const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'prices.json');
const logPath = path.join(__dirname, 'system.log');

// Log yozish funksiyasi (Faylga va Terminalga)
function logger(msg) {
    const logEntry = `[${new Date().toLocaleTimeString()}] ${msg}\n`;

    // Faylga qo'shish (agar fayl yo'q bo'lsa yaratadi)
    fs.appendFileSync(logPath, logEntry);

    // Terminalga chiqarish
    console.log(msg);
}

// Monitoring jarayoni
setInterval(() => {
    try {
        if (!fs.existsSync(filePath)) {
            logger("XATO: prices.json fayli topilmadi!");
            return;
        }

        let data = JSON.parse(fs.readFileSync(filePath));

        // Narxni dinamik o'zgartirish
        data.wheat = 3500 + Math.floor(Math.random() * 20);
        data.updated_at = new Date().toISOString();
        data.status = "stable";

        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        logger("Ma'lumotlar yangilandi. Status: stable");

    } catch (error) {
        logger(`!!! KRITIK XATO: ${error.message}`);
    }
}, 5000); // Har 5 soniyada log yozadi