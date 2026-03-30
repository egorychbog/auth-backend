import jwt from "jsonwebtoken";
import config from "../config.js";
import AppError from "../utils/appError.js";

// функция для аутентификации
export default function authenticate(req, res, next) {
  //  получаем куки токена
  const token = req.cookies.accessToken;
  if (!token) return next(new AppError("Вы не авторизованы", 401));

  try {
    // верифка токена
    const decoded = jwt.verify(token, config.jwt.secret);
    req.user = decoded; 
    next();
  } catch (error) {
    // возвращает если истекший токен
    return next(new AppError("Недействительный или истёкший токен", 401));
  }
}
