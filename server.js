import "dotenv/config"; // Загружаем из енв таки нужные нам переменные 

import app from "./src/app.js"; 
import config from "./src/config.js"; 
import db from "./src/db/db.js"; 

// константа запуска сервака
const startServer = async () => {
  try {
    // запуск серавака на прописанном ниже порту
    app.listen(config.port, () => {
      console.log(`Сервер запущен на http://localhost:${config.port}`);
      console.log(
        `Документация доступна на http://localhost:${config.port}/api/docs`
      );
    });
  } catch (err) {
    console.error("Не удалось запустить сервер:", err);
  }
};

// Полетели
startServer();
