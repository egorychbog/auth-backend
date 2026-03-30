import express from "express";
import config from "./config.js";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";
import errorHandler from "../middleware/errorHandler.js";
import authRouter from "../routes/auth.js";
import usersRouter from "../routes/users.js";
import { swaggerUi, spec } from "../docs/swagger.js";

const app = express();

// лимит не более 100 за 15 минут
const limiter = rateLimit({
  windows: 15 * 60 * 1000, 
  max: 100, 
});


app.use(helmet()); // защита HTTP
app.use(cors(config.cors)); 
app.use(cookieParser()); //парсер куки
app.use(express.json()); //парсер

app.use("/api/auth", limiter, authRouter);

app.use("/api/users", usersRouter);

app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(spec));

app.use(errorHandler);

export default app;
