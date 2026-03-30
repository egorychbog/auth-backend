import bcrypt from "bcryptjs";
import crypto from "crypto";
import AppError from "../utils/appError.js";
import {
  findUserByEmail,
  createUser,
  saveRefreshToken,
  findRefreshToken,
  deleteRefreshToken,
  findUserById,
} from "../models/user.model.js";
import config from "../config.js";
import jwt from "jsonwebtoken";

export async function register(email, password) {

  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw new AppError("Электронный адрес уже используется.", 400);
  }
  // Хеширование пароля
  const passwordHash = await bcrypt.hash(password, 12);
  // Создание пользователя с ролью "user"
  return await createUser(email, passwordHash, "user");
}

// Вход пользователя
export async function login(email, password) {
 
  const user = await findUserByEmail(email);
  if (!user) {
    throw new AppError("Неверный электронный адрес или пароль.", 401);
  }
  // Проверка пароля
  const passwordMatch = await bcrypt.compare(password, user.password_hash);
  if (!passwordMatch) {
    throw new AppError("Неверный электронный адрес или пароль.", 401);
  }
  return user;
}

export async function generateRefreshToken(userId) {

  const rawToken = crypto.randomBytes(64).toString("hex");
  
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");

  const expiresAt = new Date(
    Date.now() + 7 * 24 * 60 * 60 * 1000
  ).toISOString();
  // Сохранение хеша токена в БД
  await saveRefreshToken(userId, tokenHash, expiresAt);

  return rawToken;
}


export async function rotateRefreshToken(rawToken) {
 
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
  const stored = await findRefreshToken(tokenHash);

  // Проверка существования и срока действия токена
  if (!stored || new Date(stored.expires_at) < new Date()) {
    throw new AppError("Недействительный или истекший токен обновления", 401);
  }

  await deleteRefreshToken(tokenHash);

  // Получаем пользователя
  const user = await findUserById(stored.user_id);
  if (!user) throw new AppError("Пользователь не найден", 401);

  const accessToken = jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    config.jwt.secret,
    {
      expiresIn: config.jwt.accessExpiresIn,
    }
  );

  const newRawRefreshToken = await generateRefreshToken(user.id);

  return { accessToken, refreshToken: newRawRefreshToken };
}


export async function revokeRefreshToken(rawToken) {
  // Хешируем токен и удаляем из БД
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
  await deleteRefreshToken(tokenHash);
}
