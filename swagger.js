import swaggerUi from "swagger-ui-express";
import { readFileSync } from "fs";
import { load } from "js-yaml";
import { fileURLToPath } from "url";
import { dirname, resolve, normalize } from "path";

// Определение пути
const __dirname = dirname(fileURLToPath(import.meta.url));

// формирование пути к openapi
const specPath = resolve(__dirname, "openapi.yaml");

// проверяем безопасность
if (!normalize(specPath).startsWith(normalize(__dirname))) {
  throw new Error("Невозможно загрузить файл спецификации OpenAPI");
}

// загружаем 
const spec = load(readFileSync(specPath, "utf8"));

// экспортируем
export { swaggerUi, spec };
